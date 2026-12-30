// Shared content loader + validator for the BharathYadav portal.
// Reads content/syllabus/*.json and content/courses/**.md
// Used by build-content.mjs to generate public/data.

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

// FIX: Convert file URLs to Windows-compatible filesystem paths.
export const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '..'
);

export const CONTENT = path.join(ROOT, 'content');

export const STATUSES = [
  'planned',
  'draft',
  'review',
  'published'
];

const SEMVER = /^\d+\.\d+\.\d+$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

// Recursively find files.
export function walk(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const filePath = path.join(dir, entry.name);

    return entry.isDirectory()
      ? walk(filePath)
      : [filePath];
  });
}

// Read YAML frontmatter from Markdown lessons.
export function parseFrontmatter(raw, file) {
  const match = raw.match(
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/
  );

  if (!match) {
    throw new Error(
      `${file}: missing frontmatter block (--- ... ---)`
    );
  }

  const data = yaml.load(match[1], {
    schema: yaml.JSON_SCHEMA
  }) || {};

  return {
    data,
    body: match[2]
  };
}

// Load and validate all courses, modules and topics.
export function loadSyllabus(errors) {
  const dir = path.join(CONTENT, 'syllabus');

  const tracks = JSON.parse(
    fs.readFileSync(
      path.join(dir, 'tracks.json'),
      'utf8'
    )
  );

  const courses = [];
  const lessonIndex = new Map();
  const seen = new Set();

  const checkDuplicate = (id, type) => {
    if (seen.has(id)) {
      errors.push(`Duplicate ${type} id "${id}"`);
    }

    seen.add(id);
  };

  for (const track of tracks) {
    checkDuplicate(track.id, 'track');

    for (const courseId of track.courses) {
      const file = path.join(dir, `${courseId}.json`);

      if (!fs.existsSync(file)) {
        errors.push(
          `Track ${track.id} references missing course file ${courseId}.json`
        );
        continue;
      }

      const course = JSON.parse(
        fs.readFileSync(file, 'utf8')
      );

      if (course.id !== courseId) {
        errors.push(
          `${courseId}.json: id "${course.id}" does not match file name`
        );
      }

      if (course.track !== track.id) {
        errors.push(
          `${courseId}: track "${course.track}" but listed under ${track.id}`
        );
      }

      checkDuplicate(course.id, 'course');

      let order = 0;

      course.modules.forEach((module, moduleIndex) => {
        checkDuplicate(module.id, 'module');

        if (!module.id.startsWith(`${course.id}-m`)) {
          errors.push(
            `Module ${module.id} must start with ${course.id}-m`
          );
        }

        if (!module.topics?.length) {
          errors.push(
            `Module ${module.id} has no topics`
          );
        }

        module.topics.forEach((topic) => {
          checkDuplicate(topic.id, 'topic');

          const topicPattern = new RegExp(
            `^${course.id}-t\\d{3}$`
          );

          if (!topicPattern.test(topic.id)) {
            errors.push(
              `Topic id ${topic.id} must look like ${course.id}-t001`
            );
          }

          lessonIndex.set(topic.id, {
            course,
            module,
            moduleIndex,
            topic,
            order: order++
          });
        });
      });

      courses.push(course);
    }
  }

  // Validate course prerequisites.
  for (const course of courses) {
    for (const prerequisite of course.prerequisites || []) {
      if (!courses.find((c) => c.id === prerequisite)) {
        errors.push(
          `${course.id}: prerequisite course ${prerequisite} does not exist`
        );
      }
    }
  }

  return {
    tracks,
    courses,
    lessonIndex
  };
}

// Load and validate Markdown lessons.
export function loadLessons(lessonIndex, errors, warnings) {
  const files = walk(
    path.join(CONTENT, 'courses')
  ).filter((file) => file.endsWith('.md'));

  const lessons = new Map();

  for (const file of files) {
    const relativePath = path.relative(ROOT, file);

    let parsed;

    try {
      parsed = parseFrontmatter(
        fs.readFileSync(file, 'utf8'),
        relativePath
      );
    } catch (error) {
      errors.push(error.message);
      continue;
    }

    const { data, body } = parsed;
    const id = data.id;
    const where = lessonIndex.get(id);

    if (!id || !where) {
      errors.push(
        `${relativePath}: id "${id}" is not in the syllabus`
      );
      continue;
    }

    if (lessons.has(id)) {
      errors.push(
        `${relativePath}: duplicate lesson id ${id} (also in ${lessons.get(id).file})`
      );
      continue;
    }

    const expectedDir = path.join(
      'content',
      'courses',
      where.course.id,
      `m${String(where.moduleIndex + 1).padStart(2, '0')}`
    );

    if (path.dirname(relativePath) !== expectedDir) {
      warnings.push(
        `${relativePath}: expected folder ${expectedDir}`
      );
    }

    if (!path.basename(file).startsWith(id)) {
      warnings.push(
        `${relativePath}: file name should start with ${id}`
      );
    }

    // Validate publication status.
    if (!STATUSES.includes(data.status)) {
      errors.push(
        `${relativePath}: status must be one of ${STATUSES.join(', ')}`
      );
    }

    // Validate semantic version.
    if (!SEMVER.test(String(data.version || ''))) {
      errors.push(
        `${relativePath}: version must look like 1.0.0`
      );
    }

    // Validate updated date.
    if (!DATE.test(String(data.updated || ''))) {
      errors.push(
        `${relativePath}: updated must look like 2026-12-08`
      );
    }

    // Check title against syllabus.
    if (
      data.title &&
      data.title !== where.topic.title
    ) {
      warnings.push(
        `${relativePath}: title differs from syllabus ("${where.topic.title}")`
      );
    }

    // Validate lesson references.
    for (const key of ['prerequisites', 'related']) {
      for (const reference of data[key] || []) {
        if (!lessonIndex.has(reference)) {
          errors.push(
            `${relativePath}: ${key} references unknown lesson ${reference}`
          );
        }
      }
    }

    // Published lessons require at least 3 sections.
    if (
      data.status === 'published' &&
      body.split(/^## /m).length < 4
    ) {
      errors.push(
        `${relativePath}: published lessons need at least 3 "## " sections`
      );
    }

    // Prevent unfinished template content from being published.
    const PLACEHOLDERS = [
      'Write the accurate, interview-ready definition here.',
      'Write the answer here.',
      'Explain it for a first-time learner',
      'Key point one.'
    ];

    if (['published', 'review'].includes(data.status)) {
      for (const placeholder of PLACEHOLDERS) {
        if (body.includes(placeholder)) {
          errors.push(
            `${relativePath}: still contains template text "${placeholder}"`
          );
        }
      }
    }

    // Create a content hash for version tracking.
    const hash = crypto
      .createHash('sha256')
      .update(fs.readFileSync(file))
      .digest('hex')
      .slice(0, 12);

    lessons.set(id, {
      id,
      file: relativePath,
      data,
      body,
      hash,
      where
    });
  }

  return lessons;
}
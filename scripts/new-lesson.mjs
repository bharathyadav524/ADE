// Usage: npm run new-lesson -- c01-t002
// Creates a draft lesson file in the right folder with frontmatter from the syllabus.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadSyllabus } from './lib/content.mjs';

const id = process.argv[2];
if (!id) {
  console.error('Usage: npm run new-lesson -- <lesson-id>   e.g. npm run new-lesson -- c01-t002');
  process.exit(1);
}
const errors = [];
const { lessonIndex } = loadSyllabus(errors);
const w = lessonIndex.get(id);
if (!w) {
  console.error(`Lesson id "${id}" is not in content/syllabus.`);
  process.exit(1);
}
const dir = path.join(ROOT, 'content', 'courses', w.course.id, `m${String(w.moduleIndex + 1).padStart(2, '0')}`);
const file = path.join(dir, `${id}-${w.topic.slug}.md`);
if (fs.existsSync(file)) {
  console.error(`Already exists: ${path.relative(ROOT, file)}`);
  process.exit(1);
}
const today = new Date().toISOString().slice(0, 10);
const tpl = fs.readFileSync(path.join(ROOT, 'content', '_templates', 'lesson.md'), 'utf8')
  .replace('{{id}}', id)
  .replace('{{title}}', JSON.stringify(w.topic.title))
  .replace(/\{\{date\}\}/g, today)
  .replace('{{question}}', w.topic.title);
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(file, tpl);
console.log(`Created ${path.relative(ROOT, file)} (status: draft). Write the content, then set status: published.`);

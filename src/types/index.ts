export type Status = 'planned' | 'draft' | 'review' | 'published';

/** Compact lesson row in catalog.json: [id, title, status, sample(0|1), version] */
export type LessonRow = [string, string, Status, 0 | 1, string];

export interface Module {
  id: string;
  title: string;
  lessons: LessonRow[];
}

export interface Course {
  id: string;
  number: number;
  title: string;
  track: string;
  level: string;
  syllabusStatus: 'drafted' | 'proposed' | 'approved';
  description: string;
  technologies: string[];
  prerequisites: string[];
  modules: Module[];
}

export interface Track {
  id: string;
  title: string;
  description: string;
  courses: string[];
}

export interface Catalog {
  generated: string;
  tracks: Track[];
  courses: Course[];
}

export interface Question {
  id: string;
  question: string;
  level: string;
  exp: string;
  type: string;
  answerHtml: string;
}

export interface Section {
  id: string;
  title: string;
  kind: string;
  html: string;
  questions?: Question[];
}

export interface Lesson {
  id: string;
  title: string;
  courseId: string;
  moduleId: string;
  status: Status;
  sample: boolean;
  difficulty: string;
  readingTime: number;
  version: string;
  updated: string;
  hash: string;
  tags: string[];
  objectives: string[];
  prerequisites: string[];
  related: string[];
  glossary: { term: string; definition: string }[];
  changelog: { version: string; date: string; note: string }[];
  leadHtml: string;
  sections: Section[];
}

export interface InterviewItem extends Question {
  lessonId: string;
  courseId: string;
  sample: boolean;
  status: Status;
}

export interface SearchDoc {
  id: string;
  tags: string[];
  headings: string[];
  snippet: string;
  text: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
  lessonId: string;
}

export interface Project {
  id: string;
  title: string;
  courseId: string;
  category: string;
  status: Status;
}

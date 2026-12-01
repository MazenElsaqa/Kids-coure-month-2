import type { Question } from "../foundations";

export type Concept = readonly [title: string, summary: string, explanation: string, example: string];
export type ModelStep = readonly [label: string, observation: string];
export type CourseSpec = {
  opening: string;
  concepts: Concept[];
  model: ModelStep[];
  practice: [guided: string, independent: string, verify: string];
  quiz: Question[];
  exit: string;
  photo?: string;
  screenshot?: string;
  widget?: "bits" | "binary" | "ascii" | "pixels" | "packets" | "flowchart" | "sequence";
  code?: string;
};

export function question(prompt: string, first: string, second: string, third: string, answer: 0 | 1 | 2, feedback: string, hint?: string): Question {
  return hint ? [prompt, [first, second, third], answer, feedback, hint] : [prompt, [first, second, third], answer, feedback];
}

export function lesson(
  opening: string, concepts: Concept[], model: ModelStep[], practice: CourseSpec["practice"],
  quiz: Question[], exit: string, extras: Pick<CourseSpec, "photo" | "screenshot" | "widget" | "code"> = {},
): CourseSpec {
  return { opening, concepts, model, practice, quiz, exit, ...extras };
}

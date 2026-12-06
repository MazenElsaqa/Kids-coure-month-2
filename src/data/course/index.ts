import { foundationLessons, foundationsPath, type FoundationLesson } from "../foundations";
import { roadmapUnits } from "../learningPath";
import { digital } from "./digital";
import { enhancedNetworks } from "./networks";
import { thinking } from "./thinking";
import { scratchLessons } from "./scratch";
import { pythonLessons } from "./python";

const specs = [...digital, ...enhancedNetworks, ...thinking, ...scratchLessons, ...pythonLessons];
const roadmap = roadmapUnits.flatMap(unit => unit.lessons.map(title => ({ title, unit })));
const total = roadmap.length;

export function courseHref(number: number) {
  const foundation = foundationLessons[number - 1];
  return foundation ? `${foundationsPath}/${foundation.slug}` : `/learn/${number}`;
}

export const courseNumbers = specs.map((_, index) => index + foundationLessons.length + 1);

export function getCourseLesson(number: number) {
  const spec = specs[number - foundationLessons.length - 1];
  const entry = roadmap[number - 1];
  if (!spec || !entry) return undefined;

  const lesson: FoundationLesson = {
    slug: String(number),
    title: entry.title,
    summary: spec.concepts[0][1],
    opening: spec.opening,
    topics: spec.concepts.map(([title, slide, notes, example], i) => ({
      title, slide, notes, example,
      ...(i === 0 && spec.photo && entry.unit.number !== 3 ? { picture: spec.photo } : entry.unit.number === 2 || entry.unit.number === 3 ? {} : { diagram: [title, spec.model[i][0], spec.model[i][1]] }),
    })),
    watch: {
      title: `Watch · ${entry.title}`,
      before: `Predict the outcome: ${spec.opening}`,
      after: `Explain how ${spec.model[0][0].toLowerCase()} leads to ${spec.model[2][0].toLowerCase()}.`,
      alternative: "Run the worked example on the preceding slide and stop before the outcome so learners can predict it.",
    },
    practice: spec.practice,
    exit: spec.exit,
    quiz: spec.quiz,
    lab: "course",
    course: {
      model: spec.model,
      widget: spec.widget,
      diagram: `/course/diagrams/${number}.webp`,
      screenshot: spec.screenshot ? `/images/scratch/${spec.screenshot}` : undefined,
      code: spec.code,
      tool: entry.unit.phase === "Scratch" ? "Scratch" : spec.code ? "Python" : undefined,
    },
  };
  return {
    lesson, unit: entry.unit,
    nextHref: number < total ? courseHref(number + 1) : undefined,
    previousHref: courseHref(number - 1),
    total,
  };
}

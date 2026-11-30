import { notFound, permanentRedirect } from "next/navigation";
import { SlidePlayer } from "@/components/foundations/SlidePlayer";
import { foundationLessons, foundationsPath, previousFoundationSlugs } from "@/data/foundations";

const pacing = [
  ["5 min", "Recall"],
  ["20 min", "Explain"],
  ["8 min", "Quiz"],
  ["22 min", "Practice"],
  ["5 min", "Exit check"],
];

export function generateStaticParams() {
  return [...foundationLessons.map(({ slug }) => ({ lesson: slug })),
    ...Object.keys(previousFoundationSlugs).map(lesson => ({ lesson }))];
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: slug } = await params;
  return { title: foundationLessons.find(lesson => lesson.slug === slug)?.title ?? "Computer Foundations" };
}

export default async function ComputerFoundationLesson({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: slug } = await params;
  if (Object.hasOwn(previousFoundationSlugs, slug)) permanentRedirect(`${foundationsPath}/${previousFoundationSlugs[slug]}`);
  const index = foundationLessons.findIndex(lesson => lesson.slug === slug);
  const lesson = foundationLessons[index];
  if (!lesson) notFound();

  return (
    <main className="cf-wrap cf-lesson">
      <SlidePlayer key={lesson.slug} lesson={lesson} lessonNumber={index + 1} lessonCount={foundationLessons.length} next={foundationLessons[index + 1]?.slug} />
      <details className="cf-teacher">
        <summary>Teacher guide · 60 minutes</summary>
        <dl className="cf-pacing">{pacing.map(([time, label]) => <div key={label}><dt>{time}</dt><dd>{label}</dd></div>)}</dl>
        <p><strong>Before teaching.</strong> Ask “{lesson.opening}” and collect two different predictions. Demonstrate one example before the independent task.</p>
        <p><strong>During the quiz.</strong> Ask learners to explain one answer aloud. Use the answer feedback to revisit a misconception.</p>
        <p><strong>During practice.</strong> {lesson.practice.join(" ")}</p>
        <p><strong>Exit check.</strong> {lesson.exit}</p>
      </details>
    </main>
  );
}

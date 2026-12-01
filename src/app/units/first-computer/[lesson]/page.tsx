import { notFound, permanentRedirect } from "next/navigation";
import { courseHref } from "@/data/course";
import { TeacherGuide } from "@/components/foundations/TeacherGuide";
import { SlidePlayer } from "@/components/foundations/SlidePlayer";
import { foundationLessons, foundationsPath, previousFoundationSlugs } from "@/data/foundations";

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
      <SlidePlayer key={lesson.slug} lesson={lesson} lessonNumber={index + 1} lessonCount={70}
        nextHref={courseHref(index + 2)} previousHref={index > 0 ? courseHref(index) : undefined} />
      <TeacherGuide lessonNumber={index + 1} lesson={lesson} />
    </main>
  );
}

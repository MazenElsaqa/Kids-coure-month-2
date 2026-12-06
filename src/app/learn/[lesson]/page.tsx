import { notFound } from "next/navigation";
import { SlidePlayer } from "@/components/foundations/SlidePlayer";
import { TeacherGuide } from "@/components/foundations/TeacherGuide";
import { courseNumbers, getCourseLesson } from "@/data/course";
import { unitTwoLessons } from "@/data/unitTwo";

export function generateStaticParams() {
  return courseNumbers.map(number => ({ lesson: String(number) }));
}

export async function generateMetadata({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson } = await params;
  return { title: getCourseLesson(Number(lesson))?.lesson.title ?? "Algorithm Adventure" };
}

export default async function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: id } = await params;
  const number = Number(id);
  const data = /^\d+$/.test(id) ? getCourseLesson(number) : undefined;
  if (!data) notFound();
  const unitTwo = data.unit.number === 2 ? unitTwoLessons[number] : undefined;
  return <main className={unitTwo ? "cf-wrap cf-lesson cf-wide-lesson du-lesson" : "cf-wrap cf-lesson"}>
    <SlidePlayer key={data.lesson.slug} lesson={data.lesson} lessonNumber={number} lessonCount={data.total}
      nextHref={data.nextHref} previousHref={data.previousHref} unitNumber={data.unit.number} unitTwo={unitTwo} />
    <TeacherGuide lessonNumber={number} lesson={data.lesson} online={unitTwo?.online} teaching={unitTwo?.teaching} />
  </main>;
}

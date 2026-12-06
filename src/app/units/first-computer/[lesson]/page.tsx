import { notFound, permanentRedirect } from "next/navigation";
import { courseHref } from "@/data/course";
import { TeacherGuide } from "@/components/foundations/TeacherGuide";
import { SlidePlayer } from "@/components/foundations/SlidePlayer";
import { unitOneApplicationQuestions, unitOneIllustrations, unitOneRealWorld, unitOneTeaching, unitOneVideos } from "@/data/unitOne";
import { unitOneInvestigations } from "@/data/unitOneInvestigations";
import { unitOneOnline } from "@/data/unitOneOnline";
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
  const foundation = foundationLessons[index];
  if (!foundation) notFound();
  const lessonNumber = index + 1;
  const online = unitOneOnline[lessonNumber];
  const lesson = { ...foundation, practice: online.practice, quiz: [...foundation.quiz, unitOneApplicationQuestions[lessonNumber]] };
  const unitOne = {
    illustration: unitOneIllustrations[lessonNumber],
    realWorld: unitOneRealWorld[lessonNumber],
    observations: unitOneInvestigations[lessonNumber],
    support: unitOneTeaching[lessonNumber],
    video: unitOneVideos[lessonNumber],
    online,
  };

  return (
    <main className="cf-wrap cf-lesson cf-wide-lesson">
      <SlidePlayer key={lesson.slug} lesson={lesson} lessonNumber={lessonNumber} lessonCount={70} unitOne={unitOne}
        nextHref={courseHref(index + 2)} previousHref={index > 0 ? courseHref(index) : undefined} />
      <TeacherGuide lessonNumber={lessonNumber} lesson={lesson} online={online} />
    </main>
  );
}

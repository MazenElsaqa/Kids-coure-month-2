import { notFound } from "next/navigation";
import { session1 } from "@/data/session1";
import { session2 } from "@/data/session2";
import { session3 } from "@/data/session3";
import { session4 } from "@/data/session4";
import { session5 } from "@/data/session5";
import { session6 } from "@/data/session6";
import { session7 } from "@/data/session7";
import { session8 } from "@/data/session8";
import { session8Practical } from "@/data/session8-practical";
import { session9 } from "@/data/session9";
import { session10 } from "@/data/session10";
import { session11 } from "@/data/session11";
import { session12 } from "@/data/session12";
import { session13 } from "@/data/session13";
import { session14 } from "@/data/session14";
import { session15 } from "@/data/session15";
import { session16 } from "@/data/session16";
import { session17 } from "@/data/session17";
import { session18 } from "@/data/session18";
import { additionalSessions } from "@/data/extraSessions";
import type { SessionData } from "@/data/types";
import { Navigation } from "@/components/Navigation";
import { SlideLayout } from "@/components/SlideLayout";
import { TeacherNotes } from "@/components/TeacherNotes";
import Link from "next/link";
import { PointsHUD } from "@/components/PointsHUD";
import { Mascot } from "@/components/Mascot";

export function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" },
    { id: "4" },
    { id: "5" },
    { id: "6" },
    { id: "7" },
    { id: "8" },
    { id: "8-practical" },
    { id: "9" },
    { id: "10" },
    { id: "11" },
    { id: "12" },
    { id: "13" },
    { id: "14" },
    { id: "15" },
    { id: "16" },
    { id: "17" },
    { id: "18" },
    ...additionalSessions.map((session) => ({ id: String(session.id) })),
  ];
}

export default async function SessionPage(props: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const searchParams = await props.searchParams;
  const params = await props.params;

  const sessionId = params.id;
  const sessions: Record<string, SessionData> = {
    "1": session1,
    "2": session2,
    "3": session3,
    "4": session4,
    "5": session5,
    "6": session6,
    "7": session7,
    "8": session8,
    "8-practical": session8Practical,
    "9": session9,
    "10": session10,
    "11": session11,
    "12": session12,
    "13": session13,
    "14": session14,
    "15": session15,
    "16": session16,
    "17": session17,
    "18": session18,
    ...Object.fromEntries(
      additionalSessions.map((session) => [String(session.id), session]),
    ),
  };

  const session = sessions[sessionId] ?? null;

  if (!session) {
    notFound();
  }

  const slideParam = searchParams.slide;
  const currentSlideId = typeof slideParam === "string" ? parseInt(slideParam, 10) : 1;
  const currentSlide = session.slides.find((s) => s.id === currentSlideId);

  if (!currentSlide) {
    notFound();
  }

  const lastReviewSlide = [...session.slides].reverse().find((s) => s.type === "review");
  const showBadge = currentSlide.type === "review" && lastReviewSlide?.id === currentSlide.id;

  const totalSlides = session.slides.length;
  const prevSlideId = currentSlideId > 1 ? currentSlideId - 1 : null;
  const nextSlideId = currentSlideId < totalSlides ? currentSlideId + 1 : null;

  if (sessionId === "1" || sessionId === "2") {
    return (
      <div className="lesson-theme">
        <Navigation
          sessionId={sessionId}
          currentSlide={currentSlideId}
          totalSlides={totalSlides}
          prevSlideId={prevSlideId}
          nextSlideId={nextSlideId}
          lesson={{ title: session.title, slides: session.slides.map(({ id, title }) => ({ id, title })) }}
        />
        <main className="min-h-[65vh]">
          <SlideLayout slide={currentSlide} sessionId={session.id} showBadge={showBadge} labTheme />
        </main>
        <div className="mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4">
          <PointsHUD />
          {nextSlideId ? (
            <Link className="lesson-button lesson-button-primary" href={`/session/${sessionId}?slide=${nextSlideId}`}>
              {currentSlide.localVideo ? "Skip or continue →" : "Next slide →"}
            </Link>
          ) : (
            <Link className="lesson-button lesson-button-primary" href={sessionId === "1" ? "/session/2?slide=1" : "/curriculum"}>
              {sessionId === "1" ? "Start Session 2 →" : "Back to the learning path →"}
            </Link>
          )}
        </div>
        <TeacherNotes key={currentSlideId} notes={currentSlide.teacherNotes} inline />
      </div>
    );
  }

  return (
    <>
      <Navigation
        sessionId={sessionId}
        currentSlide={currentSlideId}
        totalSlides={totalSlides}
        prevSlideId={prevSlideId}
        nextSlideId={nextSlideId}
      />

      <main className="overflow-hidden relative min-h-screen">
        <SlideLayout slide={currentSlide} sessionId={session.id} showBadge={showBadge} />
      </main>

      {currentSlide.teacherNotes && <TeacherNotes notes={currentSlide.teacherNotes} />}
      {currentSlide.mascotMessage && <Mascot message={currentSlide.mascotMessage} />}
    </>
  );
}

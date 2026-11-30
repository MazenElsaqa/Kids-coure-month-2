import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonLab } from "@/components/first-unit/LessonLab";
import { LessonQuiz } from "@/components/first-unit/LessonQuiz";
import { firstLessons, firstUnitPath } from "@/data/firstUnit";

const pacing = [
  ["5 min", "Recall"],
  ["20 min", "Teach"],
  ["8 min", "Quiz"],
  ["22 min", "Practice"],
  ["5 min", "Exit check"],
];

export function generateStaticParams() {
  return firstLessons.map(({ slug }) => ({ lesson: slug }));
}

export default async function FirstComputerLesson({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson: slug } = await params;
  const index = firstLessons.findIndex(lesson => lesson.slug === slug);
  const lesson = firstLessons[index];
  if (!lesson) notFound();
  const next = firstLessons[index + 1];

  return (
    <main className="fu-wrap fu-lesson" data-scene={lesson.scene}>
      <div className="fu-lesson-head">
        <p className="fu-kicker">Unit 1 <span> / </span> Lesson {String(index + 1).padStart(2, "0")} of 04 <span> / </span> 60 minutes</p>
        <h1>{lesson.title}</h1>
        <p>{lesson.summary}</p>
      </div>
      <nav className="fu-section-nav" aria-label="Lesson sections">
        <a href="#lab">Visual lab</a><a href="#study">Study notes</a><a href="#quiz">Quiz</a><a href="#practice">Practice</a><a href="#teacher">Teacher guide</a>
      </nav>

      <section id="lab" className="fu-section">
        <div className="fu-section-heading"><h2>Visual lab</h2><span>Practice model</span></div>
        <LessonLab scene={lesson.scene} />
      </section>

      <section id="study" className="fu-section">
        <div className="fu-section-heading"><h2>Study notes</h2></div>
        <div className="fu-topics">
          {lesson.topics.map((topic, i) => (
            <article key={topic.title}>
              <span className="fu-topic-index" aria-hidden="true">0{i + 1}</span>
              <h3>{topic.title}</h3><p>{topic.text}</p>
              <p className="fu-example"><strong>Example</strong><br />{topic.example}</p>
            </article>
          ))}
        </div>
        <div className="fu-paper">
          <h3>Worked example</h3>
          <ol>{lesson.worked.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
        {index === 0 && (
          <details className="fu-paper fu-reference">
            <summary>See the real Scratch editor</summary>
            <Image src="/images/scratch/editor-full.webp" alt="Scratch editor with block groups on the left, scripting area in the middle and the stage on the right" width={1200} height={670} sizes="(max-width: 800px) 100vw, 820px" />
          </details>
        )}
      </section>

      <section id="quiz" className="fu-section">
        <div className="fu-section-heading"><h2>Quiz</h2><span>5 questions</span></div>
        <LessonQuiz questions={lesson.quiz} />
      </section>

      <section id="practice" className="fu-section">
        <div className="fu-section-heading"><h2>Practice in Scratch</h2></div>
        <div className="fu-paper">
          <h3>{lesson.practice.title}</h3>
          <div className="fu-actions fu-resource-links">
            <a className="fu-button" href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noreferrer">Open Scratch ↗</a>
            <a className="fu-button fu-quiet" href="/lesson-files/FirstRobot.sb3" download>Download FirstRobot.sb3</a>
          </div>
          <ol>{lesson.practice.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <p><strong>Show your result.</strong> {lesson.practice.check}</p>
          <p><strong>Extra challenge.</strong> {lesson.practice.stretch}</p>
        </div>
      </section>

      <details id="teacher" className="fu-section fu-paper fu-reference">
        <summary>Teacher guide · 60 minutes</summary>
        <dl className="fu-pacing">{pacing.map(([time, task]) => <div key={task}><dt>{time}</dt><dd>{task}</dd></div>)}</dl>
        <p><strong>Ask before running the lab.</strong> {lesson.teacher.ask}</p>
        <p><strong>Listen for.</strong> {lesson.teacher.listenFor}</p>
        <p><strong>Common misunderstanding.</strong> {lesson.teacher.misconception}</p>
        <p><strong>Exit check.</strong> {lesson.teacher.exit}</p>
        {index === 0 && <div className="fu-video-slot" aria-label="Empty optional video placeholder" />}
      </details>

      <footer className="fu-lesson-footer">
        <Link className="fu-button fu-quiet" href={firstUnitPath}>← All four lessons</Link>
        {next && <Link className="fu-button" href={`${firstUnitPath}/${next.slug}`}>Next lesson →</Link>}
      </footer>
    </main>
  );
}

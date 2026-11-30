"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { foundationsPath, type FoundationLesson } from "@/data/foundations";
import { DeviceExplorer, FoundationsLab } from "./Labs";
import { Photo } from "./Photo";
import { CourseLab } from "./CourseLab";

type Slide = { id: string; chapter: string; title: string; body: ReactNode };

function Diagram({ items }: { items: string[] }) {
  return <ol className="cf-flow">{items.map((step, index) => (
    <li key={step}><small>{String(index + 1).padStart(2, "0")}</small><strong>{step}</strong></li>
  ))}</ol>;
}

export function SlidePlayer({ lesson, lessonNumber, lessonCount, nextHref, previousHref, unitLabel = "Unit 1" }: {
  lesson: FoundationLesson; lessonNumber: number; lessonCount: number; nextHref?: string; previousHref?: string; unitLabel?: string;
}) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [full, setFull] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const course = lesson.course;
  const courseVisual = course && (
    <figure className="cf-course-image">
      <Image src={course.diagram} width={1200} height={720} sizes="(max-width: 48rem) 90vw, 48vw"
        alt={course.model.map(([label, observation]) => `${label}: ${observation}`).join(". ")} priority />
    </figure>
  );
  const toolLinks = course?.tool && <div className="cf-actions">
    {course.tool === "Scratch"
      ? <a href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noreferrer" className="cf-link">Open the Scratch editor ↗</a>
      : <a href={`/learn/${lessonNumber}/example`} download className="cf-link">Download Python example ↓</a>}
  </div>;
  const slides: Slide[] = [
    { id: "start", chapter: "Start", title: lesson.title, body: <div className="cf-pair">
      <div><p className="cf-lead">{lesson.summary}</p><h3>{lesson.opening}</h3></div>
      {courseVisual ?? (lesson.topics[0].picture
        ? <Photo name={lesson.topics[0].picture} label={lesson.title} priority />
        : <Diagram items={lesson.topics[0].diagram ?? []} />)}
    </div> },
    ...lesson.topics.map((topic, i) => ({ id: `learn-${i + 1}`, chapter: "Explain", title: topic.title, body: <div className="cf-pair">
      <div><p className="cf-lead">{topic.slide}</p><p className="cf-example">{topic.example}</p></div>
      {topic.picture ? <Photo name={topic.picture} label={topic.title} /> : <Diagram items={topic.diagram ?? []} />}
    </div> })),
    ...(lesson.lab === "io" ? [{
      id: "device-guide", chapter: "Device guide", title: "Meet the devices",
      body: <div data-lab><DeviceExplorer mode="guide" /></div>,
    }] : []),
    ...(course ? [{ id: "example", chapter: "Example", title: "Worked example", body: <div className="cf-pair">
      {course.screenshot
        ? <figure className="cf-course-image"><Image src={course.screenshot} alt="Scratch editor reference" width={960} height={540} sizes="(max-width: 48rem) 90vw, 48vw" /><figcaption>Scratch editor reference · Scratch Foundation / MIT</figcaption></figure>
        : courseVisual}
      <div>
        {course.code ? <pre className="cf-code" tabIndex={0}><code>{course.code}</code></pre>
          : <ol className="cf-tasklist">{course.model.map(([label, observation]) => <li key={label}><strong>{label}.</strong> {observation}</li>)}</ol>}
        {toolLinks}
      </div>
    </div> }] : []),
    { id: "watch", chapter: "Watch", title: lesson.watch.title, body: <div className="cf-pair">
      <div className="cf-video" role="img" aria-label="Empty video placeholder"><span>Video placeholder</span></div>
      <dl className="cf-watch"><dt>Before watching</dt><dd>{lesson.watch.before}</dd><dt>After watching</dt><dd>{lesson.watch.after}</dd><dt>Without a video</dt><dd>{lesson.watch.alternative}</dd></dl>
    </div> },
    { id: "activity", chapter: "Activity", title: "Try it in the lab", body: null },
    { id: "practice", chapter: "Activity", title: "Practise and check your work", body: <div>{toolLinks}<ol className="cf-tasklist">
      {lesson.practice.map(step => <li key={step}>{step}</li>)}
    </ol></div> },
    ...lesson.quiz.map(([prompt, choices, answer, feedback], i) => ({
      id: `quiz-${i + 1}`, chapter: "Quiz", title: prompt, body: <div className="cf-quiz">
        <p className="cf-kicker">Question {i + 1} / {lesson.quiz.length}</p>
        <div className="cf-choices">{choices.map((choice, j) => (
          <button type="button" key={choice} aria-pressed={answers[i] === j}
            onClick={() => setAnswers(previous => ({ ...previous, [i]: j }))}>{choice}</button>
        ))}</div>
        <p className="cf-result" role="status">{answers[i] === undefined ? "Choose an answer and explain your reasoning." : `${answers[i] === answer ? "Correct." : "Review this one."} ${feedback}`}</p>
      </div>,
    })),
    { id: "exit", chapter: "Review", title: "Show what you learned", body: <div className="cf-quiz">
      <p className="cf-lead">{lesson.exit}</p>
      <p>{Object.entries(answers).filter(([i, choice]) => lesson.quiz[Number(i)]?.[2] === choice).length} of {lesson.quiz.length} quiz questions correct.</p>
      <nav className="cf-actions" aria-label="Course lessons">
        {previousHref && <Link className="cf-link" href={previousHref}>← Previous lesson</Link>}
        {nextHref ? <Link className="cf-link" href={nextHref}>Next lesson →</Link>
          : <Link className="cf-link" href="/curriculum">Back to curriculum →</Link>}
      </nav>
    </div> },
    { id: "study", chapter: "Study notes", title: "Study notes", body: <div className="cf-study">
      {lesson.topics.map(topic => <article key={topic.title}>
        <h3>{topic.title}</h3><p>{topic.notes}</p><p><strong>Worked example.</strong> {topic.example}</p>
        {topic.picture ? <Photo name={topic.picture} label={topic.title} /> : <Diagram items={topic.diagram ?? []} />}
      </article>)}
      {course && <article>
        <h3>Worked example · trace and explain</h3>
        <ol>{course.model.map(([label, observation]) => <li key={label}><strong>{label}.</strong> {observation}</li>)}</ol>
        {course.code && <pre className="cf-code" tabIndex={0}><code>{course.code}</code></pre>}{toolLinks}
      </article>}
      <details><summary>Review questions and explanations</summary>
        <ol>{lesson.quiz.map(([prompt, choices, answer, feedback]) => (
          <li key={prompt}><strong>{prompt}</strong><p>{choices[answer]}. {feedback}</p></li>
        ))}</ol>
      </details>
    </div> },
  ];
  const key = slides.map(slide => slide.id).join("|");
  const max = slides.length - 1;
  const current = slides[index];
  const chapters = Array.from(new Set(slides.map(slide => slide.chapter)));

  useEffect(() => {
    const ids = key.split("|");
    const sync = () => {
      const found = ids.indexOf(window.location.hash.slice(1));
      setIndex(found < 0 ? 0 : found);
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", sync); };
  }, [key]);

  useEffect(() => {
    const ids = key.split("|");
    const change = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented
        || (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable], [data-lab]"))) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const focus = document.activeElement;
      if (focus instanceof HTMLElement && !player.current?.contains(focus) && focus !== document.body) return;
      event.preventDefault();
      const value = Math.min(ids.length - 1, Math.max(0, index + (event.key === "ArrowRight" ? 1 : -1)));
      if (value === index) return;
      setIndex(value);
      window.history.replaceState(window.history.state, "", "#" + ids[value]);
      requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); player.current?.scrollIntoView({ block: "start" }); });
    };
    window.addEventListener("keydown", change);
    return () => window.removeEventListener("keydown", change);
  }, [key, index]);

  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === player.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function go(value: number) {
    setIndex(value);
    window.history.replaceState(window.history.state, "", "#" + slides[value].id);
    requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); player.current?.scrollIntoView({ block: "start" }); });
  }

  return (
    <div className="cf-player" ref={player}>
      <header className="cf-player-bar">
        <div className="cf-player-top">
          <Link href={course ? "/curriculum" : foundationsPath} className="cf-link">← {unitLabel}</Link>
          <span>Lesson {String(lessonNumber).padStart(2, "0")} / {lessonCount}</span>
          <span aria-live="polite">Slide {index + 1} / {slides.length}</span>
        </div>
        <progress value={index + 1} max={slides.length} aria-label="Slide progress" />
        <nav className="cf-chapters" aria-label="Lesson sections">
          {chapters.map(chapter => <button key={chapter} type="button" aria-current={current.chapter === chapter ? "step" : undefined}
            onClick={() => go(slides.findIndex(slide => slide.chapter === chapter))}>{chapter}</button>)}
        </nav>
      </header>
      <section className="cf-slide">
        <h1 ref={heading} tabIndex={-1}>{current.title}</h1>
        {current.body}
        {current.id === "activity" && <div data-lab>{course ? <CourseLab course={course} /> : <FoundationsLab lab={lesson.lab} />}</div>}
      </section>
      <footer className="cf-player-foot">
        <button type="button" disabled={index === 0} onClick={() => go(index - 1)}>← Previous</button>
        <button type="button" onClick={() => {
          if (document.fullscreenElement === player.current) void document.exitFullscreen?.().catch(() => {});
          else void player.current?.requestFullscreen?.().catch(() => {});
        }}>{full ? "Exit full screen" : "Full screen"}</button>
        <button type="button" className="cf-primary" disabled={index === max} onClick={() => go(index + 1)}>
          {current.id === "watch" ? "Skip video →" : "Next →"}
        </button>
      </footer>
    </div>
  );
}

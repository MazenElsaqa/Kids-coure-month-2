"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { type FoundationLesson } from "@/data/foundations";
import { DeviceExplorer, FoundationsLab } from "./Labs";
import { Photo } from "./Photo";
import { CourseLab } from "./CourseLab";
import { teachingSupport, type TeachingSupport } from "@/data/course/teaching";
import type { RealWorldScene, UnitVideo } from "@/data/unitOne";
import type { Observation } from "@/data/unitOneInvestigations";
import type { OnlineLesson } from "@/data/unitOneOnline";
import type { LessonPresentation } from "@/data/unitTwo";
import { NetworkLab } from "./NetworkLab";
import { DigitalCover, DigitalLab, DigitalPhotos, DigitalTheory } from "./DigitalLessonView";
import { ExhibitExplorer } from "./ExhibitExplorer";
import { LessonVideo } from "./LessonVideo";
import { LessonQuiz, QuizReview, useQuiz } from "./LessonQuiz";
import { LessonState, rememberSlide, resetLab } from "./learningState";
import { HomeworkSlide, OnlineTheory } from "./OnlineLessonSlides";

type Slide = { id: string; chapter: string; title: string; body: ReactNode; questionIndex?: number };

function focusSlide(heading: HTMLHeadingElement | null, player: HTMLDivElement | null) {
  heading?.focus({ preventScroll: true });
  if (player && document.fullscreenElement === player) player.scrollTo({ top: 0 });
  else player?.scrollIntoView({ block: "start" });
}

function Diagram({ items }: { items: string[] }) {
  return <ol className="cf-flow">{items.map((step, index) => (
    <li key={step}><small>{String(index + 1).padStart(2, "0")}</small><strong>{step}</strong></li>
  ))}</ol>;
}

export function SlidePlayer({ lesson, lessonNumber, lessonCount, nextHref, previousHref, unitNumber = 1, unitOne, illustratedLesson }: {
  lesson: FoundationLesson; lessonNumber: number; lessonCount: number; nextHref?: string; previousHref?: string; unitNumber?: number;
  illustratedLesson?: LessonPresentation;
  unitOne?: { illustration: string; realWorld: RealWorldScene; observations: Observation[]; support?: TeachingSupport; video?: UnitVideo; online: OnlineLesson };
}) {
  const [index, setIndex] = useState(0);
  const [resetCount, setResetCount] = useState(0);
  const quiz = useQuiz(lesson.slug, lesson.quiz);
  const [full, setFull] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const course = lesson.course;
  const IllustratedLab = unitNumber === 3 ? NetworkLab : DigitalLab;
  const online = unitOne?.online ?? illustratedLesson?.online;
  const guided = Boolean(online);
  const demoId = illustratedLesson ? "example" : "teach-example";
  const photoTitle = unitOne?.realWorld.title ?? illustratedLesson?.title;
  const support = unitOne?.support ?? illustratedLesson?.teaching ?? teachingSupport[lessonNumber];
  const video = unitOne?.video;
  const homework = online?.homework;
  const exampleSlide: Slide[] = support ? [{
    id: "teach-example", chapter: unitOne ? "Demo" : "Explain", title: support.example.title, body: unitOne ? null : <div className="cf-pair">
      <p className="cf-lead">{support.example.explanation}</p>
      <ol className="cf-tasklist">{support.example.trace.map(step => <li key={step}>{step}</li>)}</ol>
    </div>,
  }] : [];
  const courseVisual = course && (
    <figure className="cf-course-image">
      <Image src={course.diagram} width={1200} height={720} sizes="(max-width: 48rem) 90vw, 48vw"
        alt={course.model.map(([label, observation]) => `${label}: ${observation}`).join(". ")} priority />
    </figure>
  );
  const toolLinks = course?.tool && <div className="cf-actions">
    {course.tool === "Scratch"
      ? <>
        {lessonNumber === 38 && <a href="/lesson-files/ScoreboardStarter.sb3" download className="cf-link">Download scoreboard starter ↓</a>}
        <a href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noreferrer" className="cf-link">Open the Scratch editor ↗</a>
      </>
      : <a href={`/learn/${lessonNumber}/example`} download className="cf-link">Download Python example ↓</a>}
  </div>;
  const illustratedExample: Slide[] = illustratedLesson ? [{ id: "example", chapter: "Demo", title: illustratedLesson.teaching.example.title, body: null }] : [];
  const slides: Slide[] = [
    { id: "start", chapter: "Start", title: lesson.title, body: guided ? null : <div className="cf-pair">
      <div><p className="cf-lead">{lesson.summary}</p><h3>{lesson.opening}</h3></div>
      {courseVisual ?? (lesson.topics[0].picture
        ? <Photo name={lesson.topics[0].picture} label={lesson.title} priority />
        : <Diagram items={lesson.topics[0].diagram ?? []} />)}
    </div> },
    ...(guided ? [{ id: "agenda", chapter: "Plan", title: "What we’ll learn", body: null }] : []),
    ...(photoTitle ? [{ id: "real-world", chapter: "Photos", title: photoTitle, body: null }] : []),
    ...lesson.topics.map((topic, i) => ({ id: `learn-${i + 1}`, chapter: "Explain", title: topic.title, body: unitOne
      ? <OnlineTheory key={topic.title} title={topic.title} idea={topic.slide} example={topic.example} picture={topic.picture}
          steps={topic.diagram} lessonNumber={lessonNumber} topicIndex={i} showDemo={id => openSlide(id)} />
      : illustratedLesson ? <DigitalTheory key={topic.title} topic={topic} model={illustratedLesson.theory[i]} rgb={lessonNumber === 14 && i === 2} onExample={() => openSlide("example")} />
      : <div className="cf-pair">
      <div><p className="cf-lead">{topic.slide}</p><p className="cf-example">{topic.example}</p></div>
      {topic.picture ? <Photo name={topic.picture} label={topic.title} /> : <Diagram items={topic.diagram ?? []} />}
    </div> })),
    ...(guided ? [] : exampleSlide),
    ...(support ? [
      { id: "teach-check", chapter: "Explain", title: guided ? "Think before the example" : "Predict and explain", body: <div className="cf-study">
        <p>{support.selfCheck.question}</p>
        <details><summary>Check your reasoning</summary><p>{support.selfCheck.answer}</p></details>
      </div> },
    ] : []),
    ...(lesson.lab === "io" ? [{
      id: "device-guide", chapter: "Device guide", title: "Meet the devices",
      body: <div data-lab><DeviceExplorer mode="guide" /></div>,
    }] : []),
    ...(course && !illustratedLesson ? [{ id: "example", chapter: "Example", title: "Worked example", body: <div className="cf-pair">
      {course.screenshot
        ? <figure className="cf-course-image"><Image src={course.screenshot} alt="Scratch editor reference" width={960} height={540} sizes="(max-width: 48rem) 90vw, 48vw" /><figcaption>Scratch editor reference · Scratch Foundation / MIT</figcaption></figure>
        : courseVisual}
      <div>
        {course.code ? <pre className="cf-code" tabIndex={0}><code>{course.code}</code></pre>
          : <ol className="cf-tasklist">{course.model.map(([label, observation]) => <li key={label}><strong>{label}.</strong> {observation}</li>)}</ol>}
        {toolLinks}
      </div>
    </div> }] : []),
    { id: "watch", chapter: "Watch", title: illustratedLesson ? "Observe the live model" : lesson.watch.title, body: <div className={guided ? "cf-pair cf-screening" : "cf-pair"}>
      {video ? <LessonVideo video={video} /> : guided ? <div className="cf-live-watch">
        <h2>Watch your teacher try it</h2><p>{(unitNumber === 3 ? illustratedLesson?.online.host : illustratedLesson?.online.cue) ?? lesson.watch.alternative}</p>
        <button type="button" className="cf-primary" onClick={() => openSlide(demoId)}>Open the class demonstration →</button>
      </div> : <div className="cf-video" role="img" aria-label="Empty video placeholder"><span>Video placeholder</span></div>}
      <dl className="cf-watch"><dt>Before watching</dt><dd>{illustratedLesson?.teaching.selfCheck.question ?? lesson.watch.before}</dd>
        {video && <><dt>Watch for</dt><dd>{video.focus}</dd></>}<dt>After watching</dt><dd>{illustratedLesson?.teaching.check ?? lesson.watch.after}</dd>
        {(video || !guided) && <><dt>{guided ? "Class demonstration" : "Without a video"}</dt><dd>{lesson.watch.alternative}</dd></>}</dl>
    </div> },
    ...(unitOne ? exampleSlide : illustratedExample),
    ...(!guided ? [{ id: "activity", chapter: "Activity", title: "Try it in the lab", body: null }] : []),
    { id: "practice", chapter: "Activity", title: guided ? "Your practice mission" : "Practise and check your work", body: <div>{toolLinks}<ol className="cf-tasklist">
      {lesson.practice.map(step => <li key={step}>{step}</li>)}
    </ol>{guided && <button type="button" className="cf-primary" onClick={() => openSlide("activity")}>Start practice →</button>}</div> },
    ...(guided ? [{ id: "activity", chapter: "Activity", title: "Try it in your browser", body: null }] : []),
    ...(unitOne && lesson.lab === "io" ? [{
      id: "classify-devices", chapter: "Activity", title: "Classify the devices",
      body: <div data-lab="io"><DeviceExplorer mode="practice" /></div>,
    }] : []),
    ...lesson.quiz.map((question, i) => ({
      id: `quiz-${i + 1}`, chapter: "Quiz", title: question[0],
      questionIndex: i, body: null,
    })),
    { id: "quiz-results", chapter: "Quiz", title: "Quiz results", body: null },
    homework ? { id: "homework", chapter: "HW", title: homework.title, body:
      <HomeworkSlide homework={homework} previousHref={previousHref} nextHref={nextHref} openActivity={() => openSlide("activity")} />,
    } : { id: "exit", chapter: "Review", title: "Show what you learned", body: <div className="cf-quiz">
      <p className="cf-lead">{lesson.exit}</p>
      <nav className="cf-actions" aria-label="Course lessons">
        {previousHref && <Link className="cf-link" href={previousHref}>← Previous lesson</Link>}
        {nextHref ? <Link className="cf-link" href={nextHref}>Next lesson →</Link>
          : <Link className="cf-link" href="/curriculum">Back to curriculum →</Link>}
      </nav>
    </div> },
    { id: "study", chapter: "Study notes", title: guided ? `${lesson.title} · Study notes` : "Study notes", body: <div className="cf-study">
      {lesson.topics.map(topic => <article key={topic.title}>
        <h3>{topic.title}</h3><p>{topic.notes}</p><p><strong>{guided ? "Try this." : "Worked example."}</strong> {topic.example}</p>
        {topic.picture ? <Photo name={topic.picture} label={illustratedLesson?.photos[0].alt ?? topic.title} />
          : topic.diagram?.length ? <Diagram items={topic.diagram} /> : null}
      </article>)}
      {course && !illustratedLesson && <article>
        <h3>Worked example · trace and explain</h3>
        <ol>{course.model.map(([label, observation]) => <li key={label}><strong>{label}.</strong> {observation}</li>)}</ol>
        {course.code && <pre className="cf-code" tabIndex={0}><code>{course.code}</code></pre>}{toolLinks}
      </article>}
      {support && <>
        <article>
          <h3>{support.example.title}</h3>
          <p>{support.example.explanation}</p>
          <ol className="cf-tasklist">{support.example.trace.map(step => <li key={step}>{step}</li>)}</ol>
        </article>
        <article>
          <h3>Common mistake and self-check</h3>
          <p>{support.misconception} {support.ifUnsure}</p>
          <p>{support.selfCheck.question}</p>
          <details><summary>Check your answer</summary><p>{support.selfCheck.answer}</p></details>
        </article>
      </>}
      {unitOne && <article>
        <h3>Things to notice in the real world</h3>
        <ul className="cf-study-observations">{unitOne.observations.map(item =>
          <li key={item.label}><strong>{item.label}.</strong> {item.detail}</li>)}</ul>
      </article>}
      <button type="button" className="cf-print" onClick={() => window.print()}>Print study notes</button>
    </div> },
  ];
  const key = slides.map(slide => slide.id).join("|");
  const max = slides.length - 1;
  const current = slides[index];
  const labScope = guided && current.id === demoId ? `${lesson.slug}:demo` : lesson.slug;
  const skipQuestion = guided && current.questionIndex !== undefined && quiz.attempt.answers[current.questionIndex] === undefined;
  function restartActivity() {
    if (!guided || window.confirm("Start over? This clears the answers and any text you entered in this activity.")) {
      resetLab(labScope);
      if (guided) setResetCount(count => count + 1);
    }
  }
  const chapters = Array.from(new Set(slides.map(slide => slide.chapter)));

  useEffect(() => {
    const ids = key.split("|");
    const sync = () => {
      const hash = window.location.hash.slice(1);
      const linked = hash === "exit" && ids.includes("homework") ? "homework"
        : illustratedLesson && hash === "teach-example" ? "example" : hash;
      const found = ids.indexOf(linked);
      const next = found < 0 ? 0 : found;
      setIndex(next);
      rememberSlide(lessonNumber, ids[next]);
    };
    const frame = requestAnimationFrame(sync);
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, [key, lessonNumber, illustratedLesson]);

  useEffect(() => {
    const ids = key.split("|");
    const change = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented
        || (event.target instanceof HTMLElement && event.target.closest("input, textarea, select, [contenteditable], [data-lab], [data-exam]"))) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const focus = document.activeElement;
      if (focus instanceof HTMLElement && !player.current?.contains(focus) && focus !== document.body) return;
      event.preventDefault();
      const value = Math.min(ids.length - 1, Math.max(0, index + (event.key === "ArrowRight" ? 1 : -1)));
      if (value === index) return;
      setIndex(value);
      window.history.replaceState(window.history.state, "", "#" + ids[value]);
      rememberSlide(lessonNumber, ids[value]);
      requestAnimationFrame(() => focusSlide(heading.current, player.current));
    };
    window.addEventListener("keydown", change);
    return () => window.removeEventListener("keydown", change);
  }, [key, index, lessonNumber]);

  useEffect(() => {
    const sync = () => setFull(document.fullscreenElement === player.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function go(value: number) {
    setIndex(value);
    window.history.replaceState(window.history.state, "", "#" + slides[value].id);
    rememberSlide(lessonNumber, slides[value].id);
    requestAnimationFrame(() => focusSlide(heading.current, player.current));
  }

  function openSlide(id: string) {
    const target = slides.findIndex(slide => slide.id === id);
    if (target >= 0) go(target);
  }

  const chapterButtons = chapters.map(chapter => (
    <button key={chapter} type="button" aria-current={current.chapter === chapter ? "step" : undefined}
      onClick={event => {
        event.currentTarget.closest("details")?.removeAttribute("open");
        go(slides.findIndex(slide => slide.chapter === chapter));
      }}>{chapter}</button>
  ));

  const showIntro = guided && current.id === "start";

  return (
    <LessonState.Provider value={labScope}>
      <div className="cf-player" data-unit-one={Boolean(unitOne)} data-unit-two={unitNumber === 2 && Boolean(illustratedLesson)} data-unit-three={unitNumber === 3 && Boolean(illustratedLesson)} data-chapter={current.chapter} ref={player}>
        <header className="cf-player-bar">
          <div className="cf-player-top">
            <a href={`/curriculum#unit-${unitNumber}`} className="cf-link">← Unit {unitNumber}</a>
            {guided
              ? <span className="cf-stage-name">{lesson.title}</span>
              : <span>Lesson {String(lessonNumber).padStart(2, "0")} / {lessonCount}</span>}
            <span aria-live="polite">Slide {index + 1} / {slides.length}</span>
          </div>
          <progress value={index + 1} max={slides.length} aria-label="Slide progress" />
          <nav className="cf-chapters" aria-label="Lesson sections">{chapterButtons}</nav>
          <details className="cf-chapter-menu">
            <summary>Sections · {current.chapter}</summary>
            <nav aria-label="Lesson sections">{chapterButtons}</nav>
          </details>
        </header>
        <section className="cf-slide" data-slide={current.id}>
          {showIntro
            ? <div className="cf-wide-intro">
              <div className="cf-wide-intro-copy">
                <p className="cf-kicker">Lesson {lessonNumber} / 60 minutes</p>
                <h1 ref={heading} tabIndex={-1}>{current.title}</h1>
                <p className="cf-opening-question">{lesson.opening}</p>
                <p className="cf-lead">{lesson.summary}</p>
                <div className="cf-actions">
                  <button type="button" className="cf-primary" onClick={() => openSlide("agenda")}>Start lesson</button>
                  <button type="button" onClick={() => openSlide("practice")}>Try the activity</button>
                </div>
              </div>
              {unitOne ? <figure className="cf-course-image cf-wide-illustration">
                <Image src={`/course/unit-one/${lessonNumber}.webp`} width={1080} height={650} alt={unitOne.illustration}
                  sizes="(max-width: 56rem) 94vw, 56vw" priority />
              </figure> : illustratedLesson && <DigitalCover photo={illustratedLesson.photos[0]} />}
            </div>
            : <header className={guided ? "cf-scene-heading" : undefined}>
              {guided && <p className="cf-kicker">{current.id === demoId ? "Live demonstration" : current.chapter}</p>}
              <h1 ref={heading} tabIndex={-1}>{current.title}</h1>
            </header>}
          {current.body}
          {online && current.id === "agenda" && <div className="cf-wide-agenda">
            <p className="cf-lead">{support?.goal ?? lesson.summary}</p>
            <p className="cf-agenda-timing">Opening 5 min · Photos and Explain 25 min · Watch and Demo 7 min · Practice 14 min · Quiz 5 min · HW 4 min</p>
            <div className="cf-agenda-grid">
              <div className="cf-agenda-theory">
                <h2>Explore the ideas</h2>
                <ol aria-label="Theory slides">
                  {lesson.topics.map((topic, i) => <li key={topic.title}>
                    <button type="button" onClick={() => openSlide(`learn-${i + 1}`)}>
                      <span>{String(i + 1).padStart(2, "0")}</span>{topic.title}<span aria-hidden="true">→</span>
                    </button>
                  </li>)}
                </ol>
              </div>
              <div className="cf-agenda-shortcuts">
                <button type="button" data-route="photo" onClick={() => openSlide("real-world")}>
                  <strong>Spot it in a real photo</strong><span>{photoTitle}</span>
                </button>
                <button type="button" data-route="demo" onClick={() => openSlide(demoId)}>
                  <strong>See it in action</strong><span>{support?.example.title}</span>
                </button>
                <button type="button" data-route="watch" onClick={() => openSlide("watch")}>
                  <strong>{video ? "Watch and discuss" : "Class demonstration"}</strong><span>{video?.title ?? lesson.watch.title}</span>
                </button>
                <button type="button" data-route="lab" onClick={() => openSlide("practice")}>
                  <strong>Try it in your browser</strong><span>{online.cue}</span>
                </button>
                <button type="button" data-route="quiz" onClick={() => openSlide("quiz-1")}>
                  <strong>Take the quiz</strong><span>Check your understanding with a score out of 10.</span>
                </button>
                <button type="button" onClick={() => openSlide("homework")}>
                  <strong>See the homework</strong><span>{online.homework.title}</span>
                </button>
              </div>
            </div>
          </div>}
          {illustratedLesson && current.id === "real-world" && <DigitalPhotos photos={illustratedLesson.photos} />}
          {unitOne && current.id === "real-world" &&
            <ExhibitExplorer key={lesson.slug} exhibit={unitOne.realWorld} observations={unitOne.observations} lessonNumber={lessonNumber} />}
          {unitOne && video && current.id === "watch" &&
            <button type="button" className="cf-try-lab" onClick={() => openSlide("teach-example")}>Try the demonstration</button>}
          {unitOne && support && current.id === "teach-example" && <div className="cf-online-demonstration">
            <p className="cf-online-idea">{unitOne.online.cue}</p>
            <div data-lab={lesson.lab} key={resetCount}><FoundationsLab lab={lesson.lab} demonstration />
              <button type="button" className="cf-reset-lab" onClick={restartActivity}>Restart demonstration</button>
            </div>
            <details className="cf-demo-steps">
              <summary>Explain what happened</summary>
              <p>{support.example.explanation}</p>
              <ol>{support.example.trace.map(step => <li key={step}>{step}</li>)}</ol>
            </details>
          </div>}
          {illustratedLesson && current.id === "example" && <div className="du-demo">
            <p className="du-caption">{illustratedLesson.online.cue}</p>
            <div data-lab={unitNumber === 3 ? "network" : "digital"} key={resetCount}><IllustratedLab number={lessonNumber} demonstration />
              <button type="button" className="cf-reset-lab" onClick={restartActivity}>Restart demonstration</button>
            </div>
            <details className="du-detail">
              <summary>Explain what happened</summary>
              <p>{illustratedLesson.teaching.example.explanation}</p>
              <ol className="cf-tasklist">{illustratedLesson.teaching.example.trace.map(step => <li key={step}>{step}</li>)}</ol>
            </details>
          </div>}
          {current.questionIndex !== undefined && <LessonQuiz
            question={lesson.quiz[current.questionIndex]} index={current.questionIndex} total={lesson.quiz.length}
            quiz={quiz} showHint={guided} onReview={() => openSlide("quiz-results")} />}
          {current.id === "quiz-results" && <QuizReview questions={lesson.quiz} quiz={quiz} distinguishProgress={guided}
            goToQuestion={question => openSlide(`quiz-${question + 1}`)} />}
          {current.id === "exit" && <button type="button" className="cf-try-lab" onClick={() => openSlide("quiz-results")}>See quiz results</button>}
          {current.id === "study" && <button type="button" className="cf-try-lab" onClick={() => openSlide("quiz-1")}>Take the lesson quiz</button>}
          {current.id === "activity" && <div data-lab={lesson.lab} key={resetCount}>
            {guided && <details className="cf-activity-directions">
              <summary>Practice instructions</summary><ol className="cf-tasklist">{lesson.practice.map(step => <li key={step}>{step}</li>)}</ol>
            </details>}
            {illustratedLesson ? <IllustratedLab number={lessonNumber} /> : course ? <CourseLab course={course} lessonNumber={lessonNumber} /> : <FoundationsLab lab={lesson.lab} />}
            <button type="button" className="cf-reset-lab" onClick={restartActivity}>Reset activity</button>
          </div>}
        </section>
        <footer className="cf-player-foot">
          <button type="button" disabled={index === 0} onClick={() => go(index - 1)}>← Previous</button>
          <button type="button" onClick={() => {
            if (document.fullscreenElement === player.current) void document.exitFullscreen?.().catch(() => {});
            else void player.current?.requestFullscreen?.().catch(() => {});
          }}>{full ? "Exit full screen" : "Full screen"}</button>
          <button type="button" className="cf-primary" disabled={index === max} onClick={() => go(index + 1)}>
            {current.id === "watch" ? (guided ? "Next →" : "Skip video →")
              : current.id === `quiz-${lesson.quiz.length}` ? (guided ? (quiz.firstBlank < 0 ? "Final results →" : "See quiz progress →") : "Review quiz →")
              : skipQuestion ? "Skip question →" : "Next →"}
          </button>
        </footer>
      </div>
    </LessonState.Provider>
  );
}

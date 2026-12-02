"use client";

import { useState } from "react";
import Link from "next/link";
import type { OnlineLesson } from "@/data/unitOneOnline";
import { Photo } from "./Photo";

type TheoryProps = {
  title: string;
  idea: string;
  example: string;
  picture?: string;
  steps?: string[];
  showDemo: () => void;
};

export function OnlineTheory({ title, idea, example, picture, steps, showDemo }: TheoryProps) {
  const [index, setIndex] = useState(0);
  const exampleLine = steps?.[index];
  const route = exampleLine?.split(" → ");

  return <div className="cf-online-theory">
    <p className="cf-online-idea">{idea}</p>
    {picture && <Photo name={picture} label={title} expandable />}
    {steps && route && <div className="cf-idea-board" data-lab>
      <p className="cf-idea-display" aria-live="polite">
        {route.length > 1 ? <strong className="cf-idea-path" key={index}>{route.map((node, i) =>
          <span key={i}>{i > 0 && <span className="cf-idea-arrow"> → </span>}{node}</span>)}</strong>
          : <strong key={index}>{exampleLine}</strong>}
      </p>
      {steps.length > 1 && <div className="cf-idea-controls">
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>← Back</button>
        <span>{index + 1} / {steps.length}</span>
        <button type="button" onClick={() => setIndex((index + 1) % steps.length)}>
          {index + 1 === steps.length ? "Start again ↺" : "Reveal next →"}
        </button>
      </div>}
    </div>}
    <div className="cf-online-example">
      <p>{example}</p>
      <button type="button" onClick={showDemo}>Open the live demonstration →</button>
    </div>
  </div>;
}

export function HomeworkSlide({ homework, previousHref, nextHref, openActivity }: {
  homework: OnlineLesson["homework"];
  previousHref?: string;
  nextHref?: string;
  openActivity: () => void;
}) {
  return <div className="cf-homework">
    <section className="cf-homework-steps" aria-label="Project instructions">
      <p className="cf-homework-time">About {homework.minutes} minutes</p>
      <ol>{homework.steps.map(step => <li key={step}>{step}</li>)}</ol>
    </section>
    <section className="cf-homework-handoff" aria-label="What to hand in">
      <h2>What to hand in</h2>
      <p>{homework.deliverable}</p>
      <p>Share it where your teacher asks your class to send work.</p>
      <details><summary>Check your project</summary><p>{homework.check}</p></details>
      <button type="button" onClick={openActivity}>Open the activity →</button>
    </section>
    <nav className="cf-actions" aria-label="Course lessons">
      {previousHref && <Link className="cf-link" href={previousHref}>← Previous lesson</Link>}
      <Link className="cf-link" href={nextHref ?? "/curriculum"}>{nextHref ? "Next lesson →" : "Back to curriculum →"}</Link>
    </nav>
  </div>;
}

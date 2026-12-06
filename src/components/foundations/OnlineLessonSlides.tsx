"use client";

import { useState } from "react";
import Link from "next/link";
import type { OnlineLesson } from "@/data/unitOneOnline";
import { Photo } from "./Photo";
import { unitOneTopicVisuals } from "@/data/unitOneTopicVisuals";
import { topicExperiment } from "./TopicExperiments";

type TheoryProps = {
  title: string;
  idea: string;
  example: string;
  picture?: string;
  steps?: string[];
  lessonNumber: number;
  topicIndex: number;
  showDemo: (id: string) => void;
};

export function OnlineTheory({ title, idea, example, picture, steps, lessonNumber, topicIndex, showDemo }: TheoryProps) {
  const [selected, setSelected] = useState<number>();
  const visual = unitOneTopicVisuals[lessonNumber]?.[topicIndex];
  const image = visual?.photo ?? (picture ? { name: picture, label: title, look: "" } : undefined);
  const target = visual?.activity ?? "teach-example";
  const liveModel = topicExperiment(lessonNumber, topicIndex);
  const label = target === "activity" ? "Try the controls" : target === "device-guide" ? "Compare real devices"
    : target === "study" ? "Read the worked example" : "Try the live example";

  return <div className="cf-online-theory">
    <div className="cf-theory-summary">
      <p className="cf-online-idea">{idea}</p>
      <button type="button" onClick={() => showDemo(target)}>{label} →</button>
    </div>
    <div className="cf-theory-visual" data-has-photo={Boolean(image)}>
      {image && <div className="cf-theory-photo">
        <Photo name={image.name} label={image.label} expandable />
        {image.look && <p className="cf-image-focus"><strong>Look for</strong> {image.look}</p>}
      </div>}
      <div className="cf-theory-model">
        {!liveModel && steps && steps.length > 0 && <ol className="cf-concept-board" data-arrangement={visual?.arrangement ?? "sequence"} aria-label={title}>
          {steps.map((line, index) => <li key={line}>
            <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {line.split(" → ").map((part, position) => <span key={position}>{position > 0 && <span className="cf-idea-arrow"> → </span>}{part}</span>)}
            </button>
          </li>)}
        </ol>}
        <p className="cf-online-example">{example}</p>
        {liveModel}
      </div>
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

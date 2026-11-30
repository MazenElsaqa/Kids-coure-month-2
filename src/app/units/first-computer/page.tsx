import Image from "next/image";
import Link from "next/link";
import { firstLessons, firstUnitPath } from "@/data/firstUnit";

export const metadata = { title: "My Computer, My First Scratch Project" };

const visuals = ["scratch", "desktop", "files", "browser"];

export default function FirstComputerUnit() {
  return (
    <main className="fu-wrap fu-overview">
      <section className="fu-cover">
        <div>
          <p className="fu-kicker">Unit 1 · 4 lessons</p>
          <h1>My Computer,<br />My First <em>Scratch Project</em></h1>
          <p>Run a robot in Scratch, get comfortable with your computer, and learn to save and find your work.</p>
          <Link className="fu-button" href={`${firstUnitPath}/${firstLessons[0].slug}`}>Start lesson 01 <span aria-hidden="true">→</span></Link>
        </div>
        <div className="fu-cover-art" aria-hidden="true">
          <div className="fu-cover-screen">
            <div className="fu-window-title"><i /><i /><i /></div>
            <div className="fu-cover-scene">
              <span className="fu-star">✦</span>
              <Image src="/lesson-files/first-robot.png" alt="" width={158} height={145} priority />
              <span className="fu-cover-flag">⚑</span>
            </div>
          </div>
          <div className="fu-cover-code"><span>⚑ Green flag</span><span>→ Move</span><span>◇ Say hello</span></div>
        </div>
      </section>
      <section id="lessons" aria-labelledby="lesson-list">
        <h2 id="lesson-list">Your first four lessons</h2>
        <div className="fu-unit-list">
          {firstLessons.map((lesson, i) => (
            <Link className="fu-unit-card" data-scene={visuals[i]} href={`${firstUnitPath}/${lesson.slug}`} key={lesson.slug}>
              <span className="fu-card-number">{String(i + 1).padStart(2, "0")}</span>
              <span className="fu-card-name"><strong>{lesson.title}</strong><span>{lesson.summary}</span></span>
              <span className="fu-card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { firstLessons, firstUnitPath } from "@/data/firstUnit";
import { learningPath } from "@/data/learningPath";
import styles from "./LearningPath.module.css";

export function LearningPath({ home = false }: { home?: boolean }) {
  const intro = learningPath[0];
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><span aria-hidden="true">A</span> Algorithm Adventure</Link>
        <Link href={home ? "/curriculum" : "/"}>{home ? "Curriculum" : "Home"}</Link>
      </header>
      <main className={styles.main}>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>{home ? "Algorithm Adventure" : "Curriculum"}</p>
            <h1>{home ? "Make your first program." : "Your learning path."}</h1>
            <p className={styles.lead}>Start with a robot in Scratch. Build games, learn how computers work, then write your own programs in Python.</p>
            <Link href={firstUnitPath} className={styles.action}>Start Unit 1 <span aria-hidden="true">→</span></Link>
            {home && <Link href="/curriculum" className={styles.secondary}>See the full curriculum</Link>}
          </div>
          <div className={styles.art} aria-hidden="true">
            <div className={styles.monitor}>
              <div className={styles.chrome}><span /><span /><span /></div>
              <div className={styles.stage}>
                <span className={styles.star}>✦</span>
                <Image src="/lesson-files/first-robot.png" alt="" width={175} height={161} priority />
                <span className={styles.stageFlag}>⚑</span>
              </div>
            </div>
            <div className={styles.blocks}><span>⚑ Green flag</span><span>→ Move 40 steps</span><span>“Hello!”</span></div>
          </div>
        </section>

        <section className={styles.unit} aria-labelledby="unit-one">
          <div className={styles.unitHeading}>
            <div><p className={styles.eyebrow}>Unit 01 · Start here</p><h2 id="unit-one">{intro.name}</h2></div>
            <Link href={firstUnitPath} className={styles.secondary}>Unit overview →</Link>
          </div>
          <div className={styles.cards}>
            {firstLessons.map((lesson, index) => (
              <Link href={`${firstUnitPath}/${lesson.slug}`} key={lesson.slug} className={styles.card} data-scene={lesson.scene}>
                <span className={styles.number}>0{index + 1}</span>
                <div><h3>{lesson.title}</h3><p>{lesson.summary}</p></div>
                <span className={styles.arrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        {!home && (
          <section aria-labelledby="roadmap" className={styles.roadmap}>
            <p className={styles.eyebrow}>After Unit 1</p>
            <h2 id="roadmap">Keep building</h2>
            <p>The units below are planned. Open any unit to see the lessons in order.</p>
            <div className={styles.phases}>
              {[
                { label: "Scratch & computer science", units: learningPath.slice(1, 8), start: 2, lesson: 5 },
                { label: "Python", units: learningPath.slice(8), start: 9, lesson: 35 },
              ].map(phase => (
                <section key={phase.label} className={styles.phase}>
                  <h3>{phase.label}</h3>
                  {phase.units.map((unit, index) => {
                    const start = phase.lesson + phase.units.slice(0, index).reduce((sum, item) => sum + item.lessons.length, 0);
                    return (
                      <details className={styles.planned} key={unit.name}>
                        <summary><span>Unit {String(phase.start + index).padStart(2, "0")}</span> {unit.name}</summary>
                        <ol start={start}>{unit.lessons.map(name => <li key={name}>{name}</li>)}</ol>
                      </details>
                    );
                  })}
                </section>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

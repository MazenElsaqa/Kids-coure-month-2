import Image from "next/image";
import Link from "next/link";
import { foundationLessons, foundationsPath } from "@/data/foundations";
import credits from "@/data/foundationCredits.json";
import { courseHref } from "@/data/course";
import { roadmapUnits } from "@/data/learningPath";
import styles from "./LearningPath.module.css";
import { ContinueLearning, OpenLinkedUnit } from "./CurriculumNavigation";

const phases = [
  { name: "Foundations", id: "foundations", description: "Computers, data and problem solving" },
  { name: "Scratch", id: "scratch", description: "Stories, games and block programming" },
  { name: "Python", id: "python", description: "Write, run and test your own programs" },
] as const;

const lessonLinks = roadmapUnits.flatMap(unit => unit.lessons.map((title, index) => ({
  href: courseHref(unit.firstLesson + index),
  title,
})));

export function LearningPath({ home = false }: { home?: boolean }) {
  const intro = roadmapUnits[0];
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}><span aria-hidden="true">A</span> Algorithm Adventure</Link>
        <Link href={home ? "/curriculum" : "/"}>{home ? "Curriculum" : "Home"}</Link>
      </header>
      <main className={styles.main}>
        {!home && <OpenLinkedUnit />}
        <nav className={styles.phaseShortcuts} aria-label="Learning stages">
          {phases.map(phase => <a href={`${home ? "/curriculum" : ""}#${phase.id}`} key={phase.id}>
            <strong>{phase.name}</strong><span>{phase.description}</span>
          </a>)}
        </nav>
        <section className={styles.hero}>
          <div>
            <p className={styles.eyebrow}>{home ? "Algorithm Adventure" : "Curriculum"}</p>
            <h1>{home ? "Meet your computer." : "Your learning path."}</h1>
            <p className={styles.lead}>Learn to use a computer, follow how information travels, plan an algorithm, then build programs in Scratch and Python.</p>
            <ContinueLearning lessons={lessonLinks} />
            <Link href={foundationsPath} className={styles.action}>Start Unit 1 <span aria-hidden="true">→</span></Link>
            {home && <Link href="/curriculum" className={styles.secondary}>See the full curriculum</Link>}
          </div>
          <figure className={styles.art}>
            <div className={styles.monitor} aria-hidden="true">
              <div className={styles.chrome}><span /><span /><span /></div>
              <div className={styles.stage}>
                <span className={styles.star}>✦</span>
                <Image src="/foundations/desktop.webp" alt="" width={420} height={260} priority />
                <span className={styles.stageFlag}>⚑</span>
              </div>
            </div>
            <div className={styles.blocks} aria-hidden="true"><span>Hardware</span><span>Input → Output</span><span>Files & folders</span></div>
            <figcaption className={styles.artCredit}>
              <a href={credits.desktop.source}>{credits.desktop.artist}</a>
              {" · "}
              <a href={credits.desktop.licenseUrl}>{credits.desktop.license}</a>
            </figcaption>
          </figure>
        </section>

        <section className={styles.unit} id="unit-1" aria-labelledby="unit-one">
          <div className={styles.unitHeading}>
            <div><p className={styles.eyebrow}>Unit 01 · Start here</p><h2 id="unit-one">{intro.name}</h2></div>
            <Link href={foundationsPath} className={styles.secondary}>Unit overview →</Link>
          </div>
          <div className={styles.cards}>
            {foundationLessons.map((lesson, index) => (
              <Link href={`${foundationsPath}/${lesson.slug}`} key={lesson.slug} className={styles.card} data-scene={lesson.lab}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <div><h3>{lesson.title}</h3><p>{lesson.summary}</p></div>
                <span className={styles.arrow} aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>

        {!home && (
          <section aria-labelledby="roadmap" className={styles.roadmap}>
            <p className={styles.eyebrow}>Units 02–14</p>
            <h2 id="roadmap">Digital skills, Scratch & Python</h2>
            <p>Open a unit to choose a lesson. Scratch begins in lesson 27, and Python in lesson 51.</p>
            <div className={styles.phases}>
              {phases.map(phase => (
                <section key={phase.id} id={phase.id} className={styles.phase}>
                  <h3>{phase.name}</h3>
                  {roadmapUnits.filter(unit => unit.phase === phase.name && unit.number !== 1).map(unit => (
                    <details className={styles.planned} id={`unit-${unit.number}`} key={unit.name}>
                      <summary><span>Unit {String(unit.number).padStart(2, "0")}</span> {unit.name}</summary>
                      <ol start={unit.firstLesson}>{unit.lessons.map((name, i) => <li key={name}><Link href={courseHref(unit.firstLesson + i)}>{name}</Link></li>)}</ol>
                    </details>
                  ))}
                </section>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

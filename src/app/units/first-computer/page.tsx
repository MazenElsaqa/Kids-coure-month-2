import Link from "next/link";
import Image from "next/image";
import { foundationLessons, foundationsPath, foundationsTitle } from "@/data/foundations";

export const metadata = { title: foundationsTitle };

export default function FirstComputerUnit() {
  return (
    <main className="cf-wrap cf-overview cf-wide-overview">
      <section className="cf-overview-hero">
        <div>
          <p className="cf-kicker">Unit 1 · {foundationLessons.length} one-hour lessons</p>
          <h1>{foundationsTitle}</h1>
          <p className="cf-lead">Get comfortable with a real computer. Identify its parts, follow a click, and learn to save and find your own work.</p>
          <Link className="cf-link cf-callout" href={`${foundationsPath}/${foundationLessons[0].slug}`}>Start lesson 01 →</Link>
        </div>
        <Image className="cf-unit-cover" src="/course/unit-one/overview.webp" width={1080} height={650}
          alt="A museum mission to create a label, save it and check that it opens" sizes="(max-width: 48rem) 92vw, 48vw" priority />
      </section>
      <div className="cf-unit-project">
        <h2>Museum Mission</h2>
        <p>Make a digital exhibit label and show a partner exactly where to find and reopen it. The final lab brings together the skills from this unit.</p>
        <Link className="cf-link" href={`${foundationsPath}/computer-skills-lab#activity`}>See the unit project →</Link>
      </div>
      <h2>Lessons</h2>
      <ol className="cf-lesson-list">
        {foundationLessons.map((lesson, index) => (
          <li key={lesson.slug}><Link href={`${foundationsPath}/${lesson.slug}`}>
            <span>{String(index + 1).padStart(2, "0")}</span><div><strong>{lesson.title}</strong><p>{lesson.summary}</p></div><span aria-hidden="true">→</span>
          </Link></li>
        ))}
      </ol>
    </main>
  );
}

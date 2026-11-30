import Link from "next/link";
import { Photo } from "@/components/foundations/Photo";
import { foundationLessons, foundationsPath, foundationsTitle } from "@/data/foundations";

export const metadata = { title: foundationsTitle };

export default function FirstComputerUnit() {
  return (
    <main className="cf-wrap cf-overview">
      <section className="cf-overview-hero">
        <div>
          <p className="cf-kicker">Unit 1 · {foundationLessons.length} one-hour lessons</p>
          <h1>{foundationsTitle}</h1>
          <p className="cf-lead">Get comfortable with a real computer. Identify its parts, follow a click, and learn to save and find your own work.</p>
          <Link className="cf-link cf-callout" href={`${foundationsPath}/${foundationLessons[0].slug}`}>Start lesson 01 →</Link>
        </div>
        <Photo name="desktop" label="A desktop computer with monitor and keyboard" priority />
      </section>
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

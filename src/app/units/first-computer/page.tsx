import Link from "next/link";
import Image from "next/image";
import { foundationLessons, foundationsPath, foundationsTitle } from "@/data/foundations";

export const metadata = { title: foundationsTitle };

const rooms = [
  { id: "parts-and-signals", title: "Parts and signals", first: 1, last: 4, description: "Meet the hardware and follow what happens after a key press." },
  { id: "desktop-and-files", title: "Desktop and files", first: 5, last: 9, description: "Work with windows, find files and see what happens when you save." },
  { id: "museum-mission", title: "Museum Mission", first: 10, last: 10, description: "Create an exhibit label, save it and reopen it in the right folder." },
] as const;

function roomRange(first: number, last: number) {
  return first === last ? `Lesson ${first}` : `Lessons ${first}–${last}`;
}

export default function FirstComputerUnit() {
  return (
    <main className="cf-museum-home">
      <section className="cf-museum-hero" aria-labelledby="museum-title">
        <div className="cf-museum-intro">
          <p className="cf-museum-unit">Unit 1 <span aria-hidden="true">/</span> {foundationLessons.length} one-hour lessons</p>
          <h1 id="museum-title">{foundationsTitle}</h1>
          <p>Take a computer apart in your head, follow a click through the machine, then make an exhibit label of your own.</p>
          <div className="cf-museum-actions">
            <Link className="cf-museum-start" href={`${foundationsPath}/${foundationLessons[0].slug}`}>Start lesson 1</Link>
            <a href="#lesson-map">View lessons</a>
          </div>
        </div>
        <figure className="cf-museum-cover">
          <Image src="/course/unit-one/museum-workbench.webp" width={1440} height={960}
            alt="Illustrated museum workbench with a mint monitor, separate computer tower, keyboard and mouse"
            sizes="(max-width: 54rem) 94vw, 55vw" priority />
        </figure>
      </section>

      <nav className="cf-museum-directory" aria-label="Unit 1 topics">
        {rooms.map(room => <a href={`#${room.id}`} key={room.id}>
          <span>{roomRange(room.first, room.last)}</span>
          <strong>{room.title}</strong>
          <span aria-hidden="true">↓</span>
        </a>)}
      </nav>

      <div id="lesson-map" className="cf-museum-map">
        <h2>Explore the unit</h2>
        {rooms.map(room => (
          <section id={room.id} className="cf-museum-room" key={room.id}>
            <div>
              <h3>{room.title}</h3>
              <p>{room.description}</p>
            </div>
            <ol start={room.first} aria-label={room.title}>
              {foundationLessons.slice(room.first - 1, room.last).map((lesson, index) =>
                <li key={lesson.slug}>
                  <Link href={`${foundationsPath}/${lesson.slug}`}>
                    <span className="cf-museum-number" aria-hidden="true">{String(room.first + index).padStart(2, "0")}</span>
                    <span><strong>{lesson.title}</strong><span>{lesson.summary}</span></span>
                  </Link>
                </li>
              )}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}

import Link from "next/link";
import "../units/first-computer/foundations.css";
import "../units/first-computer/wide-stage.css";
import "../units/first-computer/online-stage.css";
import "./digital-stage.css";
import "./network-stage.css";
import "../blueprint-course.css";

export default function CourseLayout({ children }: { children: React.ReactNode }) {
  return <div className="cf-shell cf-blueprint">
    <header className="cf-site-header"><div className="cf-wrap">
      <Link className="cf-brand" href="/"><span aria-hidden="true">A</span> Algorithm Adventure</Link>
      <Link href="/curriculum">Curriculum</Link>
    </div></header>
    {children}
  </div>;
}

import Link from "next/link";
import "./foundations.css";
import "./wide-stage.css";
import "./museum.css";
import "./online-stage.css";
import "../../blueprint-course.css";

export default function FirstUnitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="cf-shell cf-museum-shell cf-blueprint">
      <header className="cf-site-header">
        <div className="cf-wrap">
          <Link className="cf-brand" href="/"><span aria-hidden="true">▦</span> Algorithm Adventure</Link>
          <Link href="/curriculum">All units</Link>
        </div>
      </header>
      {children}
    </div>
  );
}

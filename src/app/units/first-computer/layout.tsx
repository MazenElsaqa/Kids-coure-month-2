import Link from "next/link";
import "./unit.css";

export default function FirstUnitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fu-shell">
      <header className="fu-header">
        <div className="fu-wrap fu-header-inner">
          <Link className="fu-brand" href="/"><span aria-hidden="true">A</span> Algorithm Adventure</Link>
          <Link className="fu-top-link" href="/curriculum">Curriculum</Link>
        </div>
      </header>
      {children}
    </div>
  );
}

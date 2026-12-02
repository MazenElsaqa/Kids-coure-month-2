import type { CSSProperties } from "react";

export function LearningTrack({ stages, active, token }: {
  stages: readonly string[];
  active: number;
  token: string;
}) {
  const position = Math.max(active, 0) / Math.max(stages.length - 1, 1) * 100;
  return <div className="cf-track" data-running={active >= 0} style={{
    "--track-position": `${position}%`,
    "--track-count": stages.length,
  } as CSSProperties}>
    <div className="cf-track-rail" aria-hidden="true"><span>{token}</span></div>
    <ol>
      {stages.map((stage, index) => <li key={stage} data-reached={index < active} aria-current={index === active ? "step" : undefined}>{stage}</li>)}
    </ol>
  </div>;
}

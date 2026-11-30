"use client";

import { useState } from "react";
import type { SlideData } from "@/data/types";

export function AlgorithmVideo({ video, prompt }: {
  video: NonNullable<SlideData["localVideo"]>;
  prompt?: string;
}) {
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <section className="lesson-lab lesson-lab-single" aria-label="Watch an example">
      {prompt && <p className="text-lg font-semibold">{prompt}</p>}
      {!started && (
        <div className="mx-auto grid aspect-video w-full max-w-2xl place-items-center rounded-xl bg-slate-950">
          <button className="lesson-button lesson-button-primary" onClick={() => setStarted(true)}>
            <span aria-hidden="true">▶</span> Play example
          </button>
        </div>
      )}
      {started && !failed && (
        <video className="mx-auto aspect-video w-full max-w-2xl rounded-xl bg-slate-950" controls playsInline autoPlay preload="metadata"
          aria-label="Short silent animation of the lesson example" onError={() => setFailed(true)}>
          <source src={video.src} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
      {failed && <p role="status">The video could not load. You can read the example below.</p>}
      <details open={failed || undefined} className="text-left">
        <summary className="lesson-button w-fit">Read the example</summary>
        <p className="mt-3 leading-relaxed">{video.fallback}</p>
      </details>
    </section>
  );
}

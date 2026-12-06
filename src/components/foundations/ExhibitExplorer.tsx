"use client";

import { useId, useState } from "react";
import type { RealWorldScene } from "@/data/unitOne";
import type { Observation } from "@/data/unitOneInvestigations";
import { Photo } from "./Photo";

export function ExhibitExplorer({ exhibit, observations, lessonNumber }: { exhibit: RealWorldScene; observations: Observation[]; lessonNumber: number }) {
  const panelId = useId();
  const [selected, setSelected] = useState(0);
  const [zoom, setZoom] = useState(false);
  const observation = observations[selected];
  const image = observation.image ?? { name: exhibit.image, alt: exhibit.alt, question: exhibit.prompt, answer: exhibit.answer, focus: exhibit.focus };

  return <div className="cf-real-world cf-exhibit">
    <div className="cf-exhibit-image">
      <Photo name={image.name} label={image.alt} focus={zoom ? image.focus : undefined} expandable />
      <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>{zoom ? "Show whole photo" : "Zoom in on the detail"}</button>
      {lessonNumber === 2 && <div className="cf-mini-screen"><strong>Text editor</strong><br />Moon<span className="cf-demo-caret" /> Museum <span className="cf-mini-pointer" aria-label="Mouse pointer">↖</span></div>}
      {lessonNumber === 7 && <div className="cf-state-pair"><p>Computer<br /><strong>Guide.txt</strong></p><p>USB drive after Copy<br /><strong>Guide.txt</strong></p></div>}
      {lessonNumber === 9 && <div className="cf-mini-screen"><strong>Downloads panel example</strong><br />MoonObserverCard.webp · Open file</div>}
      {lessonNumber === 10 && <div className="cf-label-preview"><span>Example title and detail</span><strong>Moon Gallery</strong><p>The Moon reflects sunlight.</p></div>}
    </div>
    <div className="cf-photo-challenge cf-exhibit-controls">
      <h2>Look closely</h2>
      <p>{image.question}</p>
      <details key={image.name}>
        <summary>Reveal the explanation</summary>
        <p>{image.answer}</p>
      </details>
      <div className="cf-exhibit-options" role="group" aria-label="Exhibit details">
        {observations.map((item, index) => (
          <button key={item.label} type="button" aria-controls={panelId} aria-pressed={selected === index} onClick={() => { setSelected(index); setZoom(false); }}>
            {item.label}{item.image && <span className="cf-photo-option-note">Compare photo</span>}
          </button>
        ))}
      </div>
      <p className="cf-exhibit-detail" id={panelId} aria-live="polite">{observation.detail}</p>
    </div>
  </div>;
}

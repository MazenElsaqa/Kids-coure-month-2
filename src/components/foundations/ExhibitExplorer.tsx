"use client";

import { useId, useState } from "react";
import type { RealWorldScene } from "@/data/unitOne";
import type { Observation } from "@/data/unitOneInvestigations";
import { Photo } from "./Photo";

export function ExhibitExplorer({ exhibit, observations }: { exhibit: RealWorldScene; observations: Observation[] }) {
  const panelId = useId();
  const [selected, setSelected] = useState(0);
  const observation = observations[selected];
  const image = observation.image ?? { name: exhibit.image, alt: exhibit.alt };

  return <div className="cf-real-world cf-exhibit">
    <Photo name={image.name} label={image.alt} expandable />
    <div className="cf-photo-challenge cf-exhibit-controls">
      <h2>Look closely</h2>
      <p>{exhibit.prompt}</p>
      <details>
        <summary>Reveal the explanation</summary>
        <p>{exhibit.answer}</p>
      </details>
      <div className="cf-exhibit-options" role="group" aria-label="Exhibit details">
        {observations.map((item, index) => (
          <button key={item.label} type="button" aria-controls={panelId} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {item.label}{item.image && <span className="cf-photo-option-note">Compare photo</span>}
          </button>
        ))}
      </div>
      <p className="cf-exhibit-detail" id={panelId} aria-live="polite">{observation.detail}</p>
    </div>
  </div>;
}

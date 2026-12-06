"use client";

import { useState } from "react";
import type { FoundationLesson } from "@/data/foundations";
import type { ImageClue, UnitTwoPresentation } from "@/data/unitTwo";
import { Photo } from "./Photo";
import { SignalLab, NumberLab } from "./DigitalSignals";
import { EncodingLab } from "./DigitalEncoding";
import { PixelLab, RgbMixer } from "./DigitalPixels";
import { MachineLab } from "./DigitalMachine";

export function DigitalLab({ number, demonstration = false }: { number: number; demonstration?: boolean }) {
  switch (number) {
    case 11: return <SignalLab demonstration={demonstration} />;
    case 12: return <NumberLab demonstration={demonstration} />;
    case 13: return <EncodingLab demonstration={demonstration} />;
    case 14: return <PixelLab demonstration={demonstration} />;
    case 15: return <MachineLab demonstration={demonstration} />;
    default: return null;
  }
}

export function DigitalTheory({ topic, model, rgb = false, onExample }: {
  topic: FoundationLesson["topics"][number];
  model: UnitTwoPresentation["theory"][number];
  rgb?: boolean;
  onExample: () => void;
}) {
  const [active, setActive] = useState<number>();
  return <div className="du-theory">
    <div className="du-theory-header">
      <p className="cf-lead">{topic.slide}</p>
      <button type="button" onClick={onExample}>Try the live model →</button>
    </div>
    <ol className="du-model" data-layout={model.layout} aria-label={topic.title}>{model.cells.map(([label, value], index) =>
      <li key={label}><button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
        <span>{label}</span><strong dir="auto">{value}</strong>
      </button></li>)}</ol>
    <p className="du-example">{topic.example}</p>
    {rgb && <RgbMixer />}
    <details className="du-detail"><summary>Read the explanation</summary><p>{topic.notes}</p></details>
  </div>;
}

export function DigitalPhotos({ photos }: { photos: UnitTwoPresentation["photos"] }) {
  const [selected, setSelected] = useState(0);
  const [marked, setMarked] = useState(false);
  const [zoom, setZoom] = useState(false);
  const photo = photos[selected];
  const marker = marked ? { point: photo.point, ratio: photo.ratio } : { ratio: photo.ratio };
  return <div className="du-pair du-exhibit">
    <Photo name={photo.asset} label={photo.alt} expandable marker={marker}
      focus={zoom ? photo.point.map(value => `${value}%`).join(" ") : undefined} />
    <section className="du-photo-questions" aria-label="Photo investigation">
      <div className="cf-actions" role="group" aria-label="Choose a photo">
        {photos.map((item, i) => <button key={item.asset} type="button" aria-pressed={selected === i}
          onClick={() => { setSelected(i); setMarked(false); setZoom(false); }}>{i === 0 ? "First photo" : "Compare photo"}</button>)}
      </div>
      <p className="cf-lead" aria-live="polite">{photo.prompt}</p>
      <div className="cf-actions">
        <button type="button" aria-pressed={marked} onClick={() => setMarked(!marked)}>{marked ? "Hide marker" : "Mark the detail"}</button>
        <button type="button" aria-pressed={zoom} onClick={() => { setZoom(!zoom); if (!zoom) setMarked(true); }}>
          {zoom ? "Show whole photo" : "Zoom into the detail"}
        </button>
      </div>
      {marked && <p role="status" className="du-caption">Highlighted: {photo.detail}.</p>}
      <details className="du-detail" key={photo.asset}>
        <summary>Reveal what the part does</summary>
        <p>{photo.answer}</p>
      </details>
    </section>
  </div>;
}

export function DigitalCover({ photo }: { photo: ImageClue }) {
  return <div className="du-cover"><Photo name={photo.asset} label={photo.alt} marker={{ ratio: photo.ratio }} priority /></div>;
}

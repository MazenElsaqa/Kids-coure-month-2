"use client";

import { useEffect, useRef, useState } from "react";
import { useLabState } from "./learningState";

const palette = [
  { name: "Ink", colour: "#0e1e39", code: "00" },
  { name: "Mint", colour: "#78e2c2", code: "01" },
  { name: "Gold", colour: "#ffca70", code: "10" },
  { name: "Violet", colour: "#9f98ef", code: "11" },
];
const blank = Array<number>(64).fill(0);
const sample = blank.map((_, i) => (Math.floor(i / 8) + i % 8) % 2 ? 2 : 1);
type Exports = { key: string; png: Blob | null; jpeg: Blob | null };

export function PhotoSample() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(3);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const photo = new window.Image();
    const context = canvas.current?.getContext("2d");
    photo.onload = () => {
      const size = Math.floor(Math.min(photo.width, photo.height) * .33);
      context?.drawImage(photo, Math.floor(photo.width * .32), Math.floor(photo.height * .28), size, size, 0, 0, 48, 48);
    };
    photo.onerror = () => setFailed(true);
    photo.src = "/foundations/digital-cat.webp";
    return () => { photo.onload = null; photo.onerror = null; };
  }, []);

  return <section className="du-sample" aria-label="Photograph pixel sampler">
    <p className="du-caption">This 48 × 48 sample comes from the cat photo.</p>
    <div className="cf-actions" aria-label="Photo zoom">
      {[1, 3, 6].map(level => <button key={level} type="button" aria-pressed={zoom === level} onClick={() => setZoom(level)}>{level}×</button>)}
    </div>
    <div className="du-pixel-photo">
      <canvas ref={canvas} width={48} height={48} style={{ width: 48 * zoom }}
        aria-label={`Cat photo sample, 48 by 48 pixels, zoomed to ${zoom} times`} />
    </div>
    <p role="status" className="du-caption">{failed ? "The photo could not be loaded." : `At ${zoom}× the sample still has 48 rows and 48 columns.`}</p>
  </section>;
}

export function RgbMixer() {
  const [channels, setChannels] = useState([238, 173, 81]);
  return <section className="du-rgb" aria-label="Mix red, green and blue light">
    <div>
      {["Red", "Green", "Blue"].map((name, index) => <label className="cf-field" key={name}>
        {name} {channels[index]}
        <input type="range" min={0} max={255} value={channels[index]} onChange={event => {
          const next = Number(event.target.value);
          setChannels(values => values.map((channel, at) => index === at ? next : channel));
        }} />
      </label>)}
    </div>
    <div className="du-rgb-sample">
      <span aria-hidden="true" style={{ background: `rgb(${channels.join(", ")})` }} />
      <output aria-label="Red, green and blue amounts">RGB ({channels.join(", ")})</output>
    </div>
  </section>;
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function PixelLab({ demonstration }: { demonstration: boolean }) {
  const [colour, setColour] = useLabState("pixels-colour", 1);
  const [cells, setCells] = useLabState("pixels-cells", demonstration ? sample : blank);
  const [position, setPosition] = useLabState<number | null>("pixel-position", null);
  const [encoded, setEncoded] = useState<Exports | null>(null);
  const key = cells.join("");

  useEffect(() => {
    let cancelled = false;
    const canvas = document.createElement("canvas");
    canvas.width = 8;
    canvas.height = 8;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;
    [...key].forEach((code, index) => {
      context.fillStyle = palette[Number(code)].colour;
      context.fillRect(index % 8, Math.floor(index / 8), 1, 1);
    });
    const make = (type: string) => new Promise<Blob | null>(resolve => {
      canvas.toBlob(blob => resolve(blob?.type === type ? blob : null), type, .7);
    });
    void Promise.all([make("image/png"), make("image/jpeg")]).then(([png, jpeg]) => {
      if (!cancelled) setEncoded({ key, png, jpeg });
    });
    return () => { cancelled = true; };
  }, [key]);

  function paint(index: number) {
    setCells(previous => previous.map((pixel, at) => at === index ? colour : pixel));
    setPosition(index);
  }
  const current = encoded?.key === key ? encoded : null;

  return <div className="cf-lab du-lab">
    <div className="du-pair du-pixel-board">
      <PhotoSample />
      <section className="du-painter" aria-label="Bitmap painter">
        <div className="cf-actions" role="group" aria-label="Two-bit palette">{palette.map(({ name, colour: swatch, code }, index) =>
          <button key={code} type="button" aria-pressed={colour === index} onClick={() => setColour(index)}>
            <span className="du-swatch" style={{ background: swatch }} />{code} {name}
          </button>)}</div>
        <div className="du-paint-grid" aria-label="8 by 8 pixel grid">{cells.map((pixel, index) =>
          <button key={index} type="button" style={{ background: palette[pixel].colour }}
            data-selected={position === index} onClick={() => paint(index)}
            aria-label={`Row ${Math.floor(index / 8) + 1}, column ${index % 8 + 1}: ${palette[pixel].name}`} />)}</div>
        <p role="status" className="du-caption">{position === null ? "Pick a colour, then paint a square."
          : `Row ${Math.floor(position / 8) + 1}, column ${position % 8 + 1} uses ${palette[cells[position]].code} · ${palette[cells[position]].name}.`}</p>
        <div className="cf-actions">
          <button type="button" onClick={() => { setCells(sample); setPosition(null); }}>Load pattern</button>
          <button type="button" onClick={() => { setCells(blank); setPosition(null); }}>Clear drawing</button>
        </div>
      </section>
    </div>
    <div className="du-export">
      <p><strong>Raw classroom palette</strong><br/>64 × 2 bits = 128 bits = 16 bytes of indexes.</p>
      <p><strong>Actual files · both 8 × 8</strong><br/>
        {current ? `PNG ${current.png ? `${current.png.size} bytes` : "unavailable"} · JPEG ${current.jpeg ? `${current.jpeg.size} bytes` : "unavailable"}.` : "Measuring the exported image files…"}
      </p>
      <div className="cf-actions">
        <button type="button" disabled={!current?.png} onClick={() => { if (current?.png) saveBlob(current.png, "PixelPostcard.png"); }}>Download PNG</button>
        <button type="button" disabled={!current?.jpeg} onClick={() => { if (current?.jpeg) saveBlob(current.jpeg, "PixelPostcard.jpg"); }}>Download JPEG</button>
      </div>
    </div>
  </div>;
}

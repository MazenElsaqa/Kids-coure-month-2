"use client";

import { useState } from "react";
import type { FoundationLesson } from "@/data/foundations";

type Course = NonNullable<FoundationLesson["course"]>;

function Bits({ binary }: { binary: boolean }) {
  const weights = [8, 4, 2, 1];
  const [value, setValue] = useState(0);
  const pattern = value.toString(2).padStart(4, "0");
  const active = weights.filter(weight => (value & weight) !== 0);
  return <div className="cf-lab">
    <h3>{binary ? "Build a number with four switches" : "Send a lamp pattern"}</h3>
    <div className="cf-bit-grid">
      {weights.map((weight, i) => <div key={weight}>
        {binary && <span>{weight}</span>}
        <button type="button" aria-label={binary ? `Weight ${weight}` : `Lamp ${i + 1}`} aria-pressed={(value & weight) !== 0}
          onClick={() => setValue(value ^ weight)}>{pattern[i]}</button>
      </div>)}
    </div>
    <p className="cf-result" role="status">{binary ? `${pattern} → ${active.join(" + ") || "0"} = ${value}` : `${pattern} · ${active.length} lamps are on.`}</p>
  </div>;
}

function Ascii() {
  const [value, setValue] = useState(65);
  const [show, setShow] = useState(false);
  const character = String.fromCharCode(value);
  return <div className="cf-lab">
    <h3>Read three representations</h3>
    <label className="cf-field">ASCII character
      <select value={value} onChange={e => setValue(Number(e.target.value))}>
        {Array.from({ length: 95 }, (_, i) => i + 32).map(code => <option key={code} value={code}>{code === 32 ? "SPACE" : String.fromCharCode(code)}</option>)}
      </select>
    </label>
    <ol className="cf-flow">
      <li><strong>Binary</strong>{value.toString(2).padStart(8, "0")}</li>
      <li><strong>Decimal</strong>{value}</li>
      <li><strong>Character</strong>{value === 32 ? "SPACE" : character}</li>
    </ol>
    <button type="button" onClick={() => setShow(!show)}>{show ? "Hide reference table" : "Show ASCII reference table"}</button>
    {show && <div className="cf-ascii-table"><table>
      <caption>Printable ASCII characters</caption>
      <thead><tr><th>Binary</th><th>Decimal</th><th>Character</th></tr></thead>
      <tbody>{Array.from({ length: 95 }, (_, i) => i + 32).map(code => <tr key={code} data-current={code === value}>
        <td>{code.toString(2).padStart(8, "0")}</td><td>{code}</td><td>{code === 32 ? "SPACE" : String.fromCharCode(code)}</td>
      </tr>)}</tbody>
    </table></div>}
  </div>;
}

const pixelColours = ["Blank", "Mint", "Gold", "Violet"];
function Pixels() {
  const [colour, setColour] = useState(1);
  const [cells, setCells] = useState<number[]>(Array(64).fill(0));
  return <div className="cf-lab">
    <h3>Paint an 8 × 8 bitmap</h3>
    <div className="cf-actions">{pixelColours.map((name, i) => <button key={name} type="button" data-pixel={i} aria-pressed={colour === i} onClick={() => setColour(i)}>{name}</button>)}</div>
    <div className="cf-pixels" aria-label="8 by 8 pixel grid">
      {cells.map((pixel, i) => <button type="button" key={i} data-pixel={pixel}
        aria-label={`Row ${Math.floor(i / 8) + 1}, column ${i % 8 + 1}: ${pixelColours[pixel]}`}
        onClick={() => setCells(previous => previous.map((p, n) => n === i ? colour : p))} />)}
    </div>
    <p className="cf-result" role="status">64 positions · {cells.filter(Boolean).length} painted.</p>
  </div>;
}

function Packets() {
  const [arrived, setArrived] = useState<number[]>([]);
  return <div className="cf-lab">
    <h3>Deliver HELLO in two packets</h3>
    <div className="cf-actions">{[1, 2].map(n => <button key={n} type="button" disabled={arrived.includes(n)} onClick={() => setArrived(previous => [...previous, n])}>
      Deliver packet {n} · {n === 1 ? "HEL" : "LO"}
    </button>)}<button type="button" onClick={() => setArrived([])}>Reset delivery</button></div>
    <ol className="cf-flow">
      <li><strong>Sender</strong>HEL | LO</li>
      <li><strong>Arrival order</strong>{arrived.length ? arrived.join(" → ") : "Waiting"}</li>
      <li><strong>Reassembled</strong>{arrived.length === 2 ? "HELLO" : "Waiting for both parts"}</li>
    </ol>
    <p className="cf-result" role="status">{arrived.length === 2 ? "Both packets are present. Read packet 1 before packet 2." : "Try sending packet 2 first."}</p>
  </div>;
}

function Flowchart() {
  const [key, setKey] = useState(false);
  const [result, setResult] = useState<string>();
  return <div className="cf-lab">
    <h3>Follow both branches</h3>
    <label><input type="checkbox" checked={key} onChange={e => { setKey(e.target.checked); setResult(undefined); }} /> Player has a key</label>
    <ol className="cf-flow">
      <li><strong>Start</strong>Player tries the door.</li>
      <li><strong>Decision</strong>Has key?</li>
      <li><strong>Yes</strong>Open the door.</li>
      <li><strong>No</strong>Show Find a key.</li>
    </ol>
    <button type="button" onClick={() => setResult(key ? "Yes → Open the door." : "No → Find a key.")}>Run this case</button>
    <p className="cf-result" role="status">{result ?? "Predict which arrow will be followed."}</p>
  </div>;
}

function Sequence({ model }: { model: Course["model"] }) {
  const [order, setOrder] = useState<number[]>([]);
  const correct = order.every((value, i) => value === i);
  return <div className="cf-lab">
    <h3>Put the three steps in order</h3>
    <div className="cf-actions">
      {[2, 0, 1].map(i => <button key={i} type="button" disabled={order.includes(i)} onClick={() => setOrder(previous => [...previous, i])}>
        {model[i][1]}
      </button>)}
      <button type="button" disabled={!order.length} onClick={() => setOrder([])}>Clear order</button>
    </div>
    <ol className="cf-flow" aria-label="Your flowchart">
      {[0, 1, 2].map(i => <li key={i}><strong>Step {i + 1}</strong>{order[i] === undefined ? "Choose a step" : model[order[i]][1]}</li>)}
    </ol>
    <p className="cf-result" role="status">{order.length < model.length ? "Start with the initial file position."
      : correct ? "Correct. Start → Action → End." : "Trace the arrows. The file must exist before it can be copied."}</p>
  </div>;
}

function Trace({ model }: { model: Course["model"] }) {
  const [step, setStep] = useState(-1);
  return <div className="cf-lab">
    <h3>Predict and trace the worked example</h3>
    <ol className="cf-flow">{model.map(([label, observation], index) => <li key={label} data-active={step === index}>
      <strong>{label}</strong><span>{index <= step ? observation : "Not revealed yet"}</span>
    </li>)}</ol>
    <div className="cf-actions">
      <button type="button" disabled={step + 1 >= model.length} onClick={() => setStep(step + 1)}>{step < 0 ? "Reveal first step" : "Reveal next step"}</button>
      <button type="button" disabled={step < 0} onClick={() => setStep(-1)}>Start again</button>
    </div>
    <p className="cf-result" role="status">{step < 0 ? "Say what you expect before you reveal it." : model[step][1]}</p>
  </div>;
}

export function CourseLab({ course }: { course: Course }) {
  return <>
    <Trace model={course.model} />
    {course.widget === "bits" && <Bits binary={false} />}
    {course.widget === "binary" && <Bits binary />}
    {course.widget === "ascii" && <Ascii />}
    {course.widget === "pixels" && <Pixels />}
    {course.widget === "packets" && <Packets />}
    {course.widget === "flowchart" && <Flowchart />}
    {course.widget === "sequence" && <Sequence model={course.model} />}
  </>;
}

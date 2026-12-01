"use client";

import { useLabState } from "./learningState";
import type { FoundationLesson } from "@/data/foundations";

type Course = NonNullable<FoundationLesson["course"]>;

function Bits({ binary }: { binary: boolean }) {
  const weights = [8, 4, 2, 1];
  const [value, setValue] = useLabState("bits-value", 0);
  const [challenge, setChallenge] = useLabState<number | null>("binary-challenge", null);
  const [checked, setChecked] = useLabState("binary-check", false);
  const pattern = value.toString(2).padStart(4, "0");
  const active = weights.filter(weight => (value & weight) !== 0);
  return <div className="cf-lab">
    <h3>{binary ? "Build a number with four switches" : "Send a lamp pattern"}</h3>
    {binary && <div className="cf-actions">
      <button type="button" aria-pressed={challenge === null} onClick={() => { setChallenge(null); setChecked(false); }}>Explore switches</button>
      {[0, 9, 13, 15].map(target => <button type="button" key={target} aria-pressed={challenge === target}
        onClick={() => { setChallenge(target); setValue(0); setChecked(false); }}>Make {target}</button>)}
    </div>}
    {challenge !== null && <p>Choose weights that add up to {challenge}. Then check your prediction.</p>}
    <div className="cf-bit-grid">
      {weights.map((weight, i) => <div key={weight}>
        {binary && <span>{weight}</span>}
        <button type="button" aria-label={binary ? `Weight ${weight}` : `Lamp ${i + 1}`} aria-pressed={(value & weight) !== 0}
          onClick={() => { setValue(previous => previous ^ weight); setChecked(false); }}>{pattern[i]}</button>
      </div>)}
    </div>
    {challenge !== null && <button type="button" onClick={() => setChecked(true)}>Check pattern</button>}
    <p className="cf-result" role="status">{!binary ? `${pattern} · ${active.length} lamps are on.`
      : challenge !== null && !checked ? `Your pattern: ${pattern}`
      : `${pattern} → ${active.join(" + ") || "0"} = ${value}${challenge === null ? "" : value === challenge ? ". Target reached!" : ". Try a different set of weights."}`}</p>
  </div>;
}

function Ascii() {
  const [value, setValue] = useLabState("ascii-value", 65);
  const [show, setShow] = useLabState("ascii-table", false);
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
  const [colour, setColour] = useLabState("pixels-colour", 1);
  const [cells, setCells] = useLabState<number[]>("pixels-cells", Array(64).fill(0));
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
  const [arrived, setArrived] = useLabState<number[]>("packet-arrivals", []);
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
  const [key, setKey] = useLabState("flowchart-key", false);
  const [result, setResult] = useLabState<"yes" | "no" | "wrong" | null>("flowchart-run", null);
  const [repair, setRepair] = useLabState("flowchart-repair", false);
  const [fixed, setFixed] = useLabState("flowchart-fixed", false);
  const [prediction, setPrediction] = useLabState<string | null>("flowchart-prediction", null);
  const noOutput = repair && !fixed ? "Open the door" : "Find a key";
  const actual = result === "no" ? "Find a key" : "Open the door";

  return <div className="cf-lab">
    <h3>Follow both branches</h3>
    <label><input type="checkbox" checked={key} onChange={e => {
      setKey(e.target.checked); setResult(null); setPrediction(null);
    }} /> Player has a key</label>
    <div className="cf-branch-chart" aria-label="Flowchart: start, check for a key, then follow the Yes or No arrow">
      <p className="cf-node cf-node-start">Start · Try the door</p>
      <span aria-hidden="true">↓</span>
      <p className="cf-node cf-node-decision">Has key?</p>
      <ol>
        <li data-route-active={result === "yes"}><span>↙ Yes</span><strong className="cf-node">Open the door</strong></li>
        <li data-route-active={result === "no" || result === "wrong"}><span>No ↘</span><strong className="cf-node">{noOutput}</strong></li>
      </ol>
    </div>
    <div className="cf-actions" aria-label="Predict the result">{["Open the door", "Find a key"].map(choice =>
      <button type="button" key={choice} aria-pressed={choice === prediction} onClick={() => setPrediction(choice)}>{choice}</button>)}</div>
    <div className="cf-actions">
      <button type="button" onClick={() => setResult(key ? "yes" : repair && !fixed ? "wrong" : "no")}>Run this case</button>
      <button type="button" aria-pressed={repair} onClick={() => { setRepair(!repair); setFixed(false); setResult(null); }}>Debug a wrong arrow</button>
      {repair && <button type="button" disabled={fixed} onClick={() => { setFixed(true); setResult(null); }}>Point No to Find a key</button>}
    </div>
    <p className="cf-result" role="status">{result === null ? "Predict which arrow will be followed."
      : `${result === "yes" ? "Yes" : "No"} → ${actual}.${result === "wrong" ? " The rule is broken: a player without a key opened the door." : ""}${prediction ? prediction === actual ? " Your prediction matched this run." : " Compare your prediction with the highlighted path." : ""}`}</p>
  </div>;
}

function Sequence({ model }: { model: Course["model"] }) {
  const [order, setOrder] = useLabState<number[]>("sequence-order", []);
  const correct = order.every((value, i) => value === i);
  return <div className="cf-lab">
    <h3>Put the three steps in order</h3>
    <div className="cf-actions">
      {[2, 0, 1].map(i => <button key={i} type="button" disabled={order.includes(i)} onClick={() => setOrder(previous => [...previous, i])}>
        {model[i][1]}
      </button>)}
      <button type="button" disabled={!order.length} onClick={() => setOrder([])}>Clear order</button>
    </div>
    <ol className="cf-sequence-chart" aria-label="Your flowchart">
      {[0, 1, 2].map(i => <li key={i}><strong>{["Start", "Action", "End"][i]}</strong>{order[i] === undefined ? "Choose a step" : model[order[i]][1]}</li>)}
    </ol>
    <p className="cf-result" role="status">{order.length < model.length ? "Start with the initial file position."
      : correct ? "Correct. Start → Action → End." : "Trace the arrows. The file must exist before it can be copied."}</p>
  </div>;
}

function Trace({ model }: { model: Course["model"] }) {
  const [step, setStep] = useLabState("trace-step", -1);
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

function ScoreLab({ python }: { python: boolean }) {
  const [score, setScore] = useLabState("score-points", 0);
  const [picked, setPicked] = useLabState<"add" | "set">("score-rule", "add");
  const [previous, setPrevious] = useLabState<number | null>("score-before", null);
  const [ran, setRan] = useLabState<"add" | "set" | null>("score-last-rule", null);

  return <div className="cf-lab">
    <h3>{python ? "Trace Python's score after each hit" : "Run a Scratch scoreboard"}</h3>
    <p>Start a round, then choose a rule. Predict what two hits will do to your score.</p>
    <div className="cf-actions">
      <button type="button" onClick={() => { setScore(0); setPrevious(null); setRan(null); }}>{python ? "Start round" : "Green flag"}</button>
      <button type="button" aria-pressed={picked === "add"} onClick={() => setPicked("add")}>{python ? "score = score + 1" : "change score by 1"}</button>
      <button type="button" aria-pressed={picked === "set"} onClick={() => setPicked("set")}>{python ? "score = 1" : "set score to 1"}</button>
      <button type="button" onClick={() => { setPrevious(score); setRan(picked); setScore(picked === "add" ? score + 1 : 1); }}>Hit the target</button>
    </div>
    <p role="status" className="cf-result"><strong>Score: {score}.</strong> {previous !== null && (ran === "add"
      ? `Read ${previous}, add 1, store ${score}.` : `Replace ${previous} with 1.`)}</p>
  </div>;
}

function PythonPreview({ input }: { input: boolean }) {
  const [name, setName] = useLabState("preview-name", "");
  const [output, setOutput] = useLabState<string | null>("preview-output", null);
  const [swapped, setSwapped] = useLabState("preview-swapped", false);
  const first = swapped ? "Ready to code." : "Hello, explorer!";
  const second = swapped ? "Hello, explorer!" : "Ready to code.";

  return <div className="cf-lab">
    <h3>{input ? "Follow input to output" : "Predict the order of the output"}</h3>
    <p>Preview this example here. Download the Python file to edit and run real Python in your editor.</p>
    <pre className="cf-code"><code>{input ? "name = input('Nickname: ')\nprint('Hello,', name)" : `print('${first}')\nprint('${second}')`}</code></pre>
    {input && <label className="cf-field">Type an imaginary nickname
      <input value={name} maxLength={40} onChange={e => { setName(e.target.value); setOutput(null); }} />
    </label>}
    <div className="cf-actions">
      {!input && <button type="button" onClick={() => { setSwapped(!swapped); setOutput(null); }}>Swap the lines</button>}
      <button type="button" onClick={() => setOutput(input ? `Hello, ${name}` : `${first}\n${second}`)}>Reveal example output</button>
    </div>
    <pre className="cf-code" role="status">{output ?? "Output will appear here."}</pre>
  </div>;
}

export function CourseLab({ course, lessonNumber }: { course: Course; lessonNumber: number }) {
  const custom = Boolean(course.widget) || [38, 51, 52, 53].includes(lessonNumber);
  return <>
    {!custom && <Trace model={course.model} />}
    {course.widget === "bits" && <Bits binary={false} />}
    {course.widget === "binary" && <Bits binary />}
    {course.widget === "ascii" && <Ascii />}
    {course.widget === "pixels" && <Pixels />}
    {course.widget === "packets" && <Packets />}
    {course.widget === "flowchart" && <Flowchart />}
    {course.widget === "sequence" && <Sequence model={course.model} />}
    {(lessonNumber === 38 || lessonNumber === 53) && <ScoreLab python={lessonNumber === 53} />}
    {(lessonNumber === 51 || lessonNumber === 52) && <PythonPreview input={lessonNumber === 52} />}
  </>;
}

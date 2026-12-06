"use client";

import { useLabState } from "./learningState";

const commands = [
  { code: "00", name: "WAIT" },
  { code: "01", name: "MOVE" },
  { code: "10", name: "BEEP" },
  { code: "11", name: "TURN RIGHT" },
];
const directions = [
  { name: "east", icon: "→", row: 0, column: 1 },
  { name: "south", icon: "↓", row: 1, column: 0 },
  { name: "west", icon: "←", row: 0, column: -1 },
  { name: "north", icon: "↑", row: -1, column: 0 },
];
const initial = { row: 2, column: 1, direction: 0, beeps: 0, cursor: 0, action: "" };

function execute(state: typeof initial, code: string) {
  const next = { ...state, cursor: state.cursor + 1 };
  if (code === "00") return { ...next, action: "WAIT. Position stays the same." };
  if (code === "11") return { ...next, direction: (state.direction + 1) % 4, action: "TURN RIGHT. The next move faces a new way." };
  if (code === "10") return { ...next, beeps: state.beeps + 1, action: "BEEP. The machine sends a sound." };
  const direction = directions[state.direction];
  const row = state.row + direction.row;
  const column = state.column + direction.column;
  return row < 0 || row >= 5 || column < 0 || column >= 5
    ? { ...next, action: "MOVE reached the edge. The machine stays in its current square." }
    : { ...next, row, column, action: "MOVE. The machine went forward one square." };
}

export function MachineLab({ demonstration }: { demonstration: boolean }) {
  const [program, setProgram] = useLabState("machine-program", demonstration ? "01 01 10" : "");
  const [state, setState] = useLabState("machine-state", initial);
  const [prediction, setPrediction] = useLabState("machine-prediction", "");
  const parts = program.trim() ? program.trim().split(/\s+/) : [];
  const valid = parts.length > 0 && parts.length <= 12 && parts.every(code => /^[01]{2}$/.test(code));
  const direction = directions[state.direction];
  const complete = valid && state.cursor >= parts.length;
  const observed = `Row ${state.row + 1}, column ${state.column + 1}, facing ${direction.name}. Beeps ${state.beeps}.`;

  function update(next: string) {
    setProgram(next);
    setState(initial);
  }

  function run(all: boolean) {
    const remaining = parts.slice(state.cursor, all ? undefined : state.cursor + 1);
    const next = remaining.reduce(execute, state);
    if (next.beeps > state.beeps) {
      const beep = new Audio("/course/unit-two/beep.wav");
      void beep.play().catch(() => undefined);
    }
    setState(next);
  }

  return <div className="cf-lab du-lab">
    <p className="du-caption">These codes belong to our classroom machine. Real processors have their own instruction sets.</p>
    <div className="du-pair du-machine">
      <section className="du-editor" aria-label="Instruction editor">
        <div className="cf-actions">{commands.map(command => <button key={command.code} type="button"
          disabled={parts.length >= 12} onClick={() => update([...parts, command.code].join(" "))}>{command.code} {command.name}</button>)}</div>
        <label className="cf-field">Program in two-bit pairs<input value={program} maxLength={48}
          onChange={event => update(event.target.value)} placeholder="01 01 10" /></label>
        {!!parts.length && !valid && <p className="du-caption">Use one to twelve pairs. Separate pairs with spaces and use only 0 and 1.</p>}
        <div className="cf-actions">
          <button type="button" onClick={() => update("01 01 10")}>Load worked example</button>
          <button type="button" onClick={() => update("")}>Clear program</button>
        </div>
        <label className="cf-field">Predict the final square or beep count
          <input value={prediction} onChange={event => setPrediction(event.target.value)} maxLength={100} />
        </label>
      </section>
      <section aria-label="Processor and robot position">
        <div className="du-robot-grid" aria-label={observed}>
          {Array.from({length: 25}, (_, index) => <span key={index} aria-hidden="true" data-robot={index === state.row * 5 + state.column}>
            {index === state.row * 5 + state.column ? direction.icon : ""}
          </span>)}
        </div>
        <ol className="du-program" aria-label="Command progress">{parts.map((code, index) =>
          <li key={index} data-command={index < state.cursor ? "done" : index === state.cursor ? "next" : undefined}>{code}</li>)}</ol>
        <div className="cf-actions">
          <button className="cf-primary" type="button" disabled={!valid || complete} onClick={() => run(false)}>Step</button>
          <button type="button" disabled={!valid || complete} onClick={() => run(true)}>Run remaining</button>
          <button type="button" onClick={() => setState(initial)}>Restart robot</button>
        </div>
      </section>
    </div>
    <p className="cf-result" role="status">{state.action ? `${state.action} ` : "Ready. "}{observed}
      {complete && prediction ? ` Your prediction: ${prediction}` : ""}</p>
  </div>;
}

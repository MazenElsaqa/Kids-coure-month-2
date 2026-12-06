"use client";

import { useState, type CSSProperties } from "react";
import { LearningTrack } from "./LearningTrack";
import { useLabState } from "./learningState";

const equipment = [
  { name: "Keyboard", reason: "Type the exhibit names.", required: true },
  { name: "Computer tower", reason: "Run the app and process instructions.", required: true },
  { name: "Monitor", reason: "Show the exhibit on a screen.", required: true },
  { name: "Mouse", reason: "Choose items in the app.", required: true },
  { name: "Printer", reason: "Make paper copies only if visitors need them.", required: false },
  { name: "Microphone", reason: "Capture speech only if you record a guide.", required: false },
] as const;

export function HardwareStation() {
  const [pieces, setPieces] = useLabState<string[]>("station-parts", []);
  const [checked, setChecked] = useLabState("station-checked", false);
  const [dragging, setDragging] = useState(false);
  const missing = equipment.filter(item => item.required && !pieces.includes(item.name));
  const extras = equipment.filter(item => !item.required && pieces.includes(item.name));

  function attach(name: string, toggle: boolean) {
    setPieces(current => current.includes(name)
      ? (toggle ? current.filter(part => part !== name) : current)
      : [...current, name]);
    setChecked(false);
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>Build an exhibition station</h3>
    <p>Drag the equipment onto the table, or tap a part to connect it. Build a station where visitors can type a name, choose an image and see it on screen.</p>
    <div className="cf-lab-tiles">{equipment.map(item => <button key={item.name} type="button" draggable
      aria-pressed={pieces.includes(item.name)}
      onDragStart={event => {
        event.dataTransfer.setData("text/plain", item.name);
        event.dataTransfer.effectAllowed = "copy";
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      onClick={() => attach(item.name, true)}>{item.name}</button>)}</div>
    <div className="cf-station" data-drop-open={dragging} aria-label="Exhibition station workbench"
      onDragOver={event => { if (dragging) event.preventDefault(); }}
      onDrop={event => {
        if (!dragging) return;
        event.preventDefault();
        const name = event.dataTransfer.getData("text/plain");
        if (equipment.some(item => item.name === name)) attach(name, false);
        setDragging(false);
      }}>
      <div className="cf-station-board" aria-hidden="true">
        <div className="cf-station-tower" data-connected={pieces.includes("Computer tower")}><i /></div>
        <div className="cf-station-display" data-connected={pieces.includes("Monitor")} data-powered={checked && missing.length === 0}>
          <span>{checked && missing.length === 0 ? "Exhibit ready" : "Monitor"}</span>
        </div>
        <div className="cf-station-keyboard" data-connected={pieces.includes("Keyboard")} />
        <div className="cf-station-mouse" data-connected={pieces.includes("Mouse")} />
      </div>
      <div className="cf-station-progress">
        <p><strong>{4 - missing.length} of 4</strong> needed parts connected</p>
        <progress value={4 - missing.length} max={4} aria-label="Required parts connected" />
      </div>
      <ul aria-label="Connected equipment">
        {equipment.filter(item => pieces.includes(item.name)).map(item => <li key={item.name}>{item.name}</li>)}
        {!pieces.length && <li data-empty="true">Drop a part onto the table</li>}
      </ul>
    </div>
    <button type="button" onClick={() => setChecked(true)}>Check the station</button>
    {checked && <div className="cf-result" role="status">
      {missing.length ? <p>One job still needs equipment. {missing[0].reason}</p> : <p>The station can type, select and show the exhibit.</p>}
      {extras.length > 0 && <p>Optional equipment selected. {extras.map(item => item.reason).join(" ")}</p>}
    </div>}
  </div>;
}

const categories = ["Hardware", "Operating system", "Application", "Saved file"] as const;
const studio = [
  { item: "USB microphone", category: "Hardware", clue: "Can you touch it?", reason: "It is a physical part that captures sound." },
  { item: "Audio editor", category: "Application", clue: "Is it a tool you launch for an editing job?", reason: "The editor follows the instructions for this specific job." },
  { item: "Story.wav", category: "Saved file", clue: "Does this contain the finished recording?", reason: "This is the data the app saved." },
  { item: "Windows", category: "Operating system", clue: "Which software helps all the apps reach the device?", reason: "The operating system helps the app reach the microphone, screen and files." },
] as const;
const waveform = [12, 16, 42, 28, 80, 55, 112, 42, 94, 68, 116, 52, 75, 28, 52, 22, 13];

export function SoftwareLab({ demonstration = false }: { demonstration?: boolean }) {
  const [labels, setLabels] = useLabState<Record<string, string>>("recording-system-labels", {});
  const [checked, setChecked] = useLabState("recording-system-checked", false);
  const correct = studio.filter(item => labels[item.item] === item.category).length;
  const [recording, setRecording] = useLabState("recording-demo-stage", -1);
  const messages = [
    "The microphone captures a sound.",
    "The operating system passes audio data to the editor.",
    "The editor holds the recording you are working on.",
    "The app writes Story.wav, a file you can open later.",
  ];
  return <div className="cf-lab cf-unit-lab">
    <h3>{demonstration ? "Follow the recording" : "Label the recording booth"}</h3>
    {!demonstration && <>
      <p>Assign one role to each item. Think about the difference between the recording tool and what it saves.</p>
      <div className="cf-unit-list">
        {studio.map((row, index) => <div key={row.item}>
          <div className="cf-field">
            <label htmlFor={`studio-role-${index}`}>{row.item}</label>
            <select id={`studio-role-${index}`} value={labels[row.item] ?? ""} onChange={event => {
              const choice = event.target.value;
              setLabels(previous => ({ ...previous, [row.item]: choice }));
              setChecked(false);
              setRecording(-1);
            }}>
              <option value="">Choose a role</option>
              {categories.map(category => <option key={category}>{category}</option>)}
            </select>
          </div>
          {checked && <p>{labels[row.item] === row.category ? `Correct. ${row.reason}` : row.clue}</p>}
        </div>)}
      </div>
      <button type="button" onClick={() => setChecked(true)} disabled={studio.some(row => !labels[row.item])}>Check the labels</button>
      {checked && <p role="status" className="cf-result">{correct} of {studio.length} roles correct.</p>}
    </>}
    {(demonstration || (checked && correct === studio.length)) && <div className="cf-studio-demo">
      {!demonstration && <h4>Follow a recording</h4>}
      <LearningTrack stages={["Microphone", "Operating system", "Editor", "Story.wav"]} active={recording} token="Audio" />
      <div className="cf-studio-wave" data-recording={recording >= 2} aria-hidden="true">
        {waveform.map((height, index) => <span key={index} style={{ "--wave-height": `${height}px` } as CSSProperties} />)}
      </div>
      <p className="cf-result" role="status">{messages[recording] ?? "Start with the sound you want to record."}</p>
      <button type="button" onClick={() => setRecording(recording >= 3 ? 0 : recording + 1)}>
        {["Capture sound", "Pass it to the system", "Open it in the editor", "Save Story.wav", "Record again"][recording + 1]}
      </button>
    </div>}
  </div>;
}

type Path = "My Projects" | "My Projects → Maps" | "My Projects → Maps → Archive" | "Downloads";
type Files = { path: Path; archive: boolean; index: string; reading: string; found: boolean };
const initialFiles: Files = { path: "My Projects", archive: false, index: "", reading: "", found: false };

export function FilePathsLab() {
  const [files, setFiles] = useLabState("folder-path-mission-v2", initialFiles);
  const [note, setNote] = useLabState("folder-index-draft", "");
  function navigate(path: Path) {
    setFiles(previous => ({ ...previous, path, reading: "" }));
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>Find the right Map.txt</h3>
    <p>Find the exhibition map under My Projects → Maps. Then create Archive and save a short index inside it.</p>
    <nav className="cf-actions" aria-label="Practice file manager">
      <button type="button" onClick={() => navigate("My Projects")}>My Projects</button>
      <button type="button" onClick={() => navigate("Downloads")}>Downloads</button>
    </nav>
    <div className="cf-window cf-unit-window">
      <p><strong>Path</strong></p>
      <ol className="cf-breadcrumb-motion" aria-label="Current path">
        {files.path.split(" → ").map(segment => <li key={segment}>{segment}</li>)}
      </ol>
      <div className="cf-actions">
        {files.path === "My Projects" && <button type="button" onClick={() => navigate("My Projects → Maps")}>Open Maps</button>}
        {files.path === "Downloads" && <button type="button" onClick={() => setFiles({ ...files, reading: "Map.txt · Old sketch from Downloads" })}>Open Map.txt</button>}
        {files.path === "My Projects → Maps" && <>
          <button type="button" onClick={() => setFiles({ ...files, reading: "Map.txt · Exhibition route", found: true })}>Open Map.txt</button>
          {files.archive
            ? <button type="button" onClick={() => navigate("My Projects → Maps → Archive")}>Open Archive</button>
            : <button type="button" onClick={() => setFiles({ ...files, archive: true })}>Create Archive</button>}
        </>}
        {files.path === "My Projects → Maps → Archive" && <>
          <button type="button" onClick={() => navigate("My Projects → Maps")}>Back to Maps</button>
          {files.index && <button type="button" onClick={() => setFiles({ ...files, reading: `Index.txt · ${files.index}` })}>Open Index.txt</button>}
        </>}
      </div>
      {files.path === "My Projects → Maps → Archive" && <>
        <label className="cf-field">Short index note
          <input value={note} onChange={event => setNote(event.target.value)} maxLength={150} />
        </label>
        <button type="button" disabled={!note.trim()} onClick={() => setFiles({ ...files, index: note.trim(), reading: "Saved Index.txt in Archive. Leave the folder and reopen the file." })}>Save Index.txt</button>
      </>}
      <p className="cf-result cf-file-result" key={files.reading} role="status">{files.reading || "Read the current path before opening an item."}</p>
    </div>
    <p>{files.found ? "Exhibition map found." : "First find the exhibition map, even though two files have the same name."}</p>
  </div>;
}

type Memory = { ram: number | null; storage: number; action: string };
const initialMemory: Memory = { ram: null, storage: 10, action: "Open the saved score. Predict what happens to an unsaved edit after restarting." };

export function MemoryLab() {
  const [memory, setMemory] = useLabState("score-chip-trace-v2", initialMemory);
  const [operation, setOperation] = useState<{ step: "open" | "add" | "save" | "restart"; run: number }>();
  const [prediction, setPrediction] = useState<number>();
  function update(step: NonNullable<typeof operation>["step"], next: Memory) {
    setMemory(next);
    setPrediction(undefined);
    setOperation(last => ({ step, run: (last?.run ?? 0) + 1 }));
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>What survives a restart?</h3>
    <p>In this model AutoSave is off. Compare restarting before and after Save.</p>
    <div className="cf-folders cf-memory-board">
      <div data-active={operation?.step === "add"}><h4>CPU · instructions</h4><p>{operation?.step === "add" ? "Add 1" : "Waiting for an instruction"}</p></div>
      <div data-active={operation?.step === "open" || operation?.step === "add" || operation?.step === "restart"}>
        <h4>RAM · active score</h4><p className="cf-memory-value" key={memory.ram}>{memory.ram ?? "Nothing open"}</p>
      </div>
      <div data-active={operation?.step === "save"}><h4>SSD · saved score</h4><p className="cf-memory-value" key={memory.storage}>{memory.storage}</p></div>
    </div>
    <div className="cf-memory-transfer" aria-hidden="true">
      {operation && <span key={operation.run} data-motion={operation.step}>{{
        open: "SSD → RAM",
        add: "CPU → RAM",
        save: "RAM → SSD",
        restart: "RAM cleared",
      }[operation.step]}</span>}
    </div>
    {memory.ram !== null && memory.ram !== memory.storage && <fieldset className="cf-lab-prediction">
      <legend>Which score will reopen if you restart now?</legend>
      <div className="cf-actions">
        {[memory.ram, memory.storage].map(score => <button key={score} type="button" aria-pressed={prediction === score}
          onClick={() => setPrediction(score)}>Predict {score}</button>)}
      </div>
    </fieldset>}
    <div className="cf-actions">
      <button type="button" disabled={memory.ram !== null} onClick={() => update("open", { ...memory, ram: memory.storage,
        action: `Opened the saved score of ${memory.storage} into RAM.` })}>Open saved score</button>
      <button type="button" disabled={memory.ram === null} onClick={() => {
        if (memory.ram === null) return;
        update("add", { ...memory, ram: memory.ram + 1, action: `The CPU added 1. RAM now holds ${memory.ram + 1}; storage still holds ${memory.storage}.` });
      }}>Run Add 1</button>
      <button type="button" disabled={memory.ram === null} onClick={() => {
        if (memory.ram === null) return;
        update("save", { ...memory, storage: memory.ram, action: `Saved ${memory.ram} to storage.` });
      }}>Save score</button>
      <button type="button" onClick={() => {
        const feedback = prediction === undefined ? "" : prediction === memory.storage
          ? " Your prediction matched." : ` You predicted ${prediction}. Try saving the edit first and compare.`;
        update("restart", { ...memory, ram: null,
          action: `Restart cleared the active score in RAM. Storage still holds ${memory.storage}.${feedback}` });
      }}>Simulate restart</button>
    </div>
    <p className="cf-result" role="status">{memory.action}</p>
  </div>;
}

type LabelFile = { title: string; fact: string };
type Mission = { screen: "editor" | "files"; folder: boolean; draft: LabelFile; saved: LabelFile | null; verified: boolean; notice: string };
const blankLabel = { title: "", fact: "" };
const newMission: Mission = { screen: "editor", folder: false, draft: blankLabel, saved: null, verified: false, notice: "Start with a title and one fact about an imaginary exhibit." };
const labelName = "ExhibitionLabel.txt";

export function MuseumMission() {
  const [mission, setMission] = useLabState("museum-label-project", newMission);
  const ready = Boolean(mission.draft.title.trim() && mission.draft.fact.trim());
  const text = mission.saved ? `${mission.saved.title}\n\n${mission.saved.fact}\n` : "";
  function changeDraft(field: keyof LabelFile, value: string) {
    setMission(previous => ({ ...previous, draft: { ...previous.draft, [field]: value } }));
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>Museum Mission</h3>
    <p>Write an exhibit label. Save it in Museum Mission, close the editor, and prove you can reopen the file from its folder.</p>
    <ol className="cf-mission-checklist" aria-label="Project milestones">
      <li data-complete={ready || Boolean(mission.saved)}>Write the label</li>
      <li data-complete={Boolean(mission.saved)}>Save a copy</li>
      <li data-complete={mission.verified}>Reopen and verify</li>
    </ol>
    {mission.screen === "editor" ? <div className="cf-window cf-unit-window cf-window-enter">
      <h4>Label editor </h4>
      <label className="cf-field">Exhibit title
        <input value={mission.draft.title} onChange={event => changeDraft("title", event.target.value)} maxLength={60} />
      </label>
      <label className="cf-field">One fact about your exhibit
        <textarea value={mission.draft.fact} onChange={event => changeDraft("fact", event.target.value)} rows={3} maxLength={280} />
      </label>
      <div className="cf-actions">
        <button type="button" disabled={!ready} onClick={() => setMission({ ...mission, saved: {
          title: mission.draft.title.trim(), fact: mission.draft.fact.trim(),
        }, verified: false, notice: `Saved My Projects → Museum Mission → ${labelName}.` })}>Save label to Museum Mission</button>
        <button type="button" onClick={() => setMission({ ...mission, screen: "files", folder: false, draft: blankLabel,
          notice: "The editor is closed. Open the project folder to find the saved file." })}>Close editor</button>
      </div>
    </div> : <div className="cf-window cf-unit-window cf-window-enter">
      <h4>File manager </h4>
      <p>My Projects{mission.folder && " → Museum Mission"}</p>
      <div className="cf-actions">
        {!mission.folder && <button type="button" onClick={() => setMission({ ...mission, folder: true,
          notice: mission.saved ? "Find the saved label in this folder." : "This folder is empty. Start a new label and save it before closing." })}>Open Museum Mission</button>}
        {mission.folder && mission.saved && <button type="button" onClick={() => {
          if (!mission.saved) return;
          setMission({ ...mission, screen: "editor", verified: true, draft: mission.saved, notice: `Verified: ${labelName} reopened from Museum Mission.` });
        }}>Open {labelName}</button>}
        <button type="button" onClick={() => setMission({ ...mission, screen: "editor", draft: blankLabel, notice: "A new draft is ready." })}>Start a new draft</button>
      </div>
    </div>}
    <p className="cf-result" role="status">{mission.notice}</p>
    {mission.verified && <>
      <div className="cf-label-preview">
        <span>Reopened from Museum Mission</span>
        <strong>{mission.saved?.title}</strong>
        <p>{mission.saved?.fact}</p>
      </div>
      <p>Tell a partner where the file was, what you typed, and what the app displayed.</p>
      <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`} download={labelName} className="cf-link">Download your verified label ↓</a>
    </>}
  </div>;
}

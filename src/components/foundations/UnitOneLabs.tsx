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
  { name: "Microphone", reason: "Capture the visitor’s voice.", required: false },
] as const;

export function HardwareStation() {
  const [pieces, setPieces] = useLabState<string[]>("station-parts", []);
  const [checked, setChecked] = useLabState("station-checked", false);
  const [recordingGoal, setRecordingGoal] = useLabState("station-recording-goal", false);
  const [dragging, setDragging] = useState(false);
  const required = equipment.filter(item => item.required || (recordingGoal && item.name === "Microphone"));
  const missing = required.filter(item => !pieces.includes(item.name));
  const complete = checked && missing.length === 0;

  function attach(name: string, toggle: boolean) {
    setPieces(current => current.includes(name)
      ? (toggle ? current.filter(part => part !== name) : current)
      : [...current, name]);
    setChecked(false);
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>Build an exhibition station</h3>
    <div className="cf-actions" role="group" aria-label="Station goal">
      {[["Show an exhibit", false], ["Record a guide", true]].map(([name, value]) => (
        <button type="button" key={String(name)} aria-pressed={recordingGoal === value}
          onClick={() => { setRecordingGoal(Boolean(value)); setChecked(false); }}>{name}</button>
      ))}
      <button type="button" className="cf-play-action" onClick={() => setChecked(true)}>Check the station</button>
    </div>
    <p>{recordingGoal ? "Add a way to capture a voice while keeping the display station working." : "Connect parts so a visitor can type a label, select an exhibit and see it."}</p>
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
        <div className="cf-station-display" data-connected={pieces.includes("Monitor")} data-powered={complete}>
          <span>{complete ? (recordingGoal ? "Recording station ready" : "Exhibit ready") : "Monitor"}</span>
        </div>
        <div className="cf-station-keyboard" data-connected={pieces.includes("Keyboard")} />
        <div className="cf-station-mouse" data-connected={pieces.includes("Mouse")} />
        {pieces.includes("Microphone") && <div className="cf-station-mic">● Microphone → computer</div>}
      </div>
      <div className="cf-station-progress">
        <p><strong>{required.length - missing.length} of {required.length}</strong> needed parts connected</p>
        <progress value={required.length - missing.length} max={required.length} aria-label="Required parts connected" />
      </div>
      <ul aria-label="Connected equipment">
        {equipment.filter(item => pieces.includes(item.name)).map(item => <li key={item.name}>{item.name}</li>)}
        {!pieces.length && <li data-empty="true">Drop a part onto the table</li>}
      </ul>
    </div>
    {checked && <div className="cf-result" role="status">
      {missing.length ? <p>Still needed for this setup: {missing.map(item => `${item.name} — ${item.reason}`).join(" ")}</p>
        : <p>{recordingGoal ? "The microphone can capture a voice. The computer runs the recording app and the monitor shows the recording." : "The station can type, select and show the exhibit."}</p>}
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
const recordings = {
  "One tap": { file: "single-tap", peaks: [0, 0, 0, 0, 0, 0, 104, 39, 15, 5, 2, 1, 0, 0, 0, 0] },
  "Two taps": { file: "double-tap", peaks: [0, 0, 0, 100, 37, 14, 5, 2, 0, 0, 0, 88, 33, 12, 5, 1] },
} as const;

export function SoftwareLab({ demonstration = false }: { demonstration?: boolean }) {
  const [labels, setLabels] = useLabState<Record<string, string>>("recording-system-labels", {});
  const [checked, setChecked] = useLabState("recording-system-checked", false);
  const correct = studio.filter(item => labels[item.item] === item.category).length;
  const [recording, setRecording] = useLabState("recording-demo-stage", -1);
  const [sound, setSound] = useLabState<keyof typeof recordings>("recording-sample", "One tap");
  const [allowed, setAllowed] = useLabState("recording-input-allowed", true);
  const sample = recordings[sound];
  const soundPath = `/course/unit-one/audio/${sample.file}/Story.wav`;
  const messages = [
    "The microphone captures a sound.",
    "The operating system passes audio data to the editor.",
    "The editor holds the recording you are working on.",
    "The editor exports Story.wav. You can play or download the example audio.",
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
      <div className="cf-actions" role="group" aria-label="Choose an example sound">
        {(Object.keys(recordings) as (keyof typeof recordings)[]).map(name =>
          <button key={name} type="button" aria-pressed={sound === name} onClick={() => { setSound(name); setRecording(-1); }}>{name}</button>)}
        <button type="button" className="cf-play-action" disabled={!allowed && recording === 0}
          onClick={() => setRecording(recording >= 3 ? -1 : recording + 1)}>
          {["Capture example sound", "Pass it to the system", "Open it in the editor", "Export Story.wav", "Record again"][recording + 1]}
        </button>
      </div>
      {recording === 0 && <label><input type="checkbox" checked={allowed} onChange={event => setAllowed(event.target.checked)} /> Allow microphone access in the model</label>}
      <LearningTrack stages={["Microphone", "Operating system", "Editor", "Story.wav"]} active={recording} token="Audio" />
      <div className="cf-studio-wave" data-recording={recording >= 2} aria-label={recording >= 2 ? `Waveform for ${sound.toLowerCase()}` : "No waveform yet"} role="img">
        {sample.peaks.map((height, index) => <span key={index} style={{ "--wave-height": `${Math.max(3, height)}px` } as CSSProperties} />)}
      </div>
      <p className="cf-result" role="status">{!allowed && recording === 0
        ? "The app cannot receive the sample until the operating system allows microphone access."
        : messages[recording] ?? "Choose one or two taps. This simulation uses prepared sounds."}</p>
      {recording === 3 && <div className="cf-actions">
        <audio controls aria-label="Play exported Story.wav" src={soundPath} />
        <a className="cf-link" href={soundPath} download="Story.wav">Download Story.wav ↓</a>
      </div>}
    </div>}
  </div>;
}

type Path = "My Projects" | "My Projects → Maps" | "My Projects → Maps → Archive" | "Downloads";
type Files = { path: Path; archive: boolean; index: string; reading: string; found: boolean };
const initialFiles: Files = { path: "My Projects", archive: false, index: "", reading: "", found: false };

export function FilePathsLab() {
  const [files, setFiles] = useLabState("folder-path-mission-v2", initialFiles);
  const [note, setNote] = useLabState("folder-index-draft", "");
  const [editing, setEditing] = useLabState("folder-index-open", false);
  function navigate(path: Path) {
    setEditing(false);
    setFiles(previous => ({ ...previous, path, reading: "" }));
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>Find the right Map.txt</h3>
    <p>Read both Map.txt files. Then create Archive and write an index. Reopen it from the folder after closing the editor.</p>
    <nav className="cf-actions" aria-label="Practice file manager">
      <button type="button" onClick={() => navigate("My Projects")}>My Projects</button>
      <button type="button" onClick={() => navigate("Downloads")}>Downloads</button>
    </nav>
    <div className="cf-file-tree" aria-label="Folder tree">
      <span>Downloads <strong>Map.txt · old sketch</strong></span>
      <span>My Projects → Maps <strong>Map.txt · exhibition route</strong></span>
    </div>
    <div className="cf-window cf-unit-window">
      <p><strong>Folder path</strong></p>
      <ol className="cf-breadcrumb-motion" aria-label="Current path">
        {files.path.split(" → ").map(segment => <li key={segment}>{segment}</li>)}
      </ol>
      <div className="cf-actions">
        {files.path === "My Projects" && <button type="button" onClick={() => navigate("My Projects → Maps")}>Open Maps</button>}
        {files.path === "Downloads" && <button type="button" onClick={() => setFiles({ ...files, reading: "Map.txt · Old sketch from Downloads: start at the old north door." })}>Open Map.txt</button>}
        {files.path === "My Projects → Maps" && <>
          <button type="button" onClick={() => setFiles({ ...files, reading: "Map.txt · Exhibition route: start at the blue planet display.", found: true })}>Open Map.txt</button>
          {files.archive
            ? <button type="button" onClick={() => navigate("My Projects → Maps → Archive")}>Open Archive</button>
            : <button type="button" onClick={() => setFiles({ ...files, archive: true })}>Create Archive</button>}
        </>}
        {files.path === "My Projects → Maps → Archive" && <>
          <button type="button" onClick={() => navigate("My Projects → Maps")}>Back to Maps</button>
          <button type="button" onClick={() => {
            setNote(files.index); setEditing(true);
            setFiles({ ...files, reading: files.index ? `Opened Index.txt · ${files.index}` : "Index.txt draft is open." });
          }}>{files.index ? "Open Index.txt" : "New Index.txt"}</button>
          <a className="cf-link" href="/course/unit-one/Map.txt" download>Download a practice Map.txt ↓</a>
        </>}
      </div>
      {files.path === "My Projects → Maps → Archive" && editing && <>
        <label className="cf-field">Short index note
          <input value={note} onChange={event => setNote(event.target.value)} maxLength={150} />
        </label>
        <button type="button" disabled={!note.trim()} onClick={() => setFiles({ ...files, index: note.trim(), reading: "Saved Index.txt in Archive. Close the editor and reopen the file." })}>Save Index.txt</button>
        <button type="button" onClick={() => { setEditing(false); setNote(""); setFiles({ ...files, reading: "Editor closed. Find Index.txt in the folder." }); }}>Close index editor</button>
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
  const [operation, setOperation] = useLabState<{ step: "open" | "add" | "save" | "restart"; run: number } | null>("score-operation", null);
  const [prediction, setPrediction] = useLabState<number | null>("score-prediction", null);
  const [trial, setTrial] = useLabState<"Without Save" | "With Save">("score-trial", "Without Save");
  const [results, setResults] = useLabState<Partial<Record<typeof trial, { predicted: number; reopened: number }>>>("score-results", {});
  const [pending, setPending] = useLabState<number | null>("score-pending", null);
  function update(step: NonNullable<typeof operation>["step"], next: Memory) {
    setMemory(next);
    if (step !== "save") setPrediction(null);
    setOperation(last => ({ step, run: (last?.run ?? 0) + 1 }));
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>What survives a restart?</h3>
    <div className="cf-actions" role="group" aria-label="Restart experiment">
      {(["Without Save", "With Save"] as const).map(name => <button key={name} type="button" aria-pressed={trial === name}
        onClick={() => { setTrial(name); setMemory(initialMemory); setOperation(null); setPrediction(null); setPending(null); }}>{name}</button>)}
    </div>
    <p>Each trial starts with 10 on the SSD. Add 1 in RAM, predict the result and then follow the selected Save rule.</p>
    <div className="cf-folders cf-memory-board">
      <div data-active={operation?.step === "add"}><h4>CPU · runs instructions</h4><p>{operation?.step === "add" ? "Add 1" : "Waiting for an instruction"}</p></div>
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
    {memory.ram !== null && (memory.ram !== memory.storage || prediction !== null) && <fieldset className="cf-lab-prediction">
      <legend>Which score will reopen if you restart now?</legend>
      <div className="cf-actions">
        {[...new Set([memory.ram, memory.storage, prediction])].filter(score => score !== null).map(score => <button key={score} type="button" aria-pressed={prediction === score}
          onClick={() => setPrediction(score)}>Predict {score}</button>)}
      </div>
    </fieldset>}
    <div className="cf-actions">
      <button type="button" disabled={memory.ram !== null} onClick={() => {
        if (pending !== null) setResults(previous => ({ ...previous, [trial]: { predicted: pending, reopened: memory.storage } }));
        setPending(null);
        update("open", { ...memory, ram: memory.storage, action: `Opened the saved score of ${memory.storage} into RAM.${pending === null ? ""
          : pending === memory.storage ? " Your prediction matched." : ` You predicted ${pending}. Compare what was written to storage.`}` });
      }}>Open saved score</button>
      <button type="button" disabled={memory.ram === null} onClick={() => {
        if (memory.ram === null) return;
        update("add", { ...memory, ram: memory.ram + 1, action: `The CPU added 1. RAM now holds ${memory.ram + 1}; storage still holds ${memory.storage}.` });
      }}>Run Add 1</button>
      <button type="button" disabled={memory.ram === null || trial === "Without Save" || prediction === null} onClick={() => {
        if (memory.ram === null) return;
        update("save", { ...memory, storage: memory.ram, action: `Saved ${memory.ram} to storage.` });
      }}>Save score</button>
      <button type="button" disabled={prediction === null || (trial === "With Save" && memory.ram !== memory.storage)} onClick={() => {
        setPending(prediction);
        update("restart", { ...memory, ram: null, action: "Restart cleared RAM. Now reopen the saved score and compare it with your prediction." });
      }}>Simulate restart</button>
    </div>
    <p className="cf-result" role="status">{memory.action}</p>
    <table className="cf-trials"><caption>Restart results</caption><thead><tr><th scope="col">Trial</th><th scope="col">Prediction</th><th scope="col">Reopened</th></tr></thead>
      <tbody>{(["Without Save", "With Save"] as const).map(name => <tr key={name}><th scope="row">{name}</th>
        <td>{results[name]?.predicted ?? "—"}</td><td>{results[name]?.reopened ?? "—"}</td></tr>)}</tbody>
    </table>
  </div>;
}

type LabelFile = { title: string; fact: string };
type LabelFolder = "My Projects" | "Museum Mission" | "Practice Archive";
type Mission = {
  screen: "editor" | "files";
  folder: boolean;
  draft: LabelFile;
  saved: LabelFile | null;
  verified: boolean;
  notice: string;
  savedFolder?: LabelFolder;
  stored?: Partial<Record<LabelFolder, LabelFile>>;
  editingFolder?: LabelFolder;
  openFolder?: LabelFolder;
  copied?: LabelFile;
  editingCopy?: boolean;
};
const blankLabel = { title: "", fact: "" };
const newMission: Mission = { screen: "files", folder: false, draft: blankLabel, saved: null, verified: false,
  notice: "Find the writing tool in My Projects and create a label for a new exhibit." };
const labelName = "ExhibitionLabel.txt";
const copyName = "ExhibitionLabel-Copy.txt";
const folders = ["Museum Mission", "Practice Archive"] as const;

export function MuseumMission({ demonstration }: { demonstration: boolean }) {
  const [mission, setMission] = useLabState<Mission>("museum-label-project", newMission);
  const [target, setTarget] = useLabState<typeof folders[number]>("museum-target", "Museum Mission");
  const [confirmClose, setConfirmClose] = useState(false);
  const ready = Boolean(mission.draft.title.trim() && mission.draft.fact.trim());
  const draft = { title: mission.draft.title.trim(), fact: mission.draft.fact.trim() };
  const folder = mission.openFolder ?? (mission.folder ? "Museum Mission" : "My Projects");
  const location = mission.savedFolder ?? "Museum Mission";
  const stored = mission.stored ?? (mission.saved ? { [location]: mission.saved } : {});
  const editingFolder = mission.editingFolder ?? (!mission.stored && mission.saved ? location : undefined);
  const opened = mission.editingCopy ? mission.copied : editingFolder ? stored[editingFolder] : undefined;
  const hasSavedFile = Object.values(stored).some(Boolean) || Boolean(mission.copied);
  const name = mission.editingCopy ? copyName : labelName;
  const dirty = JSON.stringify(mission.draft) !== JSON.stringify(opened ?? blankLabel);
  const text = opened ? `${opened.title}\n\n${opened.fact}\n` : "";

  function closeEditor() {
    setMission({ ...mission, screen: "files", openFolder: "My Projects", draft: blankLabel,
      verified: false, editingCopy: false, editingFolder: undefined, notice: "The editor is closed. Open a folder to find the saved file." });
    setConfirmClose(false);
  }

  function save(copy = Boolean(mission.editingCopy)) {
    const file = copy ? copyName : labelName;
    const destination = copy ? "Museum Mission" : target;
    if (copy) setTarget("Museum Mission");
    setMission({ ...mission, ...(copy ? { copied: draft, editingCopy: true } : {
      stored: { ...stored, [target]: draft }, editingFolder: target, editingCopy: false,
    }), draft, verified: false, notice: `Saved My Projects → ${destination} → ${file}. Close the editor and find it again.` });
    setConfirmClose(false);
  }

  function readFile(file: LabelFile, copy: boolean) {
    if (folder !== "My Projects") setTarget(folder);
    setMission({ ...mission, screen: "editor", verified: true, editingCopy: copy, editingFolder: folder, draft: file,
      notice: `Opened ${copy ? copyName : labelName} from ${folder}.` });
  }

  return <div className="cf-lab cf-unit-lab">
    <h3>{demonstration ? "Follow the example label" : "Museum Mission"}</h3>
    <p>{demonstration ? "Write or load a sample label, then show how a visitor can reopen the saved file."
      : "Make a label for your own exhibit. Put the file in Museum Mission and prove you can find it from there."}</p>
    <ol className="cf-mission-checklist" aria-label="Project milestones">
      <li data-complete={mission.screen === "files" ? hasSavedFile : ready}>Write a label</li>
      <li data-complete={mission.screen === "files" ? hasSavedFile : Boolean(opened) && !dirty}>Save this version</li>
      <li data-complete={mission.verified && !dirty}>Reopen and verify</li>
    </ol>
    {mission.screen === "editor" ? <>
      <div className="cf-actions">
        <label className="cf-field">Save in
          <select value={target} disabled={mission.editingCopy} onChange={event => setTarget(event.target.value as typeof folders[number])}>
            {folders.map(item => <option key={item}>{item}</option>)}
          </select>
        </label>
        <button type="button" className="cf-play-action" disabled={!ready} onClick={() => save()}>
          {opened && (mission.editingCopy || editingFolder === target) ? "Save changes" : stored[target] && !mission.editingCopy ? "Replace label in this folder" : "Save label"}
        </button>
        {opened && !mission.editingCopy && <button type="button" disabled={!ready} onClick={() => save(true)}>
          {mission.copied ? "Update saved copy" : "Save a separate copy"}
        </button>}
        <button type="button" onClick={() => { if (dirty) setConfirmClose(true); else closeEditor(); }}>Close editor</button>
      </div>
      <div className="cf-window cf-unit-window">
        <h4>Label editor</h4>
        <label className="cf-field">Exhibit title
          <input value={mission.draft.title} onChange={event => setMission(current => ({ ...current, verified: false,
            draft: { ...current.draft, title: event.target.value } }))} maxLength={60} />
        </label>
        <label className="cf-field">One detail about your exhibit
          <textarea value={mission.draft.fact} onChange={event => setMission(current => ({ ...current, verified: false,
            draft: { ...current.draft, fact: event.target.value } }))} rows={2} maxLength={280} />
        </label>
      </div>
      {confirmClose && <div className="cf-inline-confirm">
        <p>The editor has an unsaved change. Keep it open to save, or close and discard that edit.</p>
        <div className="cf-actions">
          <button type="button" onClick={() => setConfirmClose(false)}>Keep editing</button>
          <button type="button" onClick={closeEditor}>Discard edits and close</button>
        </div>
      </div>}
    </> : <div className="cf-window cf-unit-window">
      <h4>Practice file manager</h4>
      <p className="cf-result">My Projects{folder !== "My Projects" && ` → ${folder}`}</p>
      <div className="cf-actions">
        {folder === "My Projects" ? folders.map(item => <button key={item} type="button"
          onClick={() => setMission({ ...mission, openFolder: item, notice: `Check the files in ${item}.` })}>Open {item}</button>)
          : <button type="button" onClick={() => setMission({ ...mission, openFolder: "My Projects" })}>Back to My Projects</button>}
        {stored[folder] && <button type="button" onClick={() => {
          const file = stored[folder];
          if (file) readFile(file, false);
        }}>Open {labelName}</button>}
        {folder === "Museum Mission" && mission.copied && <button type="button" onClick={() => { if (mission.copied) readFile(mission.copied, true); }}>Open {copyName}</button>}
        {folder === "Practice Archive" && !stored[folder] && <p>Example: PlanetPoster.txt</p>}
        <button type="button" onClick={() => {
          setTarget("Museum Mission");
          setMission({ ...mission, stored, screen: "editor", draft: demonstration ? { title: "Moon Gallery", fact: "The Moon reflects sunlight." } : blankLabel,
            editingCopy: false, editingFolder: undefined, verified: false, notice: "The writing app is open. Add a title and one useful detail." });
        }}>{demonstration ? "Open Writer with a sample" : "Open Writer · new draft"}</button>
      </div>
    </div>}
    <p className="cf-result" role="status">{mission.notice}</p>
    {mission.verified && opened && <>
      <div className="cf-label-preview">
        <span>Reopened from {folder}</span>
        <strong>{opened.title}</strong><p>{opened.fact}</p>
      </div>
      <a href={`data:text/plain;charset=utf-8,${encodeURIComponent(text)}`} download={name} className="cf-link">Download the reopened label ↓</a>
    </>}
  </div>;
}

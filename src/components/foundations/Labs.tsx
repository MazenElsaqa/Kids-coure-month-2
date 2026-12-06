"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLabState } from "./learningState";
import type { FoundationLesson } from "@/data/foundations";
import { Photo } from "./Photo";
import { HardwareStation, FilePathsLab, MemoryLab, MuseumMission, SoftwareLab } from "./UnitOneLabs";

const devices = [
  { name: "Keyboard", photo: "unit1-io-keyboard", role: "Input", task: "Send a key press to a writing app.", detail: "The keyboard sends the key action. The app decides what it means." },
  { name: "Trackpad", photo: "trackpad", role: "Input", task: "Tap to choose a picture.", detail: "The tap supplies a selection action to the computer." },
  { name: "Mouse", photo: "unit1-io-mouse", role: "Input", task: "Move the pointer to select a file.", detail: "Movement and button presses go into the computer." },
  { name: "Microphone", photo: "microphone", role: "Input", task: "Record a voice for a story.", detail: "The microphone captures incoming sound for an app to use." },
  { name: "Webcam", photo: "webcam", role: "Input", task: "Capture your picture for a video call.", detail: "The camera supplies images to the computer." },
  { name: "Game controller", photo: "gamepad", role: "Input", task: "Press a button to steer a character.", detail: "The button sends input. Some controllers also produce vibration in a different task." },
  { name: "Scanner", photo: "scanner", role: "Input", task: "Bring a paper drawing into a drawing app.", detail: "Scanning sends a digital image of the paper into the computer." },
  { name: "Barcode reader", photo: "unit1-io-barcode", role: "Input", task: "Read an exhibit barcode so the app can find its label.", detail: "The reader sends the code to the computer. The app uses it to find a label." },
  { name: "Monitor", photo: "monitor", role: "Output", task: "Show a result on a regular display.", detail: "The display carries the computer's result out as a visible image." },
  { name: "Headphones", photo: "unit1-io-earphones", role: "Output", task: "Listen to a recording quietly.", detail: "The headphones play the sound the computer sends out." },
  { name: "Headset in a call", photo: "unit1-headset", role: "Both", task: "Speak into the headset microphone and hear the reply in the earpieces.", detail: "Your microphone provides input. The earpieces play output." },
  { name: "Laser printer", photo: "unit1-io-laser", role: "Output", task: "Print your work on paper.", detail: "Printing sends the result out onto paper." },
  { name: "Touchscreen", photo: "touchscreen", role: "Both", task: "Touch a button and see the display change.", detail: "Touch supplies input; the display sends out an image." },
  { name: "Speakers", photo: "speakers", role: "Output", task: "Play music for the class to hear.", detail: "Speakers turn the computer’s audio signal into sound in the room." },
  { name: "All-in-one printer and scanner", photo: "printer", role: "Both", task: "Scan a paper drawing, then print the edited version.", detail: "Scanning supplies input; printing provides output." },
] as const;

export function DeviceExplorer({ mode }: { mode: "guide" | "practice" }) {
  const [savedIndex, setIndex] = useLabState("device-index-v2-" + mode, 0);
  const [choices, setChoices] = useLabState<Record<number, string>>("device-answers-v2", {});
  const index = Math.max(0, Math.min(Math.trunc(savedIndex), devices.length - 1));
  const choice = choices[index];
  const current = devices[index];
  return (
    <div className="cf-device">
      <Photo name={current.photo} label={current.name} />
      <div>
        <label className="cf-field">Device {index + 1} / {devices.length}
          <select value={index} onChange={event => setIndex(Number(event.target.value))}>
            {devices.map((device, position) => <option key={device.name} value={position}>{device.name}</option>)}
          </select>
        </label>
        <h3>{current.name}</h3>
        <p>{current.task}</p>
        {mode === "practice" ? <>
          <div className="cf-actions" aria-label="Device role" data-device-options>
            {["Input", "Output", "Both"].map(role => (
              <button key={role} type="button" aria-pressed={choice === role}
                data-answer={choice === role ? (choice === current.role ? "correct" : "incorrect") : undefined} onClick={() => setChoices(previous => ({ ...previous, [index]: role }))}>{role}</button>
            ))}
          </div>
          <p className="cf-result" role="status">{choice
            ? (choice === current.role ? `Correct. ${current.detail}` : "Think again. Does information go into the computer, come out to you, or travel both ways?")
            : "Classify the device by what it does in this task."}</p>
        </> : <p className="cf-result"><strong>{current.role} · </strong>{current.detail}</p>}
        <div className="cf-actions">
          <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0}>Previous device</button>
          <button type="button" onClick={() => setIndex(index + 1)} disabled={index === devices.length - 1}>Next device</button>
        </div>
      </div>
    </div>
  );
}

function InputJourney() {
  const [app, setApp] = useLabState<"Writer" | "Calculator">("input-app", "Writer");
  const [step, setStep] = useLabState("input-step", -1);
  const [playing, setPlaying] = useState(false);
  const [destination, setDestination] = useState<number | null>(null);
  const running = step >= 0 && (destination !== null || playing);
  const moving = running ? destination : null;
  const [prediction, setPrediction] = useLabState<"New line" | "Answer 10" | null>("input-prediction", null);
  const actual = app === "Writer" ? "New line" : "Answer 10";

  useEffect(() => {
    if (!running) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (destination === null) {
        setDestination(step + 1);
      } else {
        setStep(destination);
        setDestination(null);
        if (destination === 2) setPlaying(false);
      }
    }, destination === null ? 420 : reduced ? 30 : 710);
    return () => window.clearTimeout(timer);
  }, [running, destination, step, setStep]);
  const lines = app === "Writer"
    ? ["The keyboard sends the Enter key action.", "Writer follows its instruction to start a new line.", "The cursor moves to a new line."]
    : ["The keyboard sends the Enter key action.", "Calculator works out 7 + 3.", "The screen shows 10."];
  return (
    <div className="cf-lab cf-unit-lab cf-signal-lab">
      <div className="cf-signal-toolbar">
        <fieldset className="cf-lab-prediction">
          <legend>Choose an app</legend>
          <div className="cf-actions">{(["Writer", "Calculator"] as const).map(name => (
            <button key={name} type="button" aria-pressed={name === app}
              onClick={() => { setPlaying(false); setDestination(null); setPrediction(null); setApp(name); setStep(-1); }}>{name}</button>
          ))}</div>
        </fieldset>
        <fieldset className="cf-lab-prediction">
          <legend>What will Enter show?</legend>
          <div className="cf-actions">
            {(["New line", "Answer 10"] as const).map(choice =>
              <button key={choice} type="button" aria-pressed={prediction === choice} disabled={step >= 0}
                onClick={() => setPrediction(choice)}>{choice}</button>)}
          </div>
        </fieldset>
      </div>
      <div className="cf-signal-stage" data-step={moving ?? step} aria-label="Keyboard, computer and screen">
        <div className="cf-signal-wire" aria-hidden="true"><span /></div>
        <div className="cf-signal-node" data-active={step === 0}>
          <div className="cf-signal-device cf-signal-keyboard">
            <span aria-hidden="true" />
            <button type="button" disabled={step >= 0} onClick={() => { setPlaying(false); setStep(0); }}
              aria-label="Send Enter from the keyboard">Enter ↵</button>
          </div>
          <p><strong>Keyboard</strong><span>Input</span></p>
        </div>
        <div className="cf-signal-node" data-active={step === 1}>
          <div className="cf-signal-device cf-signal-computer">
            <span aria-hidden="true" />
            <strong>{app}</strong>
          </div>
          <p><strong>Computer</strong><span>Processing</span></p>
        </div>
        <div className="cf-signal-node" data-active={step === 2}>
          <div className="cf-signal-device cf-signal-screen" aria-label={`${app} display`}>
            <strong>{app} display</strong>
            {app === "Writer"
              ? <p className="cf-demo-writing">Museum{step === 2 && <br />}<span className="cf-demo-caret" /></p>
              : <p className="cf-calculation">{step === 2 ? "10" : "7 + 3"}</p>}
          </div>
          <p><strong>Screen</strong><span>Output</span></p>
        </div>
      </div>
      <div className="cf-signal-controls">
        <div className="cf-actions">
          <button type="button" disabled={running || step === 2} onClick={() => { if (step < 0) setStep(0); else setDestination(step + 1); }}>
            {step < 0 ? "Press Enter" : "Next step"}
          </button>
          <button type="button" className="cf-play-action" disabled={running || step === 2} onClick={() => { setDestination(null); setStep(0); setPlaying(true); }}>
            {running ? "Signal travelling…" : "Play the whole signal"}
          </button>
          <button type="button" disabled={step < 0} onClick={() => { setPlaying(false); setDestination(null); setPrediction(null); setStep(-1); }}>Try again</button>
        </div>
        <p className="cf-result" role="status">{moving !== null ? (moving === 1 ? "The keyboard signal is travelling to the computer." : "The computer is sending a new result to the screen.") : step < 0 ? "Predict the output before pressing Enter." : lines[step]}
          {step === 2 && prediction && (prediction === actual ? " Your prediction matched." : ` You predicted “${prediction}”. Switch apps to find when that happens.`)}
        </p>
      </div>
      <p className="cf-signal-caption">The moving glow represents a signal. A wired keyboard sends electrical signals, and the computer sends a separate update to the display.</p>
    </div>
  );
}

function ControlsLab() {
  const [value, setValue] = useLabState("orbit-draft-v2", "Orbit Mseum");
  const [title, fact = ""] = value.split("\n");
  const [placed, setPlaced] = useLabState("controls-file", false);
  const [card, setCard] = useState<"idle" | "selected" | "open">("idle");
  return (
    <div className="cf-lab">
      <h3>Repair the museum draft</h3>
      <label className="cf-field">Exhibition draft
        <textarea value={value} onChange={event => setValue(event.target.value)} rows={3} />
      </label>
      <p className="cf-result" role="status">{title === "Orbit Museum"
        ? (fact.trim() ? "Title corrected and second line present. Read your second line and check that it gives a fact." : "Title corrected. Press Enter and add a fact.")
        : "Put the caret after the second M in Orbit Mseum, then type u."}</p>
      <details className="cf-lab-extra">
        <summary>Try click, double-click, drag and scroll</summary>
        <div className="cf-actions">
          <button type="button" aria-pressed={card !== "idle"} onClick={() => setCard("selected")}
            onDoubleClick={() => setCard("open")}>Exhibit card</button>
          <button type="button" disabled={card === "idle"} onClick={() => setCard("open")}>Open selected card</button>
          <button type="button" onClick={() => setCard("idle")}>Start again</button>
        </div>
        <p role="status">{card === "idle" ? "Click once to select. Double-click or use Open selected card to open it." : card === "open" ? "Card open. Scroll inside it to read the last line." : "Card selected. It is still closed."}</p>
        {card === "open" && <div className="cf-scroll-card" tabIndex={0} aria-label="Scrollable exhibit card">
          <p>The orbit room has three displays.</p><p>The first shows Earth. The second shows Mars.</p><p>Last line: the Moon display is next.</p>
        </div>}
        <div className="cf-control-drag">
          <div className="cf-token" draggable={!placed} onDragStart={event => event.dataTransfer.setData("text/plain", "Practice file")}>
            {placed ? "File moved" : <span className="cf-folder-token">Drag Practice file</span>}
          </div>
          <div className="cf-drop" aria-label="Practice folder" data-filled={placed} onDragOver={event => event.preventDefault()} onDrop={event => {
            event.preventDefault();
            if (event.dataTransfer.getData("text/plain") === "Practice file") setPlaced(true);
          }}>{placed ? <span className="cf-folder-token">Practice file</span> : "Drop in folder"}</div>
          <button type="button" onClick={() => setPlaced(!placed)}>{placed ? "Reset file" : "Move file with a button"}</button>
        </div>
      </details>
    </div>
  );
}

const desktopApps = ["Writer", "Calculator"] as const;
type DesktopApp = typeof desktopApps[number];
type WindowMode = "open" | "minimized" | "closed";
const startWindows: Record<DesktopApp, WindowMode> = { Writer: "open", Calculator: "closed" };

function DesktopLab() {
  const [app, setApp] = useLabState<DesktopApp | null>("desktop-focus", "Writer");
  const [windows, setWindows] = useLabState("desktop-windows", startWindows);
  const [large, setLarge] = useLabState<DesktopApp | null>("desktop-maximized", null);
  const [work, setWork] = useLabState("desktop-document", "");
  const [saved, setSaved] = useLabState("desktop-saved-note", "");
  const [confirmClose, setConfirmClose] = useState(false);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("");
  const [note, setNote] = useState("Writer is open. Calculator is pinned.");

  function activate(name: DesktopApp) {
    if (name === "Writer" && windows.Writer === "closed") setWork(saved);
    setWindows(current => ({ ...current, [name]: "open" }));
    setApp(name);
    setNote(windows[name] === "minimized" ? `${name} restored its open window.` : `${name} is the active window.`);
  }

  function hide(name: DesktopApp, mode: "minimized" | "closed") {
    setWindows(current => ({ ...current, [name]: mode }));
    if (large === name) setLarge(null);
    if (app === name) setApp(desktopApps.find(other => other !== name && windows[other] === "open") ?? null);
    setNote(mode === "minimized" ? `${name} is still open in the taskbar.` : `${name} window closed. The app is still pinned.`);
    setConfirmClose(false);
  }

  return <div className="cf-lab cf-desktop-lab">
    <h3>Switch between two windows</h3>
    <div className="cf-actions cf-taskbar" aria-label="Practice taskbar">
      <button type="button" aria-expanded={menu} onClick={() => setMenu(!menu)}>App menu</button>
      {desktopApps.map(name => <button key={name} type="button" aria-pressed={windows[name] === "open" && app === name}
        onClick={() => activate(name)}>{name} <small>{windows[name] === "closed" ? "Pinned" : windows[name] === "minimized" ? "Minimized" : app === name ? "Active" : "Open"}</small></button>)}
    </div>
    {menu && <div className="cf-actions">
      <label className="cf-field">Find an app<input value={filter} onChange={event => setFilter(event.target.value)} /></label>
      {desktopApps.filter(name => name.toLowerCase().includes(filter.toLowerCase())).map(name =>
        <button key={name} type="button" onClick={() => { activate(name); setMenu(false); }}>Launch {name}</button>)}
    </div>}
    <div className="cf-desktop cf-desktop-grid" data-maximized={large !== null && app === large}>
      {desktopApps.filter(name => windows[name] === "open" && (large === null || app !== large || name === large)).map(name => (
        <section key={name} className="cf-window cf-desktop-window" data-active={app === name} aria-label={`${name} window`} onFocus={() => setApp(name)}>
          <div className="cf-window-bar">
            <button type="button" aria-pressed={app === name} onClick={() => activate(name)}>{name} window</button>
            <div className="cf-actions">
              <button type="button" onClick={() => hide(name, "minimized")}>Minimize {name}</button>
              <button type="button" onClick={() => { setApp(name); setLarge(large === name ? null : name); }}>{large === name ? "Restore size" : `Maximize ${name}`}</button>
              <button type="button" onClick={() => {
                if (name === "Writer" && work !== saved) setConfirmClose(true);
                else hide(name, "closed");
              }}>Close {name}</button>
            </div>
          </div>
          {name === "Writer"
            ? <label className="cf-field">Practice note<input value={work} onFocus={() => setApp(name)} onChange={event => setWork(event.target.value)} /></label>
            : <p className="cf-calculation">7 + 3 = 10</p>}
        </section>
      ))}
    </div>
    {confirmClose && <section className="cf-inline-confirm" aria-label="Unsaved Writer note">
      <p>You changed the note. What should Writer do before closing?</p>
      <div className="cf-actions">
        <button type="button" onClick={() => { setSaved(work); hide("Writer", "closed"); }}>Save and close</button>
        <button type="button" onClick={() => { setWork(saved); hide("Writer", "closed"); }}>Discard changes</button>
        <button type="button" onClick={() => setConfirmClose(false)}>Keep editing</button>
      </div>
    </section>}
    <p role="status" className="cf-result">{note}</p>
  </div>;
}

type FileAction = "Copy" | "Move" | "Rename" | "Delete" | "Restore";

function FileLab() {
  const [source, setSource] = useLabState("exhibit-files-source", true);
  const [project, setProject] = useLabState("exhibit-files-project", "");
  const [trash, setTrash] = useLabState("exhibit-files-trash", "");
  const [notice, setNotice] = useLabState("exhibit-files-notice", "Start with one file in Downloads.");
  const [search, setSearch] = useLabState("exhibit-files-search", "");
  const [rename, setRename] = useLabState("exhibit-files-rename", "");
  const [preview, setPreview] = useState(false);
  const [dropAction, setDropAction] = useLabState<"Copy" | "Move">("exhibit-file-drop-action", "Copy");
  const [dragging, setDragging] = useState(false);
  const canTransfer = source && !project && !trash;
  const needle = search.trim().toLowerCase();
  const matches = needle ? [
    source && { name: "Guide.txt", path: "Downloads" }, project && { name: project, path: "My Projects" },
  ].flatMap(item => item && item.name.toLowerCase().includes(needle) ? [`${item.name} · ${item.path}`] : []) : [];
  function perform(action: FileAction) {
    setPreview(false);
    if (action === "Copy" || action === "Move") {
      if (!canTransfer) return;
      setProject("Guide.txt");
      if (action === "Move") setSource(false);
      setNotice(action === "Copy" ? "One file in each folder. The original stayed in Downloads." : "One file in My Projects. It left Downloads.");
    } else if (action === "Rename") {
      if (!rename.trim() || !/^[a-z0-9 _-]+$/i.test(rename.trim())) return;
      setProject(rename.trim() + ".txt");
      setRename("");
      setNotice("Only the name of the file in My Projects changed. Open it to verify the contents.");
    } else if (action === "Delete") {
      setTrash(project); setProject(""); setNotice("The file from My Projects went to Trash.");
    } else {
      setProject(trash); setTrash(""); setNotice("The file returned to its previous folder.");
    }
  }
  return (
    <div className="cf-lab cf-unit-lab">
      <h3>Protect the exhibition guide</h3>
      <p>Use Copy first. Rename, delete and restore that copy, then reset to the same starting state before testing Move.</p>
    <div className="cf-actions">
      <button type="button" disabled={!canTransfer} onClick={() => perform("Copy")}>Copy to My Projects</button>
      <button type="button" disabled={!canTransfer} onClick={() => perform("Move")}>Move to My Projects</button>
      <button type="button" onClick={() => {
        setSource(true); setProject(""); setTrash(""); setSearch(""); setRename(""); setPreview(false); setDropAction("Copy");
        setNotice("Back to one file in Downloads.");
      }}>Reset trial</button>
    </div>
      <div className="cf-actions" role="group" aria-label="Choose the file drag action">
        <span>Drag action</span>
        {(["Copy", "Move"] as const).map(action => <button type="button" key={action}
          aria-pressed={dropAction === action} onClick={() => setDropAction(action)}>{action}</button>)}
      </div>
      <div className="cf-file-count" aria-live="polite">
        <strong>{Number(source) + Number(Boolean(project))} in your folders</strong>
        <span>{Number(Boolean(trash))} in Trash</span>
      </div>
      <div className="cf-folders cf-file-zones">
        <div data-zone="source"><h4>Downloads</h4>{source ? <div className="cf-token cf-folder-token" draggable={canTransfer}
          onDragStart={event => {
            event.dataTransfer.setData("text/plain", "Guide.txt");
            event.dataTransfer.effectAllowed = dropAction === "Copy" ? "copy" : "move";
            setDragging(true);
          }} onDragEnd={() => setDragging(false)}>Guide.txt</div> : <p>Empty</p>}</div>
        <div data-zone="destination" aria-label="My Projects drop zone" data-drop-open={dragging}
          onDragOver={event => { if (!dragging) return; event.preventDefault(); event.dataTransfer.dropEffect = dropAction === "Copy" ? "copy" : "move"; }}
          onDrop={event => {
            if (!dragging) return;
            event.preventDefault();
            if (event.dataTransfer.getData("text/plain") === "Guide.txt") perform(dropAction);
            setDragging(false);
          }}><h4>My Projects</h4>{project ? <span className="cf-folder-token" key={project}>{project}</span>
            : <p>{dragging ? "Drop Guide.txt here" : "Empty"}</p>}</div>
        <div data-zone="trash"><h4>Trash</h4>{trash ? <span className="cf-folder-token">{trash}</span> : <p>Empty</p>}</div>
      </div>
      <div className="cf-actions">
        {project && <label className="cf-field">New name before .txt
          <input value={rename} onChange={event => setRename(event.target.value)} maxLength={38} placeholder="Guide-draft" />
        </label>}
        <button type="button" disabled={!project || !/^[a-z0-9 _-]+$/i.test(rename.trim())} onClick={() => perform("Rename")}>Rename project file</button>
        <button type="button" disabled={!project} onClick={() => setPreview(!preview)}>{preview ? "Close preview" : "Open project file"}</button>
        <button type="button" disabled={!project} onClick={() => perform("Delete")}>Delete project file</button>
        <button type="button" disabled={!trash} onClick={() => perform("Restore")}>Restore</button>
      </div>
      {preview && project && <p className="cf-result">{project} · Start the tour at the blue planet display.</p>}
      <label className="cf-field">Search both folders by filename
        <input value={search} onChange={event => setSearch(event.target.value)} maxLength={60} />
      </label>
      {needle && <p className="cf-result" role="status">{matches.join(" · ") || "No matching filename in Downloads or My Projects."}</p>}
      <p className="cf-result" role="status">{notice}</p>
    </div>
  );
}

const cardName = "MoonObserverCard.webp";
const cardPath = "/course/unit-one/" + cardName;

function BrowserLab() {
  const [tab, setTab] = useLabState("browser-tab", "Lesson");
  const [resourceOpen, setResourceOpen] = useLabState("browser-resource-open", false);
  const [location, setLocation] = useLabState<"Website" | "Downloads" | "My Projects">("browser-location-v2", "Website");
  const [source, setSource] = useLabState<"lesson" | "other" | null>("browser-resource-source", null);
  const [open, setOpen] = useLabState<"Website" | "Downloads" | "My Projects" | null>("browser-file-preview", null);
  const [uploaded, setUploaded] = useLabState("browser-mock-upload", false);
  const viewingResource = resourceOpen && tab === "Resource page";
  return (
    <div className="cf-lab">
      <h3>Download, close the tab and reopen the card</h3>
      <div className="cf-window cf-unit-window">
        <div className="cf-actions" role="group" aria-label="Practice browser tabs">
          <button type="button" aria-pressed={!viewingResource} onClick={() => { setTab("Lesson"); if (open === "Website") setOpen(null); }}>Lesson</button>
          <button type="button" aria-pressed={viewingResource} onClick={() => { setResourceOpen(true); setTab("Resource page"); }}>Resource page</button>
          {resourceOpen && <button type="button" onClick={() => {
            setResourceOpen(false); setTab("Lesson"); if (open === "Website") setOpen(null);
          }}>Close resource tab</button>}
        </div>
        <p className="cf-result">Address bar · classroom.example/{viewingResource ? "resources" : "lesson"}</p>
        {!viewingResource && <p>Open the resource tab to compare the expected class link with an unexpected offer.</p>}
        {viewingResource && <>
          <p>Teacher’s expected resource: classroom.example/resources · {cardName}</p>
          <div className="cf-actions" role="group" aria-label="Choose the expected download source">
            <button type="button" aria-pressed={source === "lesson"} onClick={() => setSource("lesson")}>Class resources · Moon card</button>
            <button type="button" aria-pressed={source === "other"} onClick={() => setSource("other")}>Unfamiliar offer · Installer</button>
            <button type="button" disabled={source !== "lesson"} onClick={() => setOpen("Website")}>Preview website card</button>
            <button type="button" className="cf-play-action" disabled={source !== "lesson" || location !== "Website"}
              onClick={() => { setLocation("Downloads"); setOpen(null); }}>Download in the model</button>
          </div>
          {source === "other" && <p role="status">Pause. The source and file differ from the teacher’s instructions.</p>}
        </>}
      </div>
      <div className="cf-folders cf-file-zones">
        <div><h4>Website</h4><span className="cf-folder-token">{cardName}</span></div>
        {(["Downloads", "My Projects"] as const).map(folder => <div key={folder}>
          <h4>{folder}</h4>{location === folder ? <>
            <span className="cf-folder-token">{cardName}</span>
            <button type="button" onClick={() => setOpen(folder)}>Open from {folder}</button>
            {folder === "Downloads" && <button type="button" onClick={() => { setLocation("My Projects"); setOpen(null); }}>Move to My Projects</button>}
          </> : <p>Empty</p>}
        </div>)}
      </div>
      {open && <figure className="cf-browser-card">
        <Image src={cardPath} width={700} height={430} alt="Moon Observer Card with a practice moon observation" />
        <figcaption>{open === "Website" ? "Website resource" : `Local copy opened from ${open}`} · {cardName}</figcaption>
      </figure>}
      <p className="cf-result" role="status">{location === "Website" ? "Choose the expected resource before downloading." : `The site still has the original. Your separate copy is in ${location}.`}</p>
      {location !== "Website" && <details className="cf-lab-extra">
        <summary>Try Upload in the model</summary>
        <button type="button" onClick={() => setUploaded(true)}>Send the local card to the practice class folder</button>
        {uploaded && <p role="status">Device → practice class folder. Your local copy stayed on the device. This activity simulates a transfer.</p>}
      </details>}
      <a href={cardPath} download={cardName} className="cf-link">Download the practice card to your computer ↓</a>
    </div>
  );
}

export function FoundationsLab({ lab, demonstration = false }: { lab: FoundationLesson["lab"]; demonstration?: boolean }) {
  switch (lab) {
    case "hardware": return <HardwareStation />;
    case "io": return <InputJourney />;
    case "controls": return <ControlsLab />;
    case "software": return <SoftwareLab demonstration={demonstration} />;
    case "desktop": return <DesktopLab />;
    case "save": return <FilePathsLab />;
    case "manage": return <FileLab />;
    case "memory": return <MemoryLab />;
    case "browser": return <BrowserLab />;
    case "mission": return <MuseumMission demonstration={demonstration} />;
  }
}

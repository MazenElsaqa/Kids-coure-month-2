"use client";

import { useEffect, useState } from "react";
import { LearningTrack } from "./LearningTrack";
import { useLabState } from "./learningState";
import type { FoundationLesson } from "@/data/foundations";
import { Photo } from "./Photo";
import { HardwareStation, FilePathsLab, MemoryLab, MuseumMission, SoftwareLab } from "./UnitOneLabs";

const devices = [
  { name: "Keyboard", photo: "unit1-io-keyboard", role: "Input", task: "Send a key press to a writing app.", detail: "The keyboard sends the key action. The app decides what it means." },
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
        <p className="cf-kicker">Device {index + 1} / {devices.length}</p>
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
  const running = playing && step >= 0 && step < 2;
  const [prediction, setPrediction] = useLabState<"New line" | "Answer 10" | null>("input-prediction", null);
  const actual = app === "Writer" ? "New line" : "Answer 10";

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setStep(step + 1);
      if (step === 1) setPlaying(false);
    }, 800);
    return () => window.clearTimeout(timer);
  }, [running, step, setStep]);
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
              onClick={() => { setPlaying(false); setPrediction(null); setApp(name); setStep(-1); }}>{name}</button>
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
      <div className="cf-signal-stage" data-step={step} aria-label="Keyboard, computer and screen">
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
          <button type="button" disabled={running || step === 2} onClick={() => { setPlaying(false); setStep(step + 1); }}>
            {step < 0 ? "Press Enter" : "Next step"}
          </button>
          <button type="button" className="cf-play-action" disabled={running} onClick={() => { setStep(0); setPlaying(true); }}>
            {running ? "Signal travelling…" : "Play the whole signal"}
          </button>
          <button type="button" disabled={step < 0} onClick={() => { setPlaying(false); setPrediction(null); setStep(-1); }}>Try again</button>
        </div>
        <p className="cf-result" role="status">{step < 0 ? "Predict the output before pressing Enter." : lines[step]}
          {step === 2 && prediction && (prediction === actual ? " Your prediction matched." : ` You predicted “${prediction}”. Switch apps to find when that happens.`)}
        </p>
      </div>
      <details className="cf-model-note">
        <summary>What does the glow mean?</summary>
        <p>The glow shows the direction the signal travels. A real wired keyboard sends a pattern of electrical signals. The model slows the journey down so you can follow it.</p>
      </details>
    </div>
  );
}

function ControlsLab() {
  const [value, setValue] = useLabState("orbit-draft-v2", "Orbit Mseum");
  const [title, fact = ""] = value.split("\n");
  const ready = title === "Orbit Museum" && fact.trim().length >= 4;
  const [placed, setPlaced] = useLabState("controls-file", false);
  return (
    <div className="cf-lab">
      <h3>Repair the museum draft</h3>
    <p>Use your pointer or Tab to reach the editor. Add the missing u in Museum, press Enter after the full title, and write one fact on the second line.</p>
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
      <label className="cf-field">Exhibition draft
        <textarea value={value} onChange={event => setValue(event.target.value)} rows={3} />
      </label>
      <p className="cf-result" role="status">{placed ? "The file is in the folder." : "The file is outside the folder."} {ready ? "Draft check passed: title corrected and a fact added." : title === "Orbit Museum"
      ? "Title corrected. Add one fact on a new line." : "Correct the title to Orbit Museum."}</p>
    </div>
  );
}

function DesktopLab() {
  const [app, setApp] = useLabState<"Writer" | "Calculator">("desktop-app", "Writer");
  const [visible, setVisible] = useLabState("desktop-visible", true);
  const [sizes, setSizes] = useLabState<Record<string, boolean>>("desktop-window-sizes", {});
  const [closed, setClosed] = useLabState<Record<string, boolean>>("desktop-closed", {});
  const large = Boolean(sizes[app]);
  const [work, setWork] = useLabState("desktop-document", "");
  return (
    <div className="cf-lab">
      <h3>Work with two windows</h3>
      <div className="cf-desktop">
        {visible && <div key={app} className="cf-window cf-desktop-demo cf-window-enter" data-large={large}>
          <div className="cf-window-bar">
            <strong>{app}</strong><div className="cf-actions">
              <button type="button" onClick={() => setVisible(false)}>Minimize</button>
              <button type="button" onClick={() => setSizes(previous => ({ ...previous, [app]: !large }))}>{large ? "Restore size" : "Maximize"}</button>
              <button type="button" onClick={() => {
                if (app === "Writer" && work && !window.confirm("Close this practice note and discard the draft?")) return;
                if (app === "Writer") setWork("");
                setClosed(previous => ({ ...previous, [app]: true }));
                setSizes(previous => ({ ...previous, [app]: false }));
                setVisible(false);
              }}>Close window</button>
            </div>
          </div>
          {app === "Writer" ? <label className="cf-field">Write a line before switching
            <input value={work} onChange={event => setWork(event.target.value)} />
          </label> : <p className="cf-calculation">7 + 3 = 10</p>}
        </div>}
        {!visible && !closed[app] && <div className="cf-minimize-ghost" aria-hidden="true">{app} ↓</div>}
      </div>
      <div className="cf-actions cf-taskbar" aria-label="Practice taskbar">
        {(["Writer", "Calculator"] as const).map(name => <button key={name} type="button" aria-pressed={visible && app === name}
          onClick={() => { setApp(name); setVisible(true); setClosed(previous => ({ ...previous, [name]: false })); }}>{name}</button>)}
      </div>
      <p role="status" className="cf-result">{visible ? `${app} is the active window.` : closed[app] ? `${app} is closed. Choose it to open a new window.` : `${app} is minimized. Use the taskbar to bring it back.`}</p>
    </div>
  );
}

type FileAction = "Copy" | "Move" | "Rename" | "Delete" | "Restore";

function FileLab() {
  const [source, setSource] = useLabState("exhibit-files-source", true);
  const [project, setProject] = useLabState("exhibit-files-project", "");
  const [trash, setTrash] = useLabState("exhibit-files-trash", "");
  const [notice, setNotice] = useLabState("exhibit-files-notice", "Start with one file in Downloads.");
  const [search, setSearch] = useLabState("exhibit-files-search", "");
  const [dropAction, setDropAction] = useLabState<"Copy" | "Move">("exhibit-file-drop-action", "Copy");
  const [dragging, setDragging] = useState(false);
  const canTransfer = source && !project && !trash;
  const needle = search.trim().toLowerCase();
  const matches = needle ? [
    source && "Guide.txt · Downloads", project && `${project} · My Projects`,
  ].filter((item): item is string => Boolean(item && item.toLowerCase().includes(needle))) : [];
  function perform(action: FileAction) {
    if (action === "Copy" || action === "Move") {
      if (!canTransfer) return;
      setProject("Guide.txt");
      if (action === "Move") setSource(false);
      setNotice(action === "Copy" ? "One file in each folder. The original stayed in Downloads." : "One file in My Projects. It left Downloads.");
    } else if (action === "Rename") {
      setProject("Guide-draft.txt");
      setNotice("Only the name of the file in My Projects changed.");
    } else if (action === "Delete") {
      setTrash(project); setProject(""); setNotice("The file from My Projects went to Trash.");
    } else {
      setProject(trash); setTrash(""); setNotice("The file returned to its previous folder.");
    }
  }
  return (
    <div className="cf-lab cf-unit-lab">
      <h3>Protect the exhibition guide</h3>
      <p>Keep Guide.txt in Downloads while preparing an editable copy. Rename the practice copy, search for it, and try Trash and Restore.</p>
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
        <button type="button" disabled={!canTransfer} onClick={() => perform("Copy")}>Copy to My Projects</button>
        <button type="button" disabled={!canTransfer} onClick={() => perform("Move")}>Move to My Projects</button>
        <button type="button" disabled={project !== "Guide.txt"} onClick={() => perform("Rename")}>Rename project file</button>
        <button type="button" disabled={!project} onClick={() => perform("Delete")}>Delete project file</button>
        <button type="button" disabled={!trash} onClick={() => perform("Restore")}>Restore</button>
        <button type="button" onClick={() => { setSource(true); setProject(""); setTrash(""); setSearch(""); setNotice("Back to one file in Downloads."); }}>Reset</button>
      </div>
      <label className="cf-field">Search both folders by filename
        <input value={search} onChange={event => setSearch(event.target.value)} maxLength={60} />
      </label>
      {needle && <p className="cf-result" role="status">{matches.join(" · ") || "No matching filename in Downloads or My Projects."}</p>}
      <p className="cf-result" role="status">{notice}</p>
    </div>
  );
}

function BrowserLab() {
  const [tab, setTab] = useLabState("browser-tab", "Lesson");
  const [location, setLocation] = useLabState<"Website" | "Downloads" | "My Projects">("browser-location-v2", "Website");
  const [checked, setChecked] = useLabState("browser-verified-v2", false);
  return (
    <div className="cf-lab">
      <h3>Follow the download</h3>
      <p>Open the resource tab and check the approved file name before downloading.</p>
      <div className="cf-window">
        <div className="cf-actions" aria-label="Practice browser tabs">
          {["Lesson", "Resource page"].map(name => <button type="button" aria-pressed={name === tab} key={name} onClick={() => setTab(name)}>{name}</button>)}
        </div>
        <p className="cf-result">Address bar · classroom.example/{tab === "Lesson" ? "lesson" : "resources"}</p>
        {tab === "Resource page" && <>
          <p>Resource: MoonObserverCard.webp</p>
          <label><input type="checkbox" checked={checked} onChange={event => setChecked(event.target.checked)} /> This is the expected practice file</label>
          <div className="cf-actions">
            <button type="button" disabled={!checked || location !== "Website"} onClick={() => setLocation("Downloads")}>Download in the model</button>
          </div>
        </>}
      </div>
      <LearningTrack stages={["Website", "Downloads", "My Projects"]} active={["Website", "Downloads", "My Projects"].indexOf(location)} token="File" />
      <div className="cf-folders cf-file-zones">
        <div><h4>Downloads</h4>{location === "Downloads" ? <span className="cf-folder-token">MoonObserverCard.webp</span> : <p>Empty</p>}
          {location === "Downloads" && <button type="button" onClick={() => setLocation("My Projects")}>Move to My Projects</button>}
        </div>
        <div><h4>My Projects</h4>{location === "My Projects" ? <span className="cf-folder-token">MoonObserverCard.webp</span> : <p>Empty</p>}</div>
      </div>
      <p className="cf-result" role="status">{location === "Website" ? "Find the download button by switching tabs." : `The downloaded file is in ${location}.`}</p>
      <a href="/course/unit-one/MoonObserverCard.webp" download="MoonObserverCard.webp" className="cf-link">Download the practice card to your computer ↓</a>
    </div>
  );
}

export function FoundationsLab({ lab, demonstration = false }: { lab: FoundationLesson["lab"]; demonstration?: boolean }) {
  switch (lab) {
    case "hardware": return <HardwareStation />;
    case "io": return demonstration ? <InputJourney /> : <><DeviceExplorer mode="practice" /><InputJourney /></>;
    case "controls": return <ControlsLab />;
    case "software": return <SoftwareLab demonstration={demonstration} />;
    case "desktop": return <DesktopLab />;
    case "save": return <FilePathsLab />;
    case "manage": return <FileLab />;
    case "memory": return <MemoryLab />;
    case "browser": return <BrowserLab />;
    case "mission": return <MuseumMission />;
  }
}

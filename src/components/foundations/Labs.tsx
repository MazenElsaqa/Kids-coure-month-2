"use client";

import { useLabState } from "./learningState";
import Link from "next/link";
import type { FoundationLesson, Question } from "@/data/foundations";
import { Photo } from "./Photo";

const devices = [
  { name: "Keyboard", photo: "keyboard", role: "Input", task: "Send a key press to a writing app.", detail: "The keyboard sends the key action. The app decides what it means." },
  { name: "Mouse", photo: "mouse", role: "Input", task: "Move the pointer to select a file.", detail: "Movement and button presses go into the computer." },
  { name: "Trackpad", photo: "trackpad", role: "Input", task: "Move a finger to control the pointer.", detail: "The trackpad detects movement and sends it to the computer." },
  { name: "Microphone", photo: "microphone", role: "Input", task: "Record a voice for a story.", detail: "The microphone captures incoming sound for an app to use." },
  { name: "Webcam", photo: "webcam", role: "Input", task: "Capture your picture for a video call.", detail: "The camera supplies images to the computer." },
  { name: "Game controller", photo: "gamepad", role: "Input", task: "Press a button to steer a character.", detail: "The button sends input. Some controllers also produce vibration in a different task." },
  { name: "Scanner", photo: "scanner", role: "Input", task: "Bring a paper drawing into a drawing app.", detail: "Scanning sends a digital image of the paper into the computer." },
  { name: "Monitor", photo: "monitor", role: "Output", task: "Show a result on a regular display.", detail: "The display carries the computer's result out as a visible image." },
  { name: "Headphones", photo: "headphones", role: "Output", task: "Play sound through headphones.", detail: "The headphones produce sound you can hear. A separate headset microphone would collect input." },
  { name: "Printer", photo: "printer", role: "Output", task: "Print your work on paper.", detail: "Printing sends the result out onto paper. This model can also scan in a separate task." },
  { name: "Touchscreen", photo: "touchscreen", role: "Both", task: "Touch a button and see the display change.", detail: "Touch supplies input; the display sends out an image." },
  { name: "Speakers", photo: "speakers", role: "Output", task: "Play music for the class to hear.", detail: "Speakers turn the computer’s audio signal into sound in the room." },
  { name: "All-in-one printer and scanner", photo: "printer", role: "Both", task: "Scan a paper drawing, then print the edited version.", detail: "Scanning supplies input; printing provides output." },
] as const;

export function DeviceExplorer({ mode }: { mode: "hardware" | "guide" | "practice" }) {
  const visible = mode === "hardware" ? [devices[0], devices[1], devices[2], devices[3], devices[4], devices[7], devices[8], devices[9]] : devices;
  const [index, setIndex] = useLabState("device-index-" + mode, 0);
  const [choice, setChoice] = useLabState<string | undefined>("device-choice-" + mode, undefined);
  const current = visible[index];
  return (
    <div className="cf-device">
      <Photo name={current.photo} label={current.name} />
      <div>
        <p className="cf-kicker">Device {index + 1} / {visible.length}</p>
        <h3>{current.name}</h3>
        <p>{current.task}</p>
        {mode === "practice" ? <>
          <div className="cf-actions" aria-label="Device role">
            {["Input", "Output", "Both"].map(role => (
              <button key={role} type="button" aria-pressed={choice === role} onClick={() => setChoice(role)}>{role}</button>
            ))}
          </div>
          <p className="cf-result" role="status">{choice
            ? `${choice === current.role ? "Correct." : `Think again: in this task it is ${current.role.toLowerCase()}.`} ${current.detail}`
            : "Classify the device by what it does in this task."}</p>
        </> : <p className="cf-result">{mode === "guide" && <strong>{current.role} · </strong>}{current.detail}</p>}
        <div className="cf-actions">
          <button type="button" onClick={() => { setIndex(index - 1); setChoice(undefined); }} disabled={index === 0}>Previous device</button>
          <button type="button" onClick={() => { setIndex(index + 1); setChoice(undefined); }} disabled={index === visible.length - 1}>Next device</button>
        </div>
      </div>
    </div>
  );
}

function InputJourney() {
  const [app, setApp] = useLabState<"Writer" | "Calculator">("input-app", "Writer");
  const [step, setStep] = useLabState("input-step", -1);
  const lines = app === "Writer"
    ? ["The keyboard sends Enter.", "The app follows its newline instruction.", "The cursor moves to a new line."]
    : ["The keyboard sends Enter.", "The app calculates 7 + 3.", "The screen shows 10."];
  return (
    <div className="cf-lab">
      <h3>Same key, two results</h3>
      <div className="cf-actions">
        {(["Writer", "Calculator"] as const).map(name => (
          <button key={name} type="button" aria-pressed={name === app} onClick={() => { setApp(name); setStep(-1); }}>{name}</button>
        ))}
      </div>
      <ol className="cf-flow">
        {["Input", "Processing", "Output"].map((name, i) => <li key={name} data-active={i === step}>
          <strong>{name}</strong><span>{i <= step ? lines[i] : "Waiting"}</span>
        </li>)}
      </ol>
      <div className="cf-actions">
        <button type="button" disabled={step === 2} onClick={() => setStep(step + 1)}>{step < 0 ? "Press Enter" : "Next step"}</button>
        <button type="button" disabled={step < 0} onClick={() => setStep(-1)}>Try again</button>
      </div>
      <p className="cf-result" role="status">{step < 0 ? "Predict the output before pressing Enter." : lines[step]}</p>
    </div>
  );
}

function ControlsLab() {
  const [value, setValue] = useLabState("controls-text", "");
  const [placed, setPlaced] = useLabState("controls-file", false);
  return (
    <div className="cf-lab">
      <h3>Practise pointing and typing</h3>
      <div className="cf-actions">
        <div className="cf-token" draggable={!placed} onDragStart={event => event.dataTransfer.setData("text/plain", "Practice file")}>
          {placed ? "File moved" : "Drag Practice file"}
        </div>
        <div className="cf-drop" onDragOver={event => event.preventDefault()} onDrop={event => {
          event.preventDefault();
          if (event.dataTransfer.getData("text/plain") === "Practice file") setPlaced(true);
        }}>{placed ? "Folder: Practice file" : "Drop in folder"}</div>
        <button type="button" onClick={() => setPlaced(!placed)}>{placed ? "Reset file" : "Move file with a button"}</button>
      </div>
      <label className="cf-field">Type Planet, press Enter, and write a second line
        <textarea value={value} onChange={event => setValue(event.target.value)} rows={3} />
      </label>
      <p className="cf-result" role="status">{placed ? "The file is in the folder." : "The file is outside the folder."} Lines typed: {value ? value.split("\n").length : 0}.</p>
    </div>
  );
}

function DesktopLab() {
  const [app, setApp] = useLabState<"Writer" | "Calculator">("desktop-app", "Writer");
  const [visible, setVisible] = useLabState("desktop-visible", true);
  const [large, setLarge] = useLabState("desktop-size", false);
  const [work, setWork] = useLabState("desktop-document", "");
  return (
    <div className="cf-lab">
      <h3>Work with two windows</h3>
      <div className="cf-desktop">
        {visible && <div className="cf-window" data-large={large}>
          <div className="cf-window-bar">
            <strong>{app}</strong><div className="cf-actions">
              <button type="button" onClick={() => setVisible(false)}>Minimize</button>
              <button type="button" onClick={() => setLarge(!large)}>{large ? "Restore size" : "Maximize"}</button>
            </div>
          </div>
          {app === "Writer" ? <label className="cf-field">Write a line before switching
            <input value={work} onChange={event => setWork(event.target.value)} />
          </label> : <p className="cf-calculation">7 + 3 = 10</p>}
        </div>}
      </div>
      <div className="cf-actions cf-taskbar" aria-label="Practice taskbar">
        {(["Writer", "Calculator"] as const).map(name => <button key={name} type="button" aria-pressed={visible && app === name}
          onClick={() => { setApp(name); setVisible(true); }}>{name}</button>)}
      </div>
      <p role="status" className="cf-result">{visible ? `${app} is the active window.` : `${app} is minimized. Use the taskbar to bring it back.`}</p>
    </div>
  );
}

function SavingLab({ memory }: { memory: boolean }) {
  const [hasFolder, setHasFolder] = useLabState("saving-folder", memory);
  const [isOpen, setIsOpen] = useLabState("saving-open", true);
  const [draft, setDraft] = useLabState("saving-draft", "Blue");
  const [saved, setSaved] = useLabState("saving-saved", memory ? "Blue" : "");
  const [notice, setNotice] = useLabState("saving-notice", memory ? "Blue is saved. Make an edit and predict what happens." : "Create the destination folder first.");
  return (
    <div className="cf-lab">
      <h3>{memory ? "Compare RAM and storage" : "Save and find Planet.png"}</h3>
      <div className="cf-folders">
        <div><h4>{memory ? "Working memory" : "Drawing app"}</h4>
          <p>{isOpen ? `${draft} planet` : "Window closed"}</p>
          {isOpen && <div className="cf-actions">
            <button type="button" onClick={() => setDraft(draft === "Blue" ? "Pink" : "Blue")}>Change colour</button>
            <button type="button" disabled={!hasFolder} onClick={() => {
              setSaved(draft); setNotice(`Saved the ${draft.toLowerCase()} version in My Projects → Pictures.`);
            }}>Save Planet.png</button>
            <button type="button" onClick={() => { setIsOpen(false); setNotice("Closed the app without saving any further changes."); }}>Close without saving</button>
          </div>}
          {!isOpen && !saved && <button type="button" onClick={() => { setDraft("Blue"); setIsOpen(true); }}>Start a new drawing</button>}
        </div>
        <div><h4>{memory ? "Storage" : "File manager"}</h4>
          {hasFolder ? <p>My Projects → Pictures</p> : <button type="button" onClick={() => {
            setHasFolder(true); setNotice("My Projects → Pictures is ready.");
          }}>Create Pictures folder</button>}
          {saved && <button type="button" onClick={() => { setDraft(saved); setIsOpen(true); setNotice(`Reopened the ${saved.toLowerCase()} saved version.`); }}>{saved} Planet.png · Reopen</button>}
        </div>
      </div>
      <p className="cf-result" role="status">{notice}</p>
    </div>
  );
}

type FileAction = "Copy" | "Move" | "Rename" | "Delete" | "Restore";

function FileLab() {
  const [source, setSource] = useLabState("files-source", true);
  const [project, setProject] = useLabState("files-project", "");
  const [trash, setTrash] = useLabState("files-trash", "");
  const [notice, setNotice] = useLabState("files-notice", "Start with one file in Downloads.");
  function perform(action: FileAction) {
    if (action === "Copy" || action === "Move") {
      setProject("Planet.png");
      if (action === "Move") setSource(false);
      setNotice(action === "Copy" ? "One file in each folder. The original stayed in Downloads." : "One file in My Projects. It left Downloads.");
    } else if (action === "Rename") {
      setProject("Planet-draft.png");
      setNotice("Only the name of the file in My Projects changed.");
    } else if (action === "Delete") {
      setTrash(project); setProject(""); setNotice("The file from My Projects went to Trash.");
    } else {
      setProject(trash); setTrash(""); setNotice("The file returned to its previous folder.");
    }
  }
  return (
    <div className="cf-lab">
      <h3>Where will the file be?</h3>
      <div className="cf-folders">
        <div><h4>Downloads</h4><p>{source ? "Planet.png" : "Empty"}</p></div>
        <div><h4>My Projects</h4><p>{project || "Empty"}</p></div>
        <div><h4>Trash</h4><p>{trash || "Empty"}</p></div>
      </div>
      <div className="cf-actions">
        <button type="button" disabled={!source || !!project || !!trash} onClick={() => perform("Copy")}>Copy to My Projects</button>
        <button type="button" disabled={!source || !!project || !!trash} onClick={() => perform("Move")}>Move to My Projects</button>
        <button type="button" disabled={project !== "Planet.png"} onClick={() => perform("Rename")}>Rename project file</button>
        <button type="button" disabled={!project} onClick={() => perform("Delete")}>Delete project file</button>
        <button type="button" disabled={!trash} onClick={() => perform("Restore")}>Restore</button>
        <button type="button" onClick={() => { setSource(true); setProject(""); setTrash(""); setNotice("Back to one file in Downloads."); }}>Reset</button>
      </div>
      <p className="cf-result" role="status">{notice}</p>
    </div>
  );
}

function BrowserLab() {
  const [tab, setTab] = useLabState("browser-tab", "Lesson");
  const [location, setLocation] = useLabState<"Website" | "Downloads" | "My Projects">("browser-location", "Website");
  return (
    <div className="cf-lab">
      <h3>Follow the download</h3>
      <div className="cf-window">
        <div className="cf-actions" aria-label="Practice browser tabs">
          {["Lesson", "Resource page"].map(name => <button type="button" aria-pressed={name === tab} key={name} onClick={() => setTab(name)}>{name}</button>)}
        </div>
        <p className="cf-result">Address bar · classroom.example/{tab === "Lesson" ? "lesson" : "resources"}</p>
        {tab === "Resource page" && <button type="button" disabled={location !== "Website"} onClick={() => setLocation("Downloads")}>Download practice image</button>}
      </div>
      <div className="cf-folders">
        <div><h4>Downloads</h4><p>{location === "Downloads" ? "Planet.png" : "Empty"}</p>
          {location === "Downloads" && <button type="button" onClick={() => setLocation("My Projects")}>Move to My Projects</button>}
        </div>
        <div><h4>My Projects</h4><p>{location === "My Projects" ? "Planet.png" : "Empty"}</p></div>
      </div>
      <p className="cf-result" role="status">{location === "Website" ? "Find the download button by switching tabs." : `The downloaded file is in ${location}.`}</p>
      <Link href="/foundations/keyboard.webp" download="Keyboard.webp" className="cf-link">Download a real practice photograph ↓</Link>
    </div>
  );
}

const appMissions: Question[] = [
  ["You need to write a story. Which app fits?", ["Camera", "Writer", "Calculator"], 1, "A writing app lets you edit the story and manage paragraphs."],
  ["You want to visit a website.", ["Browser", "Writer", "Calculator"], 0, "A browser opens the page from its address."],
  ["You want to open a saved picture. Which one is the actual file?", ["The operating system", "The photo viewer app", "Planet.png"], 2, "The file contains the picture. The photo viewer opens and displays it."],
];
const workflowMissions: Question[] = [
  ["Start: make a picture called Planet.", ["Choose a drawing app", "Open the sound settings", "Delete a folder"], 0, "Pick the appropriate application before creating the work."],
  ["You need to find it after closing. What next?", ["Minimize and forget it", "Save it in My Projects → Space", "Close without saving"], 1, "Save with a known name and location before closing."],
  ["The app is closed. How do you verify your work?", ["Open Planet from its saved folder", "Open a new blank drawing", "Switch off the display"], 0, "Open the file by its path and compare what you see with the expected result."],
];

function DecisionLab({ missions }: { missions: Question[] }) {
  const [step, setStep] = useLabState("mission-step", 0);
  const [choice, setChoice] = useLabState<number | undefined>("mission-choice", undefined);
  const [prompt, options, answer, feedback] = missions[step];
  return (
    <div className="cf-lab">
      <p className="cf-kicker">Decision {step + 1} / {missions.length}</p>
      <h3>{prompt}</h3>
      <div className="cf-actions">{options.map((option, i) => (
        <button key={option} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}>{option}</button>
      ))}</div>
      <p className="cf-result" role="status">{choice === undefined ? "Pick the action and describe why it helps." : `${choice === answer ? "Correct." : "Think again."} ${feedback}`}</p>
      <button type="button" disabled={choice !== answer || step + 1 === missions.length} onClick={() => { setStep(step + 1); setChoice(undefined); }}>Next decision</button>
    </div>
  );
}

export function FoundationsLab({ lab }: { lab: FoundationLesson["lab"] }) {
  switch (lab) {
    case "hardware": return <DeviceExplorer mode="hardware" />;
    case "io": return <><DeviceExplorer mode="practice" /><InputJourney /></>;
    case "controls": return <ControlsLab />;
    case "software": return <DecisionLab missions={appMissions} />;
    case "desktop": return <DesktopLab />;
    case "save": return <SavingLab memory={false} />;
    case "manage": return <FileLab />;
    case "memory": return <SavingLab memory />;
    case "browser": return <BrowserLab />;
    case "mission": return <DecisionLab missions={workflowMissions} />;
  }
}

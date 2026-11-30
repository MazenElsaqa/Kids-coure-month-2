"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import type { firstLessons } from "@/data/firstUnit";

type Scene = (typeof firstLessons)[number]["scene"];

export function LessonLab({ scene }: { scene: Scene }) {
  switch (scene) {
    case "scratch": return <><ScratchLab /><ComputerParts /></>;
    case "desktop": return <DesktopLab />;
    case "files": return <FilesLab />;
    case "browser": return <BrowserLab />;
  }
}

const computerParts = [
  { name: "Screen", detail: "The screen shows the stage, the robot and its speech bubble." },
  { name: "Keyboard", detail: "The keyboard sends letters, numbers and actions when you press its keys." },
  { name: "Trackpad", detail: "The trackpad moves the pointer so you can choose a block or press the green flag." },
];

function ComputerParts() {
  const [part, setPart] = useState(0);
  return (
    <div className="fu-parts">
      <div className="fu-laptop">
        {computerParts.map((item, index) => (
          <button key={item.name} className="fu-part" aria-pressed={index === part} onClick={() => setPart(index)}>
            {item.name}
          </button>
        ))}
      </div>
      <div>
        <h3>Explore the computer</h3>
        <p>Pick a part to see how it helps you run a project.</p>
        <p className="fu-part-detail" role="status">{computerParts[part].detail}</p>
      </div>
    </div>
  );
}

function ScratchLab() {
  const [steps, setSteps] = useState(40);
  const [moved, setMoved] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  return (
    <div className="fu-simulator">
      <div className="fu-window-title"><i /><i /><i /><span>Scratch practice stage</span></div>
      <div className="fu-scratch-grid">
        <div className="fu-stage">
          <div className="fu-stage-orbit" />
          <div key={run} className="fu-robot" data-running={moved !== null} style={{ "--fu-robot-target": `${19 + (moved ?? 0) / 2}%` } as CSSProperties}>
            {moved !== null && <span className="fu-speech">Hello!</span>}
            <Image src="/lesson-files/first-robot.png" alt="Robot sprite" width={112} height={103} priority />
          </div>
        </div>
        <div className="fu-blocks" aria-label="Program blocks">
          <div className="fu-block fu-event">When green flag clicked</div>
          <label className="fu-block fu-move">Move <select value={steps} onChange={event => setSteps(Number(event.target.value))}><option>40</option><option>60</option><option>80</option></select> steps</label>
          <div className="fu-block fu-looks">Say “Hello!”</div>
          <button className="fu-button fu-green" onClick={() => { setMoved(steps); setRun(value => value + 1); }}>⚑ Run green flag</button>
          <button className="fu-button fu-quiet" onClick={() => setMoved(null)}>Reset stage</button>
        </div>
      </div>
      <p className="fu-status" role="status">{moved === null ? "Predict where the robot will go. Then run the flag." : `The robot moved ${moved} steps and said Hello.`}</p>
    </div>
  );
}

function DesktopLab() {
  const [windowState, setWindow] = useState<"closed" | "open" | "minimized">("closed");
  const [message, setMessage] = useState("");
  const [notice, setNotice] = useState("Open Scratch from the desktop.");
  function open() {
    setWindow("open");
    setNotice("Click the message box and type. Then try Minimize.");
  }
  return (
    <div className="fu-simulator">
      <div className="fu-window-title"><i /><i /><i /><span>Practice desktop</span></div>
      <div className="fu-desktop">
        <button className="fu-desktop-icon" onClick={open}><span aria-hidden="true">◆</span> Scratch</button>
        {windowState === "open" && (
          <div className="fu-app-window">
            <div className="fu-app-title"><strong>Scratch message</strong>
              <button className="fu-button fu-quiet fu-icon" aria-label="Minimize" onClick={() => {
                setWindow("minimized"); setNotice("Scratch is minimized. Use its taskbar button to restore it.");
              }}>−</button>
              <button className="fu-button fu-quiet fu-icon" aria-label="Close window" onClick={() => {
                setWindow("closed"); setMessage(""); setNotice("Practice window closed. Open Scratch to start again.");
              }}>×</button>
            </div>
            <label className="fu-message">Sprite message<input value={message} maxLength={40} onChange={event => setMessage(event.target.value)} placeholder="Type Go robot!" /></label>
          </div>
        )}
      </div>
      <div className="fu-taskbar">{windowState !== "closed" && <button className="fu-button fu-quiet" onClick={open}>Scratch taskbar button</button>}</div>
      <p className="fu-status" role="status">{notice}</p>
    </div>
  );
}

function FilesLab() {
  const [folder, setFolder] = useState(false);
  const [fileName, setFileName] = useState("Robot");
  const [badge, setBadge] = useState<"Blue" | "Pink">("Blue");
  const [isOpen, setOpen] = useState(true);
  const [savedFiles, setSavedFiles] = useState<Record<string, "Blue" | "Pink">>({});
  const hasFiles = Object.keys(savedFiles).length > 0;
  const [notice, setNotice] = useState("Create My Projects to get ready to save.");
  return (
    <div className="fu-simulator">
      <div className="fu-window-title"><i /><i /><i /><span>Practice file manager</span></div>
      <div className="fu-file-grid">
        <div className="fu-work">
          <h3>Open project</h3>
          {isOpen ? <>
            <label>Project name <span className="fu-file-name"><input maxLength={24} value={fileName} onChange={event => setFileName(event.target.value)} /> .sb3</span></label>
            <p><span className="fu-dot" data-color={badge} /> {badge} badge</p>
            <div className="fu-actions">
              <button className="fu-button fu-quiet" onClick={() => setBadge(badge === "Blue" ? "Pink" : "Blue")}>Change badge</button>
              <button className="fu-button" disabled={!folder || !fileName.trim()} onClick={() => {
                setSavedFiles({ ...savedFiles, [fileName.trim()]: badge });
                setNotice(`Saved ${fileName.trim()}.sb3 with a ${badge.toLowerCase()} badge in My Projects.`);
              }}>Save</button>
              <button className="fu-button fu-quiet" onClick={() => { setOpen(false); setNotice(hasFiles ? "Closed without saving. Open a saved copy from the folder." : "Closed without saving. No file was created."); }}>Close without saving</button>
            </div>
          </> : <p>Editor closed. {hasFiles ? "Click a saved file to reopen it." : "Start a fresh project to try again."} <button className="fu-button" onClick={() => { setOpen(true); setBadge("Blue"); setFileName("Robot"); }}>New project</button></p>}
        </div>
        <div className="fu-work">
          <h3>Saved files</h3>
          {folder ? <p>▰ My Projects</p> : <button className="fu-button" onClick={() => { setFolder(true); setNotice("My Projects is ready. Save the project to put a file in it."); }}>Create My Projects</button>}
          {Object.entries(savedFiles).map(([name, color]) => <button key={name} className="fu-button fu-quiet" onClick={() => {
            setBadge(color); setFileName(name); setOpen(true); setNotice(`Opened ${name}.sb3 with its saved ${color.toLowerCase()} badge.`);
          }}><span className="fu-dot" data-color={color} /> {name}.sb3</button>)}
        </div>
      </div>
      <p className="fu-status" role="status">{notice}</p>
    </div>
  );
}

function BrowserLab() {
  const [tab, setTab] = useState<"lesson" | "scratch">("lesson");
  const [location, setLocation] = useState<"website" | "downloads" | "projects">("website");
  const [showFolder, setShowFolder] = useState(false);
  const [notice, setNotice] = useState("Switch tabs, then download the starter from the lesson tab.");
  return (
    <div className="fu-simulator">
      <div className="fu-window-title"><i /><i /><i /><span>Practice browser and folders</span></div>
      <div className="fu-browser">
        <div className="fu-actions" aria-label="Practice browser tabs">
          <button className="fu-button fu-quiet" aria-pressed={tab === "lesson"} onClick={() => setTab("lesson")}>Lesson tab</button>
          <button className="fu-button fu-quiet" aria-pressed={tab === "scratch"} onClick={() => setTab("scratch")}>Scratch tab</button>
        </div>
        <div className="fu-address"><span>Address</span> {tab === "lesson" ? "classroom.example/starter" : "scratch.mit.edu/projects/editor/"}</div>
        {tab === "lesson" ? <button className="fu-button" disabled={location !== "website"} onClick={() => {
          setLocation("downloads"); setNotice("FirstRobot.sb3 arrived on your practice device. Open Downloads to find it.");
        }}>Download practice file</button> : <p>Scratch editor tab. Find the file on your device so you can open it here.</p>}
        <div className="fu-actions">
          <button className="fu-button fu-quiet" onClick={() => setShowFolder(!showFolder)} aria-expanded={showFolder}>Downloads</button>
          {showFolder && (location === "downloads"
            ? <><span>FirstRobot.sb3</span><button className="fu-button" onClick={() => {
              setLocation("projects"); setNotice("Moved FirstRobot.sb3 from Downloads into My Projects.");
            }}>Move to My Projects</button></>
            : <span>Downloads is empty.</span>)}
        </div>
        <div className="fu-actions">
          <strong>▰ My Projects</strong>
          {location === "projects" && <button className="fu-button fu-quiet" onClick={() => {
            setTab("scratch"); setNotice("Opened FirstRobot.sb3 in Scratch from My Projects.");
          }}>Open FirstRobot.sb3</button>}
        </div>
      </div>
      <p className="fu-status" role="status">{notice}</p>
    </div>
  );
}

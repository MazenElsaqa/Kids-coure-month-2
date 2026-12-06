"use client";

import { useState } from "react";

function PowerModel() {
  const [step, setStep] = useState(0);
  const messages = ["A drawing is open.", "The drawing is saved. Open the system menu.", "Choose Shut down in the system menu.", "The computer has finished shutting down."];
  return <section className="cf-concept-example" aria-label="Practice shutdown">
    <p className="cf-mini-screen" data-off={step === 3} role="status">{messages[step]}</p>
    <button type="button" onClick={() => setStep((step + 1) % 4)}>{["Save drawing", "Open system menu", "Shut down", "Start over"][step]}</button>
  </section>;
}

function EditModel({ selection }: { selection: boolean }) {
  const [step, setStep] = useState(0);
  return <section className="cf-concept-example" aria-label="Text editing close-up">
    <p className="cf-mini-screen" role="status">{selection
      ? <>{step === 1 ? <mark>blue</mark> : step === 2 ? "red" : "blue"} planet</>
      : <>Plane{step === 0 ? "t" : step === 1 ? "" : "s"}{step === 3 && <br />}<span className="cf-demo-caret" /></>}
    </p>
    <button type="button" onClick={() => setStep((step + 1) % (selection ? 3 : 4))}>
      {(selection ? ["Select blue", "Type red", "Undo"] : ["Backspace", "Type s", "Enter", "Start over"])[step]}
    </button>
  </section>;
}

function WindowTabModel() {
  const [app, setApp] = useState<"Browser" | "Writer">("Browser");
  const [tab, setTab] = useState("Lesson");
  return <section className="cf-concept-example" aria-label="Tabs inside the browser window">
    <div className="cf-actions" role="group" aria-label="Switch windows">
      {(["Browser", "Writer"] as const).map(name =>
        <button type="button" key={name} aria-pressed={app === name} onClick={() => setApp(name)}>{name} window</button>)}
    </div>
    {app === "Browser" && <div className="cf-actions" role="group" aria-label="Tabs inside Browser">
      {["Lesson", "Moon picture"].map(name => <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>{name} tab</button>)}
    </div>}
    <p className="cf-mini-screen" role="status">{app === "Browser" ? `Browser → ${tab} tab` : "Writer → Your note is open."}</p>
  </section>;
}

function FileExtensionModel() {
  const [extension, setExtension] = useState(".txt");
  return <section className="cf-concept-example" aria-label="File extension experiment">
    <p className="cf-mini-screen" role="status"><strong>Map{extension}</strong><br />Contents: Start at the blue planet display.</p>
    <button type="button" onClick={() => setExtension(extension === ".txt" ? ".png" : ".txt")}>
      Rename ending to {extension === ".txt" ? ".png" : ".txt"}
    </button>
    <p>Read the contents after renaming. A real picture needs image data.</p>
  </section>;
}

function CopyMoveModel() {
  const [action, setAction] = useState<"Copy" | "Move" | null>(null);
  return <section className="cf-concept-example" aria-label="Compare Copy and Move">
    <div className="cf-actions">
      {(["Copy", "Move"] as const).map(name =>
        <button type="button" key={name} aria-pressed={action === name} onClick={() => setAction(name)}>{name}</button>)}
      <button type="button" onClick={() => setAction(null)}>Reset</button>
    </div>
    <div className="cf-state-pair" aria-live="polite">
      <p><strong>Downloads</strong><br />{action === "Move" ? "Empty" : "Guide.txt"}</p>
      <p><strong>My Projects</strong><br />{action ? "Guide.txt" : "Empty"}</p>
    </div>
    <p>{action === "Copy" ? "Two copies now exist." : action === "Move" ? "One file, in a new place." : "Start with one file in Downloads."}</p>
  </section>;
}

function ColourSaveModel() {
  const [working, setWorking] = useState("Blue");
  const [saved, setSaved] = useState("Blue");
  return <section className="cf-concept-example" aria-label="Working and saved colour">
    <div className="cf-state-pair" aria-live="polite">
      <p data-colour={working}><strong>Screen and RAM</strong><br />{working}</p>
      <p data-colour={saved}><strong>Storage</strong><br />{saved}</p>
    </div>
    <div className="cf-actions">
      <button type="button" onClick={() => setWorking(working === "Blue" ? "Pink" : "Blue")}>Change colour</button>
      <button type="button" onClick={() => setSaved(working)}>Save</button>
      <button type="button" onClick={() => setWorking(saved)}>Discard edit and reopen</button>
    </div>
  </section>;
}

export function topicExperiment(lesson: number, topic: number) {
  if (lesson === 1 && topic === 5) return <PowerModel />;
  if (lesson === 2 && (topic === 3 || topic === 4)) return <EditModel selection={topic === 4} />;
  if (lesson === 5 && topic === 4) return <WindowTabModel />;
  if (lesson === 6 && topic === 2) return <FileExtensionModel />;
  if (lesson === 7 && topic <= 1) return <CopyMoveModel />;
  if (lesson === 8 && (topic === 3 || topic === 4)) return <ColourSaveModel />;
  return null;
}

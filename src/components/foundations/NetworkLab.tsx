"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { useLabState } from "./learningState";

function Flow({ nodes, run }: { nodes: string[]; run: number }) {
  return <ol key={run} className="nt-flow" aria-label="Signal route" data-running={run > 0}>
    {nodes.map((node, i) => <li key={node} style={{ animationDelay: `${i * 150}ms` }}>{node}</li>)}
  </ol>;
}

function Workbench({ controls, children, result }: { controls: ReactNode; children: ReactNode; result: string }) {
  return <div className="nt-lab">
    <div className="cf-actions nt-controls">{controls}</div>
    {children}
    <p className="nt-result" role="status">{result}</p>
  </div>;
}

function Local({ demo }: { demo: boolean }) {
  const [outside, setOutside] = useLabState(`network-outside:${demo}`, true);
  const [link, setLink] = useLabState<"Wi-Fi" | "Ethernet" | "Disconnected">(`network-link:${demo}`, "Wi-Fi");
  const [trial, setTrial] = useState({ task: "", count: 0 });
  const local = link !== "Disconnected";
  const printing = trial.task === "print";
  const nodes = ["Laptop", ...(local ? [link, "Classroom network"] : ["No local link"]),
    ...(local && trial.task ? printing ? ["Printer"] : ["Router", outside ? "Public website" : "Outside link down"] : [])];
  return <Workbench controls={<>
    <label className="cf-field">Laptop connection<select value={link} onChange={e => {setLink(e.target.value as typeof link); setTrial({ task: "", count: 0 });}}>
      <option>Wi-Fi</option><option>Ethernet</option><option>Disconnected</option>
    </select></label>
    <button type="button" aria-pressed={outside} onClick={() => {setOutside(!outside); setTrial({ task: "", count: 0 });}}>Outside internet {outside ? "on" : "off"}</button>
    <button type="button" onClick={() => setTrial({ task: "print", count: trial.count + 1 })}>Print locally</button>
    <button type="button" onClick={() => setTrial({ task: "web", count: trial.count + 1 })}>Open a fresh website</button>
  </>} result={!trial.task ? "Choose a task to send. The classroom printer is already connected." : !local ? "Stopped at the laptop. Reconnect it to the local network first."
    : printing ? "Printed. The drawing stayed on the classroom network." : outside ? "Website opened through the outside link." : "Wi-Fi or Ethernet still works locally. The fresh website needs the outside link."}>
    <Flow nodes={nodes} run={trial.count} />
  </Workbench>;
}

function Pairing({ demo }: { demo: boolean }) {
  const [paired, setPaired] = useLabState(`network-paired:${demo}`, false);
  const [output, setOutput] = useLabState(`network-output:${demo}`, "Laptop speaker");
  const [result, setResult] = useState("Class label: Lab Speaker · 42. Compare the whole label before pairing.");
  const [play, setPlay] = useState(0);
  return <Workbench controls={<>
    <button type="button" onClick={() => setResult("Pairing refused in this model. Lab Speaker · 24 does not match the class label 42.")}>Pair Lab Speaker · 24</button>
    <button type="button" aria-pressed={paired} onClick={() => {setPaired(true); setResult("Lab Speaker · 42 paired. The selected audio output stays the same until you change it.");}}>Pair Lab Speaker · 42</button>
    <label className="cf-field">Audio output<select value={output} onChange={e => { setOutput(e.target.value); setPlay(0); setResult("Output selected. Play the saved sound to test it."); }}>
      <option>Laptop speaker</option><option disabled={!paired}>Lab Speaker · 42</option>
    </select></label>
    <button type="button" onClick={() => {setPlay(play + 1); setResult(`Saved sound reached ${output}. Internet was not needed.`);}}>Play saved sound</button>
  </>} result={result}>
    <Flow nodes={["Saved sound", output === "Laptop speaker" ? "Built-in audio" : "Bluetooth radio", output]} run={play} />
    {play > 0 && <audio key={play} controls autoPlay src="/course/unit-two/beep.wav" aria-label="Simulated audio signal" />}
  </Workbench>;
}

const pieces = ["RAIN", "BOW"];
function Packets({ demo }: { demo: boolean }) {
  const [route, setRoute] = useLabState(`packet-route:${demo}`, "North router");
  const [north, setNorth] = useState(true);
  const [arrived, setArrived] = useState<number[]>([]);
  const [run, setRun] = useState(0);
  const [last, setLast] = useState("");
  const [failed, setFailed] = useState(false);
  function send(id: number) {
    const lost = route === "North router" && !north;
    setFailed(lost); setRun(run + 1); setLast(`Packet ${id + 1}`);
    if (!lost) setArrived(old => old.includes(id) ? old : [...old, id]);
  }
  return <Workbench controls={<>
    <button type="button" aria-pressed={north} onClick={() => setNorth(!north)}>North link {north ? "up" : "down"}</button>
    <label className="cf-field">Choose a route<select value={route} onChange={e => setRoute(e.target.value)}><option>North router</option><option>South router</option></select></label>
    {pieces.map((piece, i) => <button type="button" key={piece} onClick={() => send(i)}>Send packet {i + 1} · {piece}</button>)}
    <button type="button" onClick={() => { setArrived([]); setLast(""); setRun(0); setFailed(false); }}>Clear receiver</button>
  </>} result={failed ? `${last} did not reach the receiver. Try the other path and send that piece again.` :
    arrived.length === 2 ? "Reassembled in numbered order: RAINBOW." : `Waiting for ${pieces.map((_, i) => i).filter(i => !arrived.includes(i)).map(i => i + 1).join(" and ")}.`}>
    <Flow run={run} nodes={["Sender", route, ...(failed ? ["Link down"] : ["Receiver"])]} />
    <p>Arrival order <strong>{arrived.map(i => i + 1).join(" → ") || "–"}</strong></p>
    <div className="nt-slots">{pieces.map((p, i) => <div key={p}><small>Piece {i + 1}</small><strong>{arrived.includes(i) ? p : "Missing"}</strong></div>)}</div>
  </Workbench>;
}

function Web({ demo }: { demo: boolean }) {
  const [address, setAddress] = useLabState(`web-address:${demo}`, "");
  const [mode, setMode] = useState("Start");
  const [opened, setOpened] = useState("");
  const [matches, setMatches] = useState<string[]>([]);
  function search() {
    const terms = address.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) { setMode("Start"); return; }
    setMatches(["dinosaurs", "rocks"].filter(page => terms.every(term => `museum ${page}`.includes(term))));
    setMode("Results");
  }
  function direct() {
    const url = address.trim().toLowerCase();
    if (!/^(https:\/\/)?museum\.example\/(dinosaurs|rocks)$/.test(url)) { setMode("Unknown address"); return; }
    setOpened(url.split("/").at(-1) ?? "");
    setMode("Page");
  }
  return <Workbench controls={<>
    <label className="cf-field">Practice address or search words<input value={address} onChange={e => setAddress(e.target.value)} /></label>
    <button type="button" onClick={direct}>Open address</button>
    <button type="button" onClick={search}>Search practice index</button>
  </>} result={mode === "Page" ? `Opened museum.example/${opened}. The browser is showing a page on the museum site.`
    : mode === "Results" ? (matches.length ? `The index returned ${matches.length} result(s). Read the path and choose a page.` : "No matching pages. Try museum, dinosaurs or rocks.")
    : mode === "Unknown address" ? "This model only opens the two museum addresses. Check the host and path."
    : "Type museum.example/dinosaurs as an address, or search for ‘museum’ to compare the two routes."}>
    {mode === "Results" && <div className="cf-actions">{matches.map(page =>
      <button type="button" key={page} onClick={() => { setOpened(page); setAddress(`https://museum.example/${page}`); setMode("Page"); }}>museum.example/{page}</button>)}</div>}
    {mode === "Page" && <article className="nt-page"><small>Host · museum.example</small><h3>{opened === "rocks" ? "Rocks gallery" : "Dinosaur gallery"}</h3>
      <p>{opened === "rocks" ? "Granite is made of several minerals." : "Fossils help us learn about animals that lived long ago."}</p><small>Path · /{opened}</small></article>}
  </Workbench>;
}

function Request() {
  const [scenario, setScenario] = useState("Complete page");
  const [step, setStep] = useState(0);
  const stops = scenario === "Offline" ? ["Your browser", "No connection"]
    : scenario === "Missing page" ? ["Your browser", "Server · page request", "404 · page missing"]
    : ["Your browser", "Server · page request", "200 · HTML arrives", "Server · image request", scenario === "Missing image" ? "404 · image missing" : "200 · image arrives"];
  const result = ["Choose a case, then advance one event at a time.",
    scenario === "Offline" ? "The request did not reach the server. There is no HTTP response." : "Browser → server. The browser asked for the page.",
    scenario === "Missing page" ? "Server → browser. The server replied 404 for that path." : "Server → browser. The HTML arrived and the heading can appear.",
    "Browser → server. The HTML points to a separate image.",
    scenario === "Missing image" ? "Server → browser. The image returned 404. The page text still works." : "Server → browser. The image arrived and appears below the heading."][step];
  return <Workbench controls={<>
    <label className="cf-field">Test case<select value={scenario} onChange={e => {setScenario(e.target.value); setStep(0);}}>
      {["Complete page", "Missing image", "Missing page", "Offline"].map(v => <option key={v}>{v}</option>)}
    </select></label>
    <button type="button" disabled={step === stops.length - 1} onClick={() => setStep(step + 1)}>Next event</button>
    <button type="button" onClick={() => setStep(0)}>Run again</button>
  </>} result={result}>
    <Flow nodes={stops.slice(0, step + 1)} run={step} />
    {step >= 2 && (scenario === "Complete page" || scenario === "Missing image") && <article className="nt-page">
      <h3>Welcome to the museum</h3><p>The returned HTML provides this text.</p>
      {step === 4 && (scenario === "Missing image" ? <p>Picture unavailable</p> : <Image width={180} height={135} src="/foundations/network-first-server.webp" alt="The early web server in a museum" />)}
    </article>}
  </Workbench>;
}

function Sharing({ demo }: { demo: boolean }) {
  const [online, setOnline] = useLabState(`project-online:${demo}`, true);
  const [file, setFile] = useLabState(`project-file:${demo}`, "PracticePoster.png");
  const [target, setTarget] = useLabState(`project-target:${demo}`, "Class assignment");
  const [result, setResult] = useState("Everything here is simulated. Test the saved task and classroom upload separately.");
  const [run, setRun] = useState(0);
  const [upload, setUpload] = useState(false);
  const [sent, setSent] = useState(false);
  function release() {
    setRun(run + 1); setUpload(true);
    const allowed = file === "PracticePoster.png" && target === "Class assignment";
    setSent(allowed && online);
    setResult(!allowed ? "Stopped before sending. Use practice work and the teacher-approved destination." : !online
      ? "Upload paused because the classroom service cannot be reached. Your local copy is still available."
      : "Simulation complete. PracticePoster.png reached the classroom assignment.");
  }
  return <Workbench controls={<>
    <button type="button" aria-pressed={online} onClick={() => {setOnline(!online); setRun(0); setResult("Connection changed. Compare a local task with a new upload.");}}>Internet {online ? "on" : "off"}</button>
    <button type="button" onClick={() => {setUpload(false); setRun(run + 1); setResult("The saved project opened from the device.");}}>Open saved project</button>
    <label className="cf-field">File<select value={file} onChange={e => {setFile(e.target.value); setRun(0);}}><option>PracticePoster.png</option><option>PrivateInfo.txt</option></select></label>
    <label className="cf-field">Destination<select value={target} onChange={e => {setTarget(e.target.value); setRun(0);}}><option>Class assignment</option><option>Unknown public link</option></select></label>
    <button type="button" onClick={release}>Check and simulate upload</button>
  </>} result={result}>
    <Flow nodes={run === 0 ? ["Saved file", "Device"] : upload ? ["Saved file", "Safety and connection check", sent ? "Class assignment" : "Stopped on device"] : ["Saved file", "Drawing app"]} run={run} />
  </Workbench>;
}

export function NetworkLab({ number, demonstration = false }: { number: number; demonstration?: boolean }) {
  switch (number) {
    case 16: return <Local demo={demonstration} />;
    case 17: return <Pairing demo={demonstration} />;
    case 18: return <Packets demo={demonstration} />;
    case 19: return <Web demo={demonstration} />;
    case 20: return <Request />;
    case 21: return <Sharing demo={demonstration} />;
  }
  return null;
}

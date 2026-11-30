"use client";

import { useState } from "react";
import type { AlgorithmDemo } from "@/data/types";

const commands = [
  { name: "Right", symbol: "→", dx: 1, dy: 0 },
  { name: "Down", symbol: "↓", dx: 0, dy: 1 },
  { name: "Left", symbol: "←", dx: -1, dy: 0 },
  { name: "Up", symbol: "↑", dx: 0, dy: -1 },
] as const;

type Command = (typeof commands)[number];
const start = { x: 0, y: 0 };
const goal = { x: 3, y: 2 };
const wall = { x: 1, y: 1 };
const brokenRoute: Command[] = [commands[0], commands[1], commands[1], commands[1], commands[0]];
const sameTile = (a: typeof start, b: typeof start) => a.x === b.x && a.y === b.y;

export function AlgorithmLab({ demo }: { demo: AlgorithmDemo }) {
  if (demo === "mission-plan") return <MissionPlanner />;
  return <RobotRoute repair={demo === "route-repair"} />;
}

function RobotRoute({ repair }: { repair: boolean }) {
  const [program, setProgram] = useState<Command[]>(repair ? brokenRoute : []);
  const [selected, setSelected] = useState<number | null>(null);
  const [position, setPosition] = useState(start);
  const [step, setStep] = useState(0);
  const [crashed, setCrashed] = useState(false);
  const [message, setMessage] = useState(repair
    ? "Predict where the robot will get stuck, then test the route."
    : "Add arrows to make a route from the robot to the treasure.");
  const reachedGoal = sameTile(position, goal);
  const finished = crashed || step >= program.length;
  const canEdit = repair || step === 0;

  function restartRun() {
    setPosition(start);
    setStep(0);
    setCrashed(false);
  }

  function addCommand(command: Command) {
    if (selected !== null) {
      setProgram(program.map((current, index) => index === selected ? command : current));
      setSelected(null);
      restartRun();
      setMessage(`Step ${selected + 1} is now ${command.name}. Test the new route.`);
      return;
    }
    setProgram([...program, command]);
    setMessage(`Added ${command.name} as step ${program.length + 1}.`);
  }

  function runStep() {
    const command = program[step];
    const next = { x: position.x + command.dx, y: position.y + command.dy };
    setStep(step + 1);
    if (next.x < 0 || next.x > 3 || next.y < 0 || next.y > 2 || sameTile(next, wall)) {
      setCrashed(true);
      const obstacle = sameTile(next, wall) ? "a wall" : "the edge of the map";
      const hint = repair ? "Pick that step and replace its arrow." : "Replay or clear the route and try another plan.";
      setMessage(`Step ${step + 1} hit ${obstacle}. ${hint}`);
      return;
    }
    setPosition(next);
    if (step + 1 === program.length) {
      setMessage(sameTile(next, goal)
        ? "Treasure found! Explain which step helped the robot avoid the wall."
        : "The program ended before the robot stopped on the treasure. Try a different route.");
    } else {
      setMessage(`Step ${step + 1}: moved ${command.name.toLowerCase()}. Predict the next square.`);
    }
  }

  return (
    <section className="lesson-lab" aria-label={repair ? "Repair the robot route" : "Build a robot route"}>
      <div className="robot-map" aria-label={`Map: robot at row ${position.y + 1}, column ${position.x + 1}. Wall at row 2, column 2. Treasure at row 3, column 4.`} role="img">
        {Array.from({ length: 12 }, (_, index) => {
          const tile = { x: index % 4, y: Math.floor(index / 4) };
          return (
            <div className="robot-tile" key={index} aria-hidden="true">
              {sameTile(tile, wall) && <span>🧱</span>}
              {sameTile(tile, goal) && <span>🏆</span>}
              {sameTile(tile, start) && <small>START</small>}
            </div>
          );
        })}
        <span className="robot-token" aria-hidden="true" style={{ transform: `translate(${position.x * 100}%, ${position.y * 100}%)` }}>{reachedGoal ? "🎉" : "🤖"}</span>
      </div>
      <div className="min-w-0">
        <h2 className="font-outfit text-2xl font-bold">Your instructions</h2>
        <p className="mt-1 text-sm text-slate-300">{repair ? "Pick a step and choose a replacement arrow." : "Add up to eight arrows. The robot follows them in order."}</p>
        <ol className="my-3 flex min-h-11 flex-wrap gap-2" aria-label="Program steps">
          {program.map((command, index) => (
            <li key={index}>
              {repair ? (
                <button className="route-step" data-ran={index === step - 1} aria-pressed={selected === index}
                  aria-label={`Replace step ${index + 1}: ${command.name}`} onClick={() => setSelected(index)}>
                  {index + 1} <span aria-hidden="true">{command.symbol}</span>
                </button>
              ) : (
                <span className="route-step" data-ran={index === step - 1} aria-label={`Step ${index + 1}: ${command.name}`}>
                  {index + 1} <span aria-hidden="true">{command.symbol}</span>
                </span>
              )}
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-2" aria-label="Direction choices" role="group">
          {commands.map(command => (
            <button key={command.name} className="lesson-button" disabled={!canEdit || (repair ? selected === null : program.length >= 8)} onClick={() => addCommand(command)}>
              <span aria-hidden="true">{command.symbol}</span> {command.name}
            </button>
          ))}
        </div>
        <p className="my-4 min-h-12 leading-relaxed text-slate-200" role="status">{message}</p>
        <div className="flex flex-wrap gap-2">
          <button className="lesson-button lesson-button-primary" disabled={finished} onClick={runStep}>Run next step</button>
          <button className="lesson-button" onClick={() => {
            restartRun();
            setSelected(null);
            setMessage("Back at the start. Predict where the first arrow will take the robot.");
          }}>Replay</button>
          {!repair && (
            <button className="lesson-button" disabled={!program.length} onClick={() => {
              restartRun();
              setProgram([]);
              setMessage("Route cleared. Try a new plan.");
            }}>Clear route</button>
          )}
          {!repair && (
            <button className="lesson-button" disabled={step > 0 || !program.length} onClick={() => {
              setProgram(program.slice(0, -1));
              setMessage("Removed the last arrow.");
            }}>Undo arrow</button>
          )}
          {repair && <button className="lesson-button" onClick={() => {
            setProgram(brokenRoute);
            setSelected(null);
            restartRun();
            setMessage("Original route restored. Predict where it will fail.");
          }}>Restore original</button>}
        </div>
      </div>
    </section>
  );
}

const missions = [
  { icon: "📦", label: "Pick up the parcel" },
  { icon: "🚪", label: "Go to the right door" },
  { icon: "🤝", label: "Hand over the parcel" },
];

function MissionPlanner() {
  const [plan, setPlan] = useState<number[]>([]);
  const [feedback, setFeedback] = useState("Choose the jobs in the order the robot should do them.");
  return (
    <section className="lesson-lab lesson-lab-single" aria-label="Plan a delivery">
      <div className="flex flex-wrap justify-center gap-2">
        {[2, 0, 1].map(index => (
          <button key={index} className="lesson-button" disabled={plan.includes(index)} onClick={() => {
            setPlan([...plan, index]);
            setFeedback(missions[index].label + " added.");
          }}>
            <span aria-hidden="true">{missions[index].icon}</span> {missions[index].label}
          </button>
        ))}
      </div>
      <ol className="grid gap-2 sm:grid-cols-3" aria-label="Delivery plan">
        {missions.map((_, index) => (
          <li className="mission-card" key={index}>
            <span className="block text-sm text-slate-300">Job {index + 1}</span>
            {plan[index] === undefined ? "Choose a job" : missions[plan[index]].label}
          </li>
        ))}
      </ol>
      <p role="status">{feedback}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button className="lesson-button lesson-button-primary" disabled={plan.length < missions.length} onClick={() => setFeedback(
          plan.every((job, index) => job === index)
            ? "Delivery complete! Now break “Go to the right door” into smaller directions."
            : "Delivery failed. The robot needs the parcel and the right door before it can hand anything over."
        )}>Check my plan</button>
        <button className="lesson-button" onClick={() => {
          setPlan([]);
          setFeedback("Plan cleared. Which job needs to happen first?");
        }}>Reset plan</button>
      </div>
    </section>
  );
}

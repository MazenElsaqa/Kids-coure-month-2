"use client";

import { useEffect, useState } from "react";
import { useLabState } from "./learningState";

const weights = [128, 64, 32, 16, 8, 4, 2, 1];
const patternFor = (value: number, width: number) => (value & ((1 << width) - 1)).toString(2).padStart(width, "0");

type Transmission = { sent: string; received: string; inFlight: string | null };
const emptyTransmission: Transmission = { sent: "", received: "", inFlight: null };

export function SignalLab({ demonstration }: { demonstration: boolean }) {
  const [width, setWidth] = useLabState("signal-width", 4);
  const [value, setValue] = useLabState("bits-value", demonstration ? 5 : 0);
  const [signal, setSignal] = useLabState<Transmission>("signal-transmission", emptyTransmission);
  const [auto, setAuto] = useState(false);
  const pattern = patternFor(value, width);
  const busy = signal.inFlight !== null;
  const activeBit = signal.received.at(-1);
  const remaining = signal.sent.length - signal.received.length;
  const complete = signal.sent.length > 0 && !remaining;

  useEffect(() => {
    if (!busy && (!auto || !remaining)) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      if (!busy) {
        setSignal(previous => ({ ...previous, inFlight: previous.sent[previous.received.length] }));
        return;
      }
      setSignal(previous => ({
        ...previous, received: previous.received + (previous.inFlight ?? ""), inFlight: null,
      }));
      if (remaining === 1) setAuto(false);
    }, busy ? (reduce ? 40 : 660) : 280);
    return () => window.clearTimeout(timer);
  }, [busy, auto, remaining, setSignal]);

  function configure(next: number, places = width) {
    setAuto(false);
    setWidth(places);
    setValue(next & ((1 << places) - 1));
    setSignal(emptyTransmission);
  }

  function step() {
    const sent = signal.sent && !complete ? signal.sent : pattern;
    const received = signal.sent && !complete ? signal.received : "";
    setSignal({ sent, received, inFlight: sent[received.length] });
  }

  return <div className="cf-lab du-lab">
    <div className="cf-actions" aria-label="Signal width">
      {[2, 4, 8].map(places => <button key={places} type="button" disabled={busy || auto} aria-pressed={width === places}
        onClick={() => configure(value, places)}>{places === 8 ? "One byte · 8 bits" : `${places} bits`}</button>)}
    </div>
    <div className="du-signal-stage">
      <section aria-label="Signal sender">
        <h3>Sender</h3>
        <div className="du-digits">
          {[...pattern].map((bit, index) => <button key={index} type="button" disabled={busy || auto} className="du-digit"
            aria-label={`Bit ${index + 1}`} aria-pressed={bit === "1"} onClick={() => configure(value ^ (1 << (width - 1 - index)))}>{bit}</button>)}
        </div>
      </section>
      <div className="du-wire" aria-hidden="true" data-bit={signal.inFlight ?? undefined}>
        {busy && <span key={signal.received.length}>{signal.inFlight}</span>}
      </div>
      <section aria-label="Signal receiver">
        <h3>Receiver <span className="du-indicator" data-lit={activeBit === "1"}/></h3>
        <div className="du-digits du-readout" aria-label={`Received ${signal.received || "nothing yet"}`}>
          {Array.from({length: width}, (_, index) => <span className="du-digit" data-state={signal.received[index]} key={index}>
            {signal.received[index] ?? "·"}
          </span>)}
        </div>
      </section>
    </div>
    <div className="cf-actions">
      <button type="button" disabled={busy || auto} onClick={step}>{remaining ? "Send next bit" : "Send first bit"}</button>
      <button type="button" className="cf-primary" disabled={busy || auto} onClick={() => {
        setSignal({ sent: pattern, received: "", inFlight: pattern[0] });
        setAuto(true);
      }}>Send whole pattern</button>
      <button type="button" onClick={() => configure(value)}>Clear receiver</button>
    </div>
    <p className="cf-result" role="status">{busy ? `Signal ${signal.inFlight} travelling in interval ${signal.received.length + 1}.`
      : complete ? `Received ${signal.received} in ${signal.received.length} intervals.`
        : signal.received.length ? `Received ${signal.received}. Read the next interval too.` : "Set the bits, then send them from left to right."}</p>
    <p className="du-caption">The moving marker models an electrical signal. The lamp shows its logical state, and even a 0 takes one interval.</p>
  </div>;
}

export function NumberLab({ demonstration }: { demonstration: boolean }) {
  const [width, setWidth] = useLabState("number-width", 4);
  const [value, setValue] = useLabState("bits-value", demonstration ? 5 : 0);
  const [challenge, setChallenge] = useLabState<number | null>("binary-challenge", null);
  const [checked, setChecked] = useLabState("binary-check", false);
  const [reveal, setReveal] = useState(0);
  const visibleWeights = weights.slice(-width);
  const pattern = patternFor(value, width);
  const sum = visibleWeights.filter(weight => value & weight);
  const target = challenge ?? 13;
  let remainder = target;
  const trace = [];
  for (const weight of visibleWeights) {
    const take = weight <= remainder;
    if (take) remainder -= weight;
    trace.push({ weight, take, remainder });
  }

  function select(next: number | null) {
    setChallenge(next);
    setChecked(false);
    setReveal(0);
    if (next !== null) setValue(0);
  }

  return <div className="cf-lab du-lab">
    <div className="cf-actions" aria-label="Number width">
      {[4, 8].map(places => <button key={places} type="button" aria-pressed={width === places} onClick={() => {
        setWidth(places); setValue(value & ((1 << places) - 1)); select(null);
      }}>{places} places</button>)}
    </div>
    <div className="du-digits du-weights" aria-label="Binary place values">
      {visibleWeights.map((weight, index) => <div key={weight}><strong>{weight}</strong>
        <button type="button" className="du-digit" aria-label={`Weight ${weight}`} aria-pressed={pattern[index] === "1"}
          onClick={() => { setValue(previous => previous ^ weight); setChecked(false); }}>{pattern[index]}</button>
        <small>{pattern[index] === "1" ? `+${weight}` : "skip"}</small>
      </div>)}
    </div>
    <p className="cf-result" role="status">{challenge !== null && !checked ? `Build ${challenge}. Your pattern: ${pattern}.`
      : `${pattern} → ${sum.join(" + ") || "0"} = ${value}${challenge === null ? "" : value === challenge ? ". Target reached." : `. Target ${challenge}. Try a different set of weights.`}`}</p>
    <div className="cf-actions" role="group" aria-label="Number challenges">
      <button type="button" aria-pressed={challenge === null} onClick={() => select(null)}>Explore freely</button>
      {(width === 4 ? [9, 12, 13, 15] : [65, 128, 255]).map(next => <button key={next} type="button"
        aria-pressed={challenge === next} onClick={() => select(next)}>Make {next}</button>)}
      {challenge !== null && <button className="cf-primary" type="button" onClick={() => setChecked(true)}>Check pattern</button>}
    </div>
    <details className="du-detail">
      <summary>Work through the weights for {target}</summary>
      <ol className="du-number-trace">{trace.slice(0, reveal).map(({weight, take, remainder}) =>
        <li key={weight}>{take ? `Take ${weight}, write 1` : `Skip ${weight}, write 0`}. {remainder} left.</li>)}</ol>
      <div className="cf-actions">
        <button type="button" disabled={reveal >= trace.length} onClick={() => setReveal(reveal + 1)}>Reveal next weight</button>
        <button type="button" onClick={() => setReveal(0)}>Start trace again</button>
      </div>
    </details>
  </div>;
}

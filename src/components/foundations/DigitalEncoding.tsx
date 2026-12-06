"use client";

import { useState } from "react";
import { useLabState } from "./learningState";

const controlNames = ["NUL", "SOH", "STX", "ETX", "EOT", "ENQ", "ACK", "BEL", "BS", "HT", "LF", "VT", "FF", "CR", "SO", "SI",
  "DLE", "DC1", "DC2", "DC3", "DC4", "NAK", "SYN", "ETB", "CAN", "EM", "SUB", "ESC", "FS", "GS", "RS", "US"];
const bits = (code: number) => code.toString(2).padStart(8, "0");
const label = (code: number) => code === 32 ? "Space" : code === 127 ? "DEL" : controlNames[code] ?? String.fromCharCode(code);
const rows = Array.from({length: 128}, (_, index) => index);

export function EncodingLab({ demonstration }: { demonstration: boolean }) {
  const [value, setValue] = useLabState("ascii-value", 65);
  const [text, setText] = useLabState("encoding-text", demonstration ? "CAT" : "");
  const [bytesText, setBytesText] = useLabState("encoding-bytes", "");
  const [format, setFormat] = useLabState<"ASCII" | "UTF-8">("encoding-format", "ASCII");
  const [show, setShow] = useLabState("ascii-table", false);
  const [query, setQuery] = useState("");
  const selectedBits = bits(value);
  const weights = [...selectedBits].flatMap((bit, index) => bit === "1" ? [2 ** (7 - index)] : []);
  const filter = query.trim().toLowerCase();
  const matches = rows.filter(code => !filter || String(code) === filter || bits(code).includes(filter) || label(code).toLowerCase().includes(filter));
  const validText = format === "UTF-8" || [...text].every(character => character.codePointAt(0)! < 128);
  const encoded = validText ? Array.from(new TextEncoder().encode(text), bits).join(" ") : "";
  const groups = bytesText.trim().split(/\s+/);
  let decoded = "Enter groups of eight bits separated by spaces.";
  if (bytesText.trim()) {
    if (!groups.every(group => /^[01]{8}$/.test(group))) decoded = "Use eight 0 or 1 digits in every group.";
    else {
      const codes = groups.map(group => Number.parseInt(group, 2));
      if (format === "ASCII" && codes.some(code => code > 127)) decoded = "These bytes include a value beyond ASCII 0–127.";
      else if (format === "ASCII") decoded = codes.map(code => code < 32 || code === 127 ? `[${label(code)}]` : String.fromCharCode(code)).join("");
      else {
        try { decoded = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(codes)); }
        catch { decoded = "This byte sequence is incomplete or invalid in UTF-8."; }
      }
    }
  }
  return <div className="cf-lab du-lab">
    <div className="du-lookup">
      <label className="cf-field">ASCII table entry<select value={value} onChange={event => setValue(Number(event.target.value))}>
        {rows.map(code => <option key={code} value={code}>{label(code)} · {code}</option>)}
      </select></label>
      <p><strong>{selectedBits}</strong><span>{weights.join(" + ") || "0"} = {value}</span><output>{label(value)}</output></p>
    </div>
    <div className="cf-actions">
      <button type="button" onClick={() => setShow(!show)} aria-expanded={show}>{show ? "Hide ASCII table" : "Show ASCII table (0–127)"}</button>
      <a className="cf-link" href="/course/unit-two/ASCII-reference.txt" download>Download the ASCII table ↓</a>
      <button type="button" onClick={() => { setFormat("ASCII"); setText("CAT"); }}>Try CAT</button>
      <button type="button" onClick={() => { setFormat("UTF-8"); setText("A م"); }}>Compare A and م</button>
    </div>
    {show && <div className="du-table">
      <label className="cf-field">Find a character, decimal code, or bit pattern<input value={query} onChange={event => setQuery(event.target.value)} /></label>
      <div className="du-table-scroll" tabIndex={0} aria-label="Scrollable ASCII reference">
        <table><caption>ASCII codes, padded to one byte for display</caption>
          <thead><tr><th scope="col">Character</th><th scope="col">Decimal</th><th scope="col">Binary</th></tr></thead>
          <tbody>{matches.map(code => <tr key={code} data-current={code === value}>
            <td><button type="button" onClick={() => setValue(code)} aria-pressed={code === value}>{label(code)}</button></td><td>{code}</td><td>{bits(code)}</td>
          </tr>)}</tbody>
        </table>
        {!matches.length && <p>No entries match this search.</p>}
      </div>
    </div>}
    <div className="cf-actions" role="group" aria-label="Character encoding">
      {(["ASCII", "UTF-8"] as const).map(name => <button key={name} type="button" aria-pressed={format === name} onClick={() => setFormat(name)}>{name}</button>)}
    </div>
    <div className="du-pair">
      <div className="du-editor">
        <label className="cf-field">Text to encode<input value={text} maxLength={24} dir="auto" onChange={event => setText(event.target.value)} /></label>
        <output className="du-code" aria-label="Encoded bytes">{validText ? encoded || "Type a message." : "This contains a character outside ASCII. Try UTF-8."}</output>
        {encoded && <button type="button" onClick={() => setBytesText(encoded)}>Send bytes to decoder →</button>}
      </div>
      <div className="du-editor">
        <label className="cf-field">Bytes to decode<textarea value={bytesText} maxLength={864} rows={2} onChange={event => setBytesText(event.target.value)} /></label>
        <output className="du-code" aria-label="Decoded message" dir="auto">{decoded}</output>
      </div>
    </div>
    <p className="du-caption">Numeric 5 is 00000101. The ASCII character ‘5’ has code 53, displayed as 00110101.</p>
  </div>;
}

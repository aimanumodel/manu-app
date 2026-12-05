// ?sim=1 : a small panel next to the phone that plays the ESP32's part (keychains, car cards, "Hey Manu", questions).
// It sends the same messages manu_bridge.py sends, so whatever works here works with the real Manu.
import { createRoot } from "react-dom/client";
import { useState } from "react";
import { phoneAction, useLink } from "./bridge";
import { PERSONAS } from "./index";
import { CARS, CAR_KEYS } from "../data/cars";
import { useQuiet, setQuiet, useSpeaking, serverInfo } from "./voice";

function Sim() {
  const link = useLink(), quiet = useQuiet(), speaking = useSpeaking(); const [q, setQ] = useState("");
  const B = ({ t, f, on }: { t: string; f: () => void; on?: boolean }) => <button className={`sim-b${on ? " on" : ""}`} onClick={f}>{t}</button>;
  const tag = (payload: string) => phoneAction({ type: "tag", payload });
  const srv = serverInfo();
  return (
    <div className="sim">
      <p className="sim-h">Manu simulator</p>
      <p className="sim-s"><i className={link.link === "online" ? "ok" : ""} />Bridge {link.link === "online" ? "connected" : link.link === "off" ? "off" : "not found"}{link.esp ? ", ESP32 on USB" : ""}</p>
      <p className="sim-s"><i className={srv.ai ? "ok" : ""} />AI on the Mac {srv.ai ? "on" : "off"}<i className={srv.tts ? "ok" : ""} style={{ marginLeft: 10 }} />Voice {srv.tts ? "on" : "off"}{speaking ? ", speaking" : ""}</p>
      <p className="sim-l">Keychain (frame 78 personas)</p>
      <div className="sim-row">{Object.entries(PERSONAS).map(([k, p]) => <B key={k} t={p.staff ? p.name + " (staff)" : p.name} f={() => tag("manu:p:" + k)} />)}<B t="Unknown" f={() => tag("uid:04A1B2C3")} /></div>
      <p className="sim-l">Car card (today’s demo car)</p>
      <div className="sim-row">{CAR_KEYS.map(k => <B key={k} t={CARS[k].short} f={() => tag("manu:c:" + k)} />)}</div>
      <p className="sim-l">Voice</p>
      <div className="sim-row"><B t="Hey Manu" f={() => phoneAction({ type: "wake" })} /><B t={quiet ? "Quiet on" : "Quiet off"} on={quiet} f={() => setQuiet(!quiet)} /></div>
      <form className="sim-ask" onSubmit={e => { e.preventDefault(); if (q.trim()) { phoneAction({ type: "heard", text: q.trim() }); setQ(""); } }}>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Say to Manu, e.g. can I take my hands off?" /><button>Say</button>
      </form>
    </div>
  );
}
export function mountSim() { const d = document.createElement("div"); d.id = "sim"; document.body.appendChild(d); createRoot(d).render(<Sim />); }

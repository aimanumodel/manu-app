// Manu's body (ESP32) in the app: the "Manu" section of 48 · Preferences and the line Manu is saying (caption).
// Settings chosen here change Manu itself (voice, volume, stop, listen); what Manu reports comes back here
// (firmware, voice lines on its SD card, NFC reader, microphone, who is driving, today's car, what it says now).
// Same look as the Figma components of 48 (Eyebrow, Glass card, option chips). docs/INTEGRATION.md.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PROTO } from "../runtime/proto";
import { useLink, useDevice, useManu, send, linkThisMac } from "../services/bridge";
import { useSpeaking, stopManu } from "../services/voice";
import { CONFIG } from "../services/config";
import { CARS, type CarKey } from "../data/cars";
import { Eyebrow, Glass } from "./_chrome";
import { LangChip, RowDivider } from "./S06";

const T = "font-['Geist:Regular'] font-normal leading-[18px] text-[#b9cad2] text-[13px]";
const H = "font-['Geist:Medium'] font-medium leading-[normal] text-[#f4f6f8] text-[15px]";
const Dot = ({ ok }: { ok: boolean | null }) => (
  <span className={`inline-block rounded-full shrink-0 size-[8px] ${ok ? "bg-[#5fd39a]" : ok === false ? "bg-[#f0a35e]" : "bg-[rgba(255,255,255,0.3)]"}`} />
);
const Row = ({ ok, k, v }: { ok: boolean | null; k: string; v: string }) => (
  <div className="flex gap-[10px] items-center py-[9px] w-full"><Dot ok={ok} /><p className={`${H} text-[14px] flex-[1_0_0]`}>{k}</p><p className={`${T} text-right`}>{v}</p></div>
);
const LEVEL: Record<string, string> = { beginner: "from zero", some: "some experience", expert: "expert" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The "Manu" section of 48 · Preferences. */
export function ManuSection() {
  const link = useLink(), dev = useDevice(), manu = useManu();
  const [vol, setVol] = useState<number | null>(null); const t = useRef(0), dragging = useRef(false);
  useEffect(() => { if (!dragging.current && dev.vol != null) setVol(dev.vol); }, [dev.vol]);
  const online = link.link === "online", body = online && link.esp;
  const chooseVol = (v: number) => { setVol(v); clearTimeout(t.current); t.current = window.setTimeout(() => send({ type: "vol", level: v }), 120); };
  const voices = dev.voices.filter(v => v.demoDay);
  const curVoice = dev.voice === "default" ? dev.defaultVoice : dev.voice;
  const car = manu.demo && CARS[manu.demo as CarKey];
  // the Figma frame of 48 has a fixed height: grow its scrolling canvas by this section, so everything stays reachable
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = root.current, canvas = el?.closest(".screen-canvas") as HTMLElement | null; if (!el || !canvas) return;
    const base = PROTO["48"]?.h || 1173;
    const fit = () => { canvas.style.height = `${base + el.offsetHeight + 24}px`; };
    const ro = new ResizeObserver(fit); ro.observe(el); fit();
    return () => { ro.disconnect(); canvas.style.height = `${base}px`; };
  }, []);

  let head: string, sub: string;
  if (!CONFIG.bridgeUrl) { head = "Not linked"; sub = CONFIG.hosted ? "On the Mac that runs Manu, link this app to Manu's body." : "The link to Manu is off (?bridge=off)."; }
  else if (!online) { head = "Looking for Manu…"; sub = "Start Manu on the Mac (start_manu.command). The app finds it by itself." +
    (CONFIG.hosted ? " If the browser asks to reach devices on your local network, choose Allow." : ""); }
  else if (!link.esp) { head = "Manu's body is not connected"; sub = "The Mac is ready. Plug Manu's USB cable into the Mac."; }
  else if (!link.page) { head = "Manu is connected"; sub = "Manu's page is not open on the Mac, so this app speaks for Manu."; }
  else { head = "Manu is connected"; sub = "Manu speaks from its own speaker. What you choose here changes Manu now."; }

  return (
    <div ref={root} className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Manu">
      <Eyebrow>Manu</Eyebrow>
      <div className={`${Glass} flex flex-col items-start px-[18px] py-[14px] relative rounded-[24px] shrink-0 w-full`} data-name="Manu · status">
        <div className="flex gap-[10px] items-center w-full"><Dot ok={body ? true : online ? false : null} /><p className={H}>{head}</p></div>
        <p className={`${T} mt-[4px]`}>{sub}</p>
        {CONFIG.hosted && (
          <div className="flex gap-[8px] mt-[12px]">
            <LangChip w={0} label={CONFIG.bridgeUrl ? "Unlink" : "Link to Manu on this Mac"} on={!CONFIG.bridgeUrl} onClick={() => linkThisMac(!CONFIG.bridgeUrl)} />
          </div>
        )}
        {body && (<>
          <div className="h-[12px]" />
          <RowDivider />
          <Row ok={!!dev.fw} k="Firmware" v={dev.fw || "…"} />
          <RowDivider />
          <Row ok={dev.sd} k="SD card" v={dev.sd ? `${dev.clips ?? "…"} lines` : dev.sd === false ? "missing" : "…"} />
          <RowDivider />
          <Row ok={dev.nfc} k="NFC reader" v={dev.nfc ? "ready" : dev.nfc === false ? "not found" : "…"} />
          <RowDivider />
          <Row ok={link.voice} k="“Hey Manu”" v={link.voice ? (dev.mic === "esp" ? "Manu's microphone" : "Mac microphone") : "off"} />
        </>)}
      </div>

      {body && link.page && (manu.persona || car || manu.line) && (
        <div className={`${Glass} flex flex-col gap-[4px] items-start px-[18px] py-[14px] relative rounded-[24px] shrink-0 w-full`} data-name="Manu · now">
          <p className={`${T} text-[12px] uppercase tracking-[0.6px]`}>Now</p>
          <p className={H}>{[manu.persona ? cap(manu.persona) : "", car ? car.full : "", manu.level ? LEVEL[manu.level] || "" : ""].filter(Boolean).join(" · ") || "Waiting for a keychain"}</p>
          {manu.line && <p className={`${T} text-[#dce5ea]`}>“{manu.line}”</p>}
        </div>
      )}

      {body && voices.length > 0 && (<>
        <p className={`${T} mt-[6px]`}>Voice (this visit only, never saved)</p>
        <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full">
          {voices.map(v => <LangChip key={v.id} label={v.label} on={curVoice === v.id} onClick={() => send({ type: "voice", name: v.id === dev.defaultVoice ? "default" : v.id })} />)}
        </div>
      </>)}

      {body && (<>
        <div className={`${Glass} flex gap-[14px] items-center mt-[6px] px-[18px] py-[14px] relative rounded-[24px] shrink-0 w-full`} data-name="Manu · volume">
          <p className={H}>Volume</p>
          <input type="range" min={0} max={21} step={1} value={vol ?? 11} aria-label="Manu's volume" className="manu-range flex-[1_0_0]"
            onPointerDown={() => { dragging.current = true; }} onPointerUp={() => { dragging.current = false; }}
            onChange={e => chooseVol(+e.target.value)} />
          <p className={`${T} w-[22px] text-right`}>{vol ?? "–"}</p>
        </div>
        <div className="flex gap-[8px] w-full">
          <LangChip label="Stop Manu" on={false} onClick={stopManu} />
          <LangChip label="Listen now" on={false} onClick={() => send({ type: "listen" })} />
        </div>
      </>)}
    </div>
  );
}

/** While Manu's page speaks for Manu, the line it says is shown on top of any screen (also for people who cannot hear it). */
export function ManuCaption() {
  const link = useLink(), manu = useManu(), speaking = useSpeaking();
  const show = link.page && speaking && !!manu.line;
  const [text, setText] = useState("");
  useEffect(() => { if (show) setText(manu.line || ""); }, [show, manu.line]);
  return (
    <div aria-live="polite" className={`manu-caption ${show ? "on" : ""}`} data-name="Manu · says">
      <span className="manu-caption-k">Manu</span><span>{text}</span>
    </div>
  );
}

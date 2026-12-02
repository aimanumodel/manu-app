import type React from "react";
// Shared chrome generated from the Figma kit instances (Status Bar 249:10629, IconBtn back 520:5190, Btn 520:5179, Home Indicator, fades, Progress).
// Classes are copied verbatim from get_design_context; only the instance node ids change per screen.
import { A } from "../runtime/assets";
import { go, goBack, haptic } from "../runtime/proto";
import { useVar as useVarC } from "../runtime/store";
import { carImg, useToday, type CarKey } from "../data/cars";
import { useEffect as useEffectC, useState as useStateC } from "react";
const imgIndicators = A("kit/indicators", "I520:3380;19:81");
const imgBack = A("kit/back", "I520:3382;520:5192");
const imgManuSpeaking = A("kit/manuSpeaking", "520:3415");

export const BG = { backgroundImage: "linear-gradient(180deg, rgb(9, 14, 22) 0%, rgb(17, 27, 40) 42%, rgb(37, 55, 74) 74%, rgb(92, 116, 135) 100%)" };

export function StatusBar({ node }: { node: string }) {
  return (
    <div className="absolute h-[50px] left-0 top-0 w-[390px]" data-node-id={node} data-name="Status Bar">
      <p className="[word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[1.2] left-[40px] text-[14px] text-[color:var(--text-primary,white)] top-[17px] whitespace-nowrap">9:41</p>
      <div className="absolute h-[14px] left-[294px] top-[19px] w-[72px]" data-name="indicators">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIndicators} />
      </div>
    </div>
  );
}


// ---------- app-only controls (not wired in Figma): they keep their own action, the prototype binder skips them ----------
export const own = (fn: () => void) => ({ "data-own": "1", role: "button", onClick: (e: React.MouseEvent) => { e.stopPropagation(); haptic(); fn(); } });
/** Open the 3D view (19v) on a given car: tesla, vw, volvo, bmw, kia. */
export const open3D = (car = "tesla") => { try { sessionStorage.setItem("manu.3dcar", car); } catch { /* */ } go("19v", 400); };
/** Back (or close) button in the Figma style, for screens that had no way back. */
export function NavBack({ to, icon = imgBack, left = 20, top = 56, size = 44 }: { to?: string; icon?: string; left?: number; top?: number; size?: number }) {
  return (
    <div {...own(() => (to ? go(to) : goBack()))} className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center rounded-[22px] z-[5]" style={{ left, top, width: size, height: size, borderRadius: size / 2 }} data-name="Back (app)">
      <div className="relative shrink-0 size-[20px]" data-name="icon"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
    </div>
  );
}

export function TopBack({ node, btn, icon = imgBack, title }: { node: string; btn: string; icon?: string; title?: string }) {
  return (
    <div className="absolute h-[52px] left-0 overflow-clip top-[52px] w-[390px]" data-node-id={node} data-name="Top bar">
      <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[20px] rounded-[22px] size-[44px] top-[4px]" data-node-id={btn} data-name="Back →back">
        <div className="relative shrink-0 size-[20px]" data-name="icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} />
        </div>
      </div>
      {title && <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Geist:Medium'] font-medium leading-[normal] left-[195px] text-[#f4f6f8] text-[15px] text-center top-[16px] whitespace-nowrap">{title}</p>}
    </div>
  );
}

export function Progress({ node, step, of = 6 }: { node: string; step: number; of?: number }) {
  return (
    <div className="absolute content-stretch flex gap-[6px] items-center left-[107px] top-[113px]" data-node-id={node} data-name={`Progress ${step}/${of}`}>
      {Array.from({ length: of }, (_, i) => (
        <div key={i} className={`${i < step ? "bg-[#f2f7fa]" : "bg-[rgba(242,247,250,0.22)]"} h-[5px] relative rounded-[3px] shrink-0 ${i === step - 1 ? "w-[36px] seg-now" : "w-[22px]"}`} data-name="Rectangle" />
      ))}
    </div>
  );
}

export function Btn({ className, label = "Continue", node = "520:5180" }: { className?: string; label?: string; node?: string }) {
  return (
    <div className={className || "absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]"} data-node-id={node}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">{label}</p>
    </div>
  );
}

export function HomeIndicator({ node }: { node: string }) {
  return (
    <div className="absolute h-[34px] left-0 top-[810px] w-[390px]" data-node-id={node} data-name="Home Indicator">
      <div className="absolute bg-[var(--text-primary,white)] h-[5px] left-[128px] rounded-[3px] top-[21px] w-[134px]" data-name="bar" />
    </div>
  );
}

export function TopFade({ node }: { node: string }) {
  return <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[128px] left-0 to-[rgba(12,19,28,0)] top-0 via-[55%] via-[rgba(11,17,26,0.75)] w-[390px]" data-node-id={node} data-name="Top fade" />;
}
export function BottomFade({ node, top = 694, h = 150 }: { node: string; top?: number; h?: number }) {
  const g = h === 150
    ? "linear-gradient(180deg, rgba(54, 74, 93, 0) 0%, rgba(65, 86, 105, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)"
    : "linear-gradient(180deg, rgba(57, 78, 97, 0) 0%, rgba(67, 88, 107, 0.5) 28%, rgba(77, 100, 119, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)";
  return <div className="absolute left-0 w-[390px]" style={{ top, height: h, backgroundImage: g }} data-node-id={node} data-name="Bottom fade" />;
}

export function ManuNote({ node, orb, text, textNode, img = imgManuSpeaking }: { node: string; orb: string; text: string; textNode?: string; img?: string }) {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id={node}>
      <div className="relative shrink-0 size-[36px]" data-node-id={orb} data-name="Manu · Speaking">
        <img alt="" className="absolute block max-w-none" src={img} />
      </div>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[20px] min-w-px relative text-[#f4f6f8] text-[14px]" data-node-id={textNode}>{text}</p>
    </div>
  );
}

export const Eyebrow = ({ children, node }: { children: React.ReactNode; node?: string }) => (
  <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase whitespace-nowrap" data-node-id={node}>{children}</p>
);
export const Glass = "backdrop-blur-[12px] bg-[rgba(229,229,229,0.14)] border border-[rgba(255,255,255,0.12)] border-solid";

export function Btn2({ className, label, node = "520:5182", top = 746 }: { className?: string; label: string; node?: string; top?: number }) {
  return (
    <div className={className || "absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] w-[350px]"} style={className ? undefined : { top }} data-node-id={node}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[16px] whitespace-nowrap">{label}</p>
    </div>
  );
}
export function Btn1({ label, top, node = "520:5180" }: { label: string; top: number; node?: string }) {
  return (
    <div className="absolute bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] w-[350px]" style={{ top }} data-node-id={node}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">{label}</p>
    </div>
  );
}

const imgGlowIn = A("kit/glowIn", "520:5174");
export function Glow({ node, left, top, size }: { node?: string; left: number; top: number; size: number }) {
  return (
    <div className="absolute" style={{ left, top, width: size, height: size }} data-node-id={node} data-name="Glow · breathe">
      <img alt="" className="absolute block inset-0 max-w-none size-full glow-breathe" src={imgGlowIn} />
    </div>
  );
}

// Key/value row inside a glass panel (Row · …), verbatim classes.
export function KV({ k, v, node }: { k: string; v: string; node?: string }) {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[normal] py-[14px] relative shrink-0 text-[15px] w-full" data-node-id={node}>
      <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] whitespace-nowrap">{k}</p>
      <p className="flex-[1_0_0] font-['Geist:Medium'] font-medium min-w-px relative text-[#f4f6f8] text-right">{v}</p>
    </div>
  );
}
export const Divider = ({ node }: { node?: string }) => <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-node-id={node} data-name="divider" />;
export function KVPanel({ node, rows, name }: { node: string; rows: [string, string][]; name?: string }) {
  return (
    <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-node-id={node} data-name={name}>
      {rows.map(([k, v], i) => <div key={k} className="contents">{i > 0 && <Divider />}<KV k={k} v={v} /></div>)}
    </div>
  );
}

// "Manu · <state>" = instance of Float (621:4891): box w × 1.07w, orb inset bottom 6.54%, loops Up → Tilt → Rise → Tilt.
export function FloatOrb({ node, orbNode, w, img, name, className = "relative shrink-0", onTap }: { node: string; orbNode: string; w: number; img: string; name?: string; className?: string; onTap?: () => void }) {
  return (
    <div {...(onTap ? own(onTap) : {})} className={`${className} manu-float${onTap ? " cursor-pointer" : ""}`} style={{ width: w, height: Math.round(w * 1.07 * 10) / 10 }} data-node-id={node} data-name={name}>
      <div className="absolute inset-[0_0_6.54%_0]" data-node-id={orbNode} data-name="orb">
        <img alt="" className="absolute block max-w-none" src={img} />
      </div>
    </div>
  );
}
export const H1Center = ({ children, node, lh = "leading-[normal]" }: { children: React.ReactNode; node?: string; lh?: string }) => (
  <p className={`[word-break:break-word] font-['Geist:Regular'] font-normal ${lh} relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap`} data-node-id={node}>{children}</p>
);
export const SubCenter = ({ children, node }: { children: React.ReactNode; node?: string }) => (
  <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]" data-node-id={node}>{children}</p>
);

// TabBar (520:5193) — variant per active tab. Icon art per tab/state is exported from the matching Figma variant.
const TABS = [
  { k: "home", label: "Home", on: A("kit/tab-home-on", "520:5196"), off: A("kit/tab-home-off", "520:5209") },
  { k: "ask", label: "Ask", on: A("kit/tab-ask-on", "520:5212"), off: A("kit/tab-ask-off", "520:5225") },
  { k: "manual", label: "Manual", on: A("kit/tab-manual-on", "520:5228"), off: A("kit/tab-manual-off", "520:5202") },
  { k: "keychain", label: "Keychain", on: A("kit/tab-keychain-on", "520:5244"), off: A("kit/tab-keychain-off", "520:5205") },
];
// The selected pill slides from the tab you came from (kept between frames).
let lastTab: string | null = null;
const TAB_X = (k: string) => 7 + TABS.findIndex(t => t.k === k) * 85;
export function TabBar({ active, top = 738, node }: { active: "home" | "ask" | "manual" | "keychain"; top?: number; node?: string }) {
  const from = lastTab && lastTab !== active ? TAB_X(lastTab) : TAB_X(active);
  lastTab = active;
  return (
    <div className="absolute bg-white content-stretch drop-shadow-[0px_10px_15px_rgba(0,0,0,0.25)] flex h-[68px] items-center justify-between left-[20px] px-[7px] rounded-[34px] w-[350px]" style={{ top }} data-node-id={node} data-name="TabBar">
      <div className="absolute bg-[#4c7094] h-[54px] rounded-[27px] top-[7px] w-[81px] tab-pill" style={{ left: TAB_X(active), ["--from" as string]: from - TAB_X(active) + "px" }} aria-hidden />
      {TABS.map(t => (
        <div key={t.k} className="content-stretch flex flex-col gap-[3px] h-[54px] items-center justify-center overflow-clip relative rounded-[27px] shrink-0 w-[81px]" data-name={`tab ${t.k}`}>
          <div className="relative shrink-0 size-[22px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={t.k === active ? t.on : t.off} /></div>
          <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[11px] ${t.k === active ? "text-white" : "text-[#6e7077]"} whitespace-nowrap`}>{t.label}</p>
        </div>
      ))}
    </div>
  );
}

const imgDot = A("kit/noticeDot", "603:22");
// Notice · Simulation (603:21) — required on every in-app screen.
export function Notice({ left = 24, top = 112, node }: { left?: number; top?: number; node?: string }) {
  return (
    <div className="absolute backdrop-blur-[5px] bg-[rgba(13,15,20,0.55)] border border-[rgba(255,184,64,0.45)] border-solid content-stretch flex gap-[7px] items-center pl-[10px] pr-[12px] py-[6px] rounded-[99px]" style={{ left, top }} data-node-id={node} data-name="Notice · Simulation">
      <div className="relative shrink-0 size-[6px]" data-name="dot"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} /></div>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f5f7fa] text-[11px] whitespace-nowrap">Scripted simulation. Do not use this in a car.</p>
    </div>
  );
}

const imgMore = A("kit/more", "520:3586");
export function MoreBtn({ node, left = 322, top = 62 }: { node?: string; left?: number; top?: number }) {
  return (
    <button className="absolute bg-[rgba(255,255,255,0.9)] border border-[var(--border-strong,rgba(255,255,255,0.3))] border-solid content-stretch cursor-pointer flex items-center justify-center rounded-[var(--radius-full,999px)] size-[44px]" style={{ left, top }} data-node-id={node} data-name="More">
      <div className="relative shrink-0 size-[20px]" data-name="icon · more"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMore} /></div>
    </button>
  );
}
export const Wordmark = ({ left = 20, top = 67, node }: { left?: number; top?: number; node?: string }) => (
  <p className="[word-break:break-word] absolute font-['Newsreader:Medium_Italic'] font-medium italic leading-none text-[36px] text-[color:var(--text-primary,white)] tracking-[1.44px] whitespace-nowrap" style={{ left, top }} data-node-id={node}>manu</p>
);
// White glass card (Glass/Surface): backdrop blur + white fill layer + inner top highlight.
export const CardBg = () => <div aria-hidden className="absolute backdrop-blur-[14px] bg-white inset-0 pointer-events-none rounded-[var(--radius-2xl,52px)]" />;
export const CardHi = () => <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)]" />;
export const CapsInter = ({ children, left = 20, top, node }: { children: React.ReactNode; left?: number; top: number; node?: string }) => (
  <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic text-[11px] text-[rgba(255,255,255,0.55)] tracking-[0.88px] whitespace-nowrap" style={{ left, top }} data-node-id={node}>{children}</p>
);

// List Row · Nav (249:17015): dark glass row, 40 px leading tile with icon, title, chevron.
const imgChevron = A("kit/chevronRight", "I520:3637;20:146");
export function NavRow({ node, icon, title, sub, name, h = 64 }: { node?: string; icon?: string; title: string; sub?: string; name?: string; h?: number }) {
  return (
    <a className="border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch cursor-pointer flex gap-[14px] items-center px-[16px] py-[14px] relative rounded-[var(--radius-lg,28px)] shrink-0 w-full" style={{ minHeight: h }} data-node-id={node} data-name={name}>
      <div aria-hidden className="absolute backdrop-blur-[14px] bg-[var(--bg-card,rgba(5,6,8,0.78))] inset-0 pointer-events-none rounded-[var(--radius-lg,28px)]" />
      {icon && (
        <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius-sm,12px)] shrink-0 size-[40px]" data-name="leading">
          <div aria-hidden className="absolute backdrop-blur-[14px] bg-[var(--bg-card-raised,rgba(15,19,24,0.82))] inset-0 pointer-events-none rounded-[var(--radius-sm,12px)]" />
          <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
          <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)]" />
        </div>
      )}
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px overflow-clip relative" data-name="text">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[14px] text-[color:var(--text-primary,white)] text-left w-full">{title}</p>
        {sub && <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#92959a)] text-left w-full">{sub}</p>}
      </div>
      <div className="relative shrink-0 size-[18px]" data-name="chevron"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} /></div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)]" />
    </a>
  );
}

// Ask Bar (249:11778), Default state.
const imgAskMic = A("kit/askMic", "I520:3653;19:205;5:102");
export function AskBar({ node, top = 668, text = "Ask Manu about an icon or a light", icon = imgAskMic }: { node?: string; top?: number; text?: string; icon?: string }) {
  return (
    <button className="absolute bg-[var(--bg-inverse,#ececed)] border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch cursor-pointer flex gap-[8px] h-[56px] items-center left-[20px] pl-[20px] pr-[6px] rounded-[var(--radius-full,999px)] w-[350px]" style={{ top }} data-node-id={node} data-name="Ask Bar">
      <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[1.4] min-w-px overflow-hidden relative text-[16px] text-[color:var(--text-tertiary,#4a4d53)] text-ellipsis text-left whitespace-nowrap">{text}</p>
      <div className="content-stretch drop-shadow-[0px_6px_7px_rgba(0,0,0,0.18)] flex items-center justify-center relative rounded-[var(--radius-full,999px)] shrink-0 size-[40px]" data-name="mic">
        <div aria-hidden className="absolute bg-[var(--bg-inverse,#ececed)] inset-0 pointer-events-none rounded-[var(--radius-full,999px)]" />
        <div className="relative shrink-0 size-[18px]" data-name="icon"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_1px_0px_rgba(255,255,255,0.9)]" />
      </div>
    </button>
  );
}
export const MicroCaps = ({ children, node }: { children: React.ReactNode; node?: string }) => (
  <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[10px] text-[color:var(--text-secondary,#92959a)] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id={node}>{children}</p>
);

// Voice Wave (249:10548) — 16 bars, heights from Figma; animated in CSS (.voice-wave).
const WAVE = [5.6, 9.8, 15.4, 21, 12.6, 25.2, 18.2, 8.4, 14, 23.8, 16.8, 7, 11.2, 19.6, 9.8, 5.6];
export function VoiceWave({ left, top, node, scale = 1 }: { left: number; top: number; node?: string; scale?: number }) {
  return (
    <div className="absolute content-stretch flex items-center voice-wave" style={{ left, top, height: 28 * scale, gap: 2.8 * scale }} data-node-id={node} data-name="Voice Wave">
      {WAVE.map((h, i) => <div key={i} className="bg-[var(--accent-orb-rim,#9cb7d0)] relative shrink-0" style={{ height: h * scale, width: 2.1 * scale, borderRadius: 1.05 * scale, animationDelay: `${(i % 7) * -0.13}s` }} data-name="bar" />)}
    </div>
  );
}
// The driver's own words when they typed or said a question (var ask/q), otherwise the Figma example
export function QuestionBubble({ text, node, left, flow }: { text: string; node?: string; left?: number; flow?: boolean }) {
  const asked = String(useVarC("ask/q") || ""); const t = asked || text;
  return (
    <div className={(flow ? "relative shrink-0" : "absolute top-0") + " bg-[var(--bg-inverse,#ececed)] content-stretch flex items-start px-[16px] py-[10px] rounded-bl-[var(--radius-md,20px)] rounded-br-[6px] rounded-tl-[var(--radius-md,20px)] rounded-tr-[var(--radius-md,20px)]"} style={{ ...(flow ? {} : left !== undefined && !asked ? { left } : { right: 0 }), maxWidth: 300 }} data-node-id={node} data-name="Question Bubble">
      <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative text-[14px] text-[color:var(--text-inverse,#08090a)] ${asked ? "" : "shrink-0 whitespace-nowrap"}`}>{t}</p>
    </div>
  );
}
export function DemoPill({ label, node }: { label: string; node?: string }) {
  return (
    <a className="bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.14)] border-solid content-stretch cursor-pointer flex items-start overflow-clip px-[10px] py-[7px] relative rounded-[99px] shrink-0" data-node-id={node}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.9)] text-left whitespace-nowrap">{label}</p>
    </a>
  );
}

// "Car 360 · Tesla Model Y" (597:3659): the variant loop from Figma — Side (1.4 s) -> 3/4 (2.6 s) -> 3/4 L (1.4 s) -> Side L (1.4 s),
// 450 ms smart animate between views; a tap moves on to the next view (300 ms). Drop it inside the instance box.
const C360 = [{ v: "Side", view: "side" as const, flip: false, hold: 1400 }, { v: "3/4", view: "34" as const, flip: false, hold: 2600 }, { v: "3/4 L", view: "34" as const, flip: true, hold: 1400 }, { v: "Side L", view: "side" as const, flip: true, hold: 1400 }];
/** The 360 loop of a demo car (renders of its 3D model). Default: today's car. Tapping it opens the 3D view. */
export function Car360Loop({ start = "3/4", tapToTurn = true, car, still = false }: { start?: string; tapToTurn?: boolean; car?: CarKey; still?: boolean }) {
  const today = useToday(); const k = car || today.key;
  const [i, setI] = useStateC(Math.max(0, C360.findIndex(c => c.v === start)));
  const [fast, setFast] = useStateC(false);
  useEffectC(() => { if (still) return; const t = setTimeout(() => { setFast(false); setI(k => (k + 1) % 4); }, C360[i].hold); return () => clearTimeout(t); }, [i, still]);
  return (
    <div className={`absolute inset-0${tapToTurn ? " cursor-pointer" : ""}`} {...(tapToTurn ? own(() => open3D(k)) : {})} data-name="Car 360 views">
      {C360.map((c, n) => (
        <div key={k + c.v} className="absolute inset-[0.04%_0] car360-view" style={{ opacity: n === i ? 1 : 0, transform: `scaleX(${c.flip ? -1 : 1})`, transitionDuration: fast ? "300ms" : "450ms" }} data-name="render">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={carImg(k, c.view)} />
        </div>
      ))}
    </div>
  );
}

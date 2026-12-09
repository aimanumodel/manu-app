// Figma frame 520:3431 · "06 · How Manu talks" — generated from Figma (get_design_context).
// Choice sets (Language, Explanations) and the Toggle are live, with the same variant styles as the Figma components.
import { useState } from "react";
import { A } from "../runtime/assets";
import { usePref } from "../runtime/store";
import { BG, StatusBar, TopBack, Progress, Btn, HomeIndicator, TopFade, BottomFade, ManuNote, Eyebrow, Glass } from "./_chrome";
import { useToday } from "../data/cars";
const imgSwitch = A("06/imgSwitch", "520:5680");
const imgRadio = A("06/imgRadio", "I520:3439;520:5595");

export const VOICES = ["River", "Brian"]; // Manu's demo-day voices
export function LangChip({ label, on, onClick, w = 171 }: { label: string; on: boolean; onClick: () => void; w?: number }) {
  return (
    <button onClick={onClick} style={w ? { width: w } : undefined} className={`${on ? "bg-white" : "bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid"} content-stretch cursor-pointer flex h-[40px] items-center justify-center px-[16px] relative rounded-[20px] shrink-0`} data-name={`Option · ${label}`}>
      <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${on ? "text-[#16181c]" : "text-[#f4f6f8]"} text-[14px] whitespace-nowrap`}>{label}</p>
    </button>
  );
}

export function RadioRow({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className="content-stretch cursor-pointer flex gap-[14px] items-center py-[14px] relative shrink-0 w-full" data-name={`Option · ${label}`}>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Text">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px] text-left whitespace-nowrap">{label}</p>
      </div>
      {on ? (
        <div className="relative shrink-0 size-[22px]" data-name="radio"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadio} /></div>
      ) : (
        <div className="border-[1.5px] border-[rgba(255,255,255,0.35)] border-solid relative rounded-[11px] shrink-0 size-[22px]" data-name="radio" />
      )}
    </button>
  );
}
export const RowDivider = () => <div className="bg-[rgba(255,255,255,0.08)] h-px relative shrink-0 w-full" data-name="divider" />;

export function Switch({ on }: { on: boolean }) {
  // ON = the exported Figma switch; OFF = the Toggle component's Off variant (track rgba(255,255,255,.18), knob left).
  return on ? (
    <div className="h-[32px] relative shrink-0 w-[52px]" data-name="switch"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSwitch} /></div>
  ) : (
    <div className="h-[32px] relative shrink-0 w-[52px] rounded-[16px] bg-[rgba(255,255,255,0.18)]" data-name="switch">
      <div className="absolute left-[3px] top-[3px] size-[26px] rounded-[13px] bg-white" />
    </div>
  );
}

export default function Component06HowManuTalks() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  const [lang, setLang] = usePref<string>("pref/lang");
  const [exp, setExp] = usePref<string>("pref/exp");
  const [first, setFirst] = usePref<boolean>("pref/first");
  const [voice, setVoice] = usePref<string>("pref/voice");
  return (
    <div className="relative size-full" data-node-id="520:3431" style={BG} data-name="06 · How Manu talks">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[162px] top-[148px] w-[350px]" data-node-id="520:3432" data-name="Content">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full" data-node-id="520:3433">How should I talk to you?</p>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3434" data-name="Language">
          <Eyebrow node="520:3435">Language</Eyebrow>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="520:3436" data-name="Choice · Language">
            <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-node-id="I520:3436;520:5567" data-name="Options">
              {["English", "Nederlands", "Italiano", "中文"].map(l => <LangChip key={l} label={l} on={lang === l} onClick={() => setLang(l)} />)}
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3437" data-name="Explanations">
          <Eyebrow node="520:3438">Explanations</Eyebrow>
          <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-node-id="520:3439" data-name="Choice · Explanations">
            {["Short", "Only what is different", "Step by step", "Everything, slowly"].map((l, i) => (
              <div key={l} className="contents">{i > 0 && <RowDivider />}<RadioRow label={l} on={exp === l} onClick={() => setExp(l)} /></div>
            ))}
          </div>
        </div>
        {/* Manu's voice (the demo-day voices River and Brian, app/manu-voices.json in manu-demo): chosen per visit, never saved */}
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Voice">
          <Eyebrow node="">Voice</Eyebrow>
          <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Choice · Voice">
            {VOICES.map(v => <LangChip key={v} label={v} on={voice === v} onClick={() => setVoice(v)} />)}
          </div>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#b9cad2] text-[13px] w-full">River is calm and warm, Brian is deep and calm. For this visit only, never saved.</p>
        </div>
        <button onClick={() => setFirst(!first)} className={`${Glass} content-stretch cursor-pointer flex gap-[14px] items-center px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full`} data-node-id="520:3440" data-name="Toggle · May speak first">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative text-left" data-name="Text">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full">Manu may speak first</p>
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full">Only when driving is calm. Say “quiet” any time.</p>
          </div>
          <Switch on={first} />
        </button>
        <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:3441" data-name="Preview">
          <Eyebrow node="520:3442">Preview</Eyebrow>
          <ManuNote node="520:3443" orb="520:3444" textNode="520:3445" text={`“${T.steer} is hands-on. Keep your hands on the wheel.”`} />
        </div>
      </div>
      <BottomFade node="520:3446" />
      <TopFade node="520:3447" />
      <StatusBar node="520:3448" />
      <TopBack node="520:3449" btn="520:3450" />
      <Progress node="520:3451" step={4} />
      <Btn />
      <HomeIndicator node="520:3459" />
    </div>
  );
}

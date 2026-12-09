// Figma frame 520:4722 · "48 · Preferences" — generated from Figma (get_design_context). Choices are live.
import type React from "react";
import { useState } from "react";
import { useVar, setVar, usePref } from "../runtime/store";
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, Eyebrow, Glass } from "./_chrome";
import { LangChip, RadioRow, RowDivider, Switch, VOICES } from "./S06";
import { imgNfc18 } from "./S33";
import { CARS, CAR_KEYS, setKnown, type KnownKey } from "../data/cars";
// Car you know: the four demo cars of frame 62, or a first car
const KNOWN: [KnownKey, string][] = [...CAR_KEYS.map(k => [k, CARS[k].short] as [KnownKey, string]), ["first", "First car"]];
const Section = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name={t}><Eyebrow>{t}</Eyebrow>{children}</div>
);
const Wrap = ({ children }: { children: React.ReactNode }) => <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Options">{children}</div>;
export default function Component48Preferences() {
  const [lang, setLang] = usePref<string>("pref/lang"), [exp, setExp] = usePref<string>("pref/exp"), [first, setFirst] = usePref<boolean>("pref/first"), [look, setLook] = usePref<string>("pref/look"), [voice, setVoice] = usePref<string>("pref/voice");
  const car = String(useVar("car/key"));
  return (
    <div className="relative size-full" data-node-id="520:4722" style={BG} data-name="48 · Preferences">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] pb-[166px] top-[132px] w-[350px]" data-node-id="520:4723" data-name="Content">
        <Section t="Language"><Wrap>{["English", "Nederlands", "Italiano", "中文"].map(l => <LangChip key={l} label={l} on={lang === l} onClick={() => setLang(l)} />)}</Wrap></Section>
        <Section t="Explanations">
          <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Choice · Explanations">
            {["Short", "Only what is different", "Step by step", "Everything, slowly"].map((l, i) => <div key={l} className="contents">{i > 0 && <RowDivider />}<RadioRow label={l} on={exp === l} onClick={() => setExp(l)} /></div>)}
          </div>
        </Section>
        <Section t="Voice">
          <Wrap>{VOICES.map(v => <LangChip key={v} label={v} on={voice === v} onClick={() => setVoice(v)} />)}</Wrap>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#b9cad2] text-[13px] w-full">River is calm and warm, Brian is deep and calm. For this visit only, never saved.</p>
        </Section>
        <button onClick={() => setFirst(!first)} className={`${Glass} content-stretch cursor-pointer flex gap-[14px] items-center px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full`} data-name="Toggle · May speak first">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative text-left">
            <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px] w-full">Manu may speak first</p>
            <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] w-full">Only when driving is calm. Say “quiet” any time.</p>
          </div>
          <Switch on={first} />
        </button>
        <Section t="Car you know"><Wrap>{KNOWN.map(([k, s]) => <LangChip key={k} label={s} w={111} on={car === k} onClick={() => setKnown(k)} />)}</Wrap></Section>
        <Section t="Look"><Wrap>{["None", "Cap", "Beanie", "Headphones", "Bow", "Antenna"].map(l => <LangChip key={l} label={l} w={111} on={look === l} onClick={() => setLook(l)} />)}</Wrap></Section>
        <div className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full" data-name="Note">
          <div className="relative shrink-0 size-[18px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNfc18} /></div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[18px] min-w-px relative text-[#b9cad2] text-[13px]">Changes are written to the keychain the next time you tap it while parked.</p>
        </div>
        <div className="bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name="Button · Save changes">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">Save changes</p>
        </div>
      </div>
      <div className="absolute h-[154px] left-0 top-[690px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(53, 73, 92, 0) 0%, rgba(64, 85, 104, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="520:4743" />
      <TopBack node="520:4744" btn="520:4745" title="Preferences" />
      <TabBar active="keychain" />
      <HomeIndicator node="520:4752" />
    </div>
  );
}

// Figma frame 521:3523 · "54 · Manual path · lesson in manual order" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TabBar, Eyebrow, Glass } from "./_chrome";
import { CloseExit } from "./S22";
import { PageRow } from "./S35";
import { useToday } from "../data/cars";
import { own } from "./_chrome";
import { runActs } from "../runtime/proto";
const imgCheck = A("54/imgCheck", "629:23");
const imgChev = A("54/imgChev", "629:27");
const imgChevDim = A("54/imgChev1", "629:58");
type St = "done" | "next" | "later";
const CH: [string, string, St, string][] = [
  ["What it is", "About Assisted Driving", "done", "Taught"],
  ["Where and how fast", "Traffic-Aware Cruise Control: Before Using", "done", "Taught"],
  ["Switching on", "Traffic-Aware Cruise Control: Using", "next", "Up next"],
  ["Following distance", "Traffic-Aware Cruise Control: Following Distance", "later", "Later"],
  ["Taking over", "Canceling Traffic-Aware Cruise Control and Autosteer", "later", "Page saved"],
  ["Lane changes", "Autosteer: Auto Lane Change", "later", "Not yet in Manu"],
  ["Messages on the screen", "Autosteer: Take Over Immediately", "later", "Later"],
  ["Hands on the wheel", "Autosteer: Driver Attentiveness", "later", "Later"],
  ["Ignored warnings", "Driver Attentiveness: Assisted Driving Suspension", "later", "Later"],
  ["What it can miss", "Assisted Driving Limitations and Warnings", "later", "Later"],
];
export function Chapter({ n, t, s, st, label, onClick }: { n: number; t: string; s: string; st: St; label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className={`${st === "next" ? "bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.18)] border-solid " : ""}content-stretch cursor-pointer flex gap-[12px] items-center overflow-clip px-[12px] py-[8px] relative rounded-[12px] shrink-0 w-[350px]`} data-name={`Chapter ${n} · ${t} · ${st}`}>
      {st === "done" ? (
        <div className="bg-[#f4f6f8] content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]" data-name="Step"><div className="relative shrink-0 size-[12px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCheck} /></div></div>
      ) : (
        <div className={`${st === "next" ? "border-[#f4f6f8]" : "border-[rgba(185,202,210,0.35)]"} border-[1.2px] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[11px] shrink-0 size-[22px]`} data-name="Step">
          <p className={`[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 ${st === "next" ? "text-[#f4f6f8]" : "text-[rgba(185,202,210,0.8)]"} text-[11px] text-left whitespace-nowrap`}>{n}</p>
        </div>
      )}
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px overflow-clip relative text-left" data-name="Text">
        <p className={`${st === "next" ? "font-['Geist:Medium'] font-medium" : "font-['Geist:Regular'] font-normal"} relative shrink-0 ${st === "later" ? "text-[rgba(185,202,210,0.8)]" : "text-[#f4f6f8]"} text-[15px] w-full`}>{t}</p>
        <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[11px] text-[rgba(255,255,255,0.5)] w-full">{s}</p>
      </div>
      <p className={`[word-break:break-word] ${st === "next" ? "font-['Geist:Medium'] font-medium text-[rgba(255,184,64,0.9)]" : st === "done" ? "font-['Geist:Regular'] font-normal text-[rgba(185,202,210,0.9)]" : "font-['Geist:Regular'] font-normal text-[rgba(185,202,210,0.8)]"}${label === "Not yet in Manu" ? " opacity-70" : ""} leading-[normal] relative shrink-0 text-[12px] text-left whitespace-nowrap`}>{label}</p>
      <div className="relative shrink-0 size-[14px]" data-name="chev"><img alt="" className="absolute block inset-0 max-w-none size-full" src={st === "later" ? imgChevDim : imgChev} /></div>
    </button>
  );
}
const Rail = () => <div className="h-[2px] overflow-clip relative shrink-0 w-[350px]" data-name="rail"><div className="absolute bg-[rgba(185,202,210,0.6)] h-[2px] left-[22.4px] top-0 w-[1.2px]" /></div>;
export default function Component54() {
  // Tesla: the chapters of the Model Y manual (Figma). Other cars: the chapters we have from frame 62.
  const T = useToday(), tesla = T.key === "tesla";
  const chapters: [string, string, St, string][] = tesla ? CH : T.chapters.map((c, i) => [c.title, c.sub, i === 0 ? "next" : "later", i === 0 ? "Up next" : "Later"]);
  const taught = tesla ? 2 : 0;
  return (
    <div className="relative size-full" data-node-id="521:3523" style={BG} data-name="54 · Manual path · lesson in manual order">
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[60px] w-[350px]" data-node-id="521:3524" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full whitespace-nowrap" data-name="Heading">
          <Eyebrow>{T.full}, {T.system}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px]">Manual path</p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Progress">
          <div className="[word-break:break-word] content-stretch flex gap-[14px] items-end relative shrink-0 whitespace-nowrap" data-name="Count row">
            <div className="content-stretch flex gap-[2px] items-end relative shrink-0" data-name="Count">
              <p className="font-['Geist:Light'] font-light leading-[56px] relative shrink-0 text-[#f4f6f8] text-[56px]">{taught}</p>
              <p className="font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#b9cad2] text-[20px]">/{chapters.length}</p>
            </div>
            <div className="content-stretch flex flex-col gap-[2px] items-start leading-[normal] pb-[6px] relative shrink-0" data-name="Text">
              <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px]">chapters taught in {tesla ? T.system : T.steer}</p>
              <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]">Next: {tesla ? "Switching on" : chapters[0][0]}</p>
            </div>
          </div>
          <div className="bg-[rgba(255,255,255,0.16)] h-[4px] overflow-clip relative rounded-[2px] shrink-0 w-full" data-name="track"><div className="absolute bg-white h-[4px] left-0 rounded-[2px] top-0 bar-fill" style={{ width: Math.round(350 * taught / chapters.length) }} /></div>
        </div>
        <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[350px]" data-node-id="601:44" data-name="Chapters · in manual order">
          <div className="content-stretch flex items-start overflow-clip pb-[10px] relative shrink-0" data-name="Caption">
            <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[10px] text-[rgba(185,202,210,0.75)] tracking-[0.6px] whitespace-nowrap">{T.system.toUpperCase()} CHAPTERS, IN MANUAL ORDER{tesla ? " (EU/IE)" : ""}</p>
          </div>
          <div className="h-[8px] relative shrink-0 w-[350px]" data-name="gap" />
          {chapters.map(([t, s, st, l], i) => <div key={t} className="contents" {...(tesla ? {} : own(() => runActs([["OV", `54.${i + 1}`, "MT350"]], true)))}>{i > 0 && <Rail />}<Chapter n={i + 1} t={t} s={s} st={st} label={l} /></div>)}
          {tesla && <button className="bg-[rgba(255,255,255,0.04)] content-stretch cursor-pointer flex h-[36px] items-center overflow-clip px-[12px] relative rounded-[12px] shrink-0 w-[350px]" data-name="Other chapters · later">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Regular'] font-normal leading-[normal] min-w-px overflow-hidden relative text-[12px] text-[rgba(185,202,210,0.7)] text-ellipsis text-left whitespace-nowrap">Later in the manual: Lights, Wipers, Parking, Charging</p>
          </button>}
        </div>
        <div className="[word-break:break-word] content-stretch flex font-['Geist:Medium'] font-medium items-center justify-between relative shrink-0 w-full whitespace-nowrap" data-name="Section">
          <p className="leading-[normal] relative shrink-0 text-[11px] text-[rgba(185,202,210,0.75)] tracking-[0.88px] uppercase">Read it in the owner’s manual</p>
          <a className="block cursor-pointer leading-[0] relative shrink-0 text-[#f4f6f8] text-[14px]"><p className="leading-[normal]">All pages →</p></a>
        </div>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Pages">
          <PageRow node="521:3565" title="Taking over and switching off" meta={tesla ? "Cruise control + Autosteer: cancelling. Say “tell me more”" : `${T.system}: when it hands back. Say “tell me more”`} />
        </div>
      </div>
      <StatusBar node="521:3571" />
      <TabBar active="manual" />
      <HomeIndicator node="521:3577" />
      <CloseExit />
    </div>
  );
}

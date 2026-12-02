// Figma frame 520:3706 · "14 · Answer · Tyre pressure" — generated from Figma (get_design_context).
// AnswerCard = Answer Card (249:11632); AnswerScreen = the shared 14/14b/14c layout.
import type React from "react";
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, QuestionBubble, MoreBtn } from "./_chrome";
const imgManuAnswerReady = A("14/imgManuAnswerReady", "520:3711");
const imgIconTyre = A("14/imgIconTyre", "I520:3715;21:104");
const imgDot = A("14/imgDot", "I520:3715;21:111");
export const imgSourceBook = A("kit/sourceBook", "I520:3715;21:116;21:98");

export function AnswerCard({ node, symbolBg, icon, title, dot, tag, key1, detail, source, children }: { node?: string; symbolBg: string; icon: string; title: string; dot: string; tag: string; key1: string; detail: React.ReactNode; source: string; children?: React.ReactNode }) {
  return (
    <div className="border border-[var(--border-subtle,rgba(255,255,255,0.09))] border-solid content-stretch flex flex-col gap-[16px] items-start p-[20px] relative rounded-[var(--radius-xl,40px)] shrink-0 w-full" data-node-id={node} data-name="Answer Card">
      <div aria-hidden className="absolute backdrop-blur-[14px] bg-[var(--bg-card,rgba(5,6,8,0.78))] inset-0 pointer-events-none rounded-[var(--radius-xl,40px)]" />
      <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-name="head">
        <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius-sm,12px)] shrink-0 size-[44px]" style={{ background: symbolBg }} data-name="symbol">
          <div className="relative shrink-0 size-[24px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
        </div>
        <div className="content-stretch flex flex-col gap-[2px] items-start overflow-clip relative shrink-0" data-name="titles">
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[20px] text-[color:var(--text-primary,white)] tracking-[-0.1px] whitespace-nowrap">{title}</p>
          <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-name="tag">
            <div className="relative shrink-0 size-[6px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={dot} /></div>
            <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[12px] text-[color:var(--text-secondary,#92959a)] whitespace-nowrap">{tag}</p>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] min-w-full relative shrink-0 text-[20px] text-[color:var(--text-primary,white)] tracking-[-0.1px] w-[min-content]">{key1}</p>
      <div className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-[min-content]">{detail}</div>
      {children}
      <div className="bg-[var(--border-subtle,rgba(255,255,255,0.09))] h-px relative shrink-0 w-full" data-name="divider" />
      <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="source">
        <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSourceBook} /></div>
        <p className="[word-break:break-word] font-['Geist_Mono:Regular'] font-normal leading-[1.3] relative shrink-0 text-[11px] text-[color:var(--text-secondary,#92959a)] whitespace-nowrap">{source}</p>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)]" />
    </div>
  );
}

export function ActionChip({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid content-stretch cursor-pointer flex h-[40px] items-center justify-center px-[16px] relative rounded-[20px] shrink-0" data-name="Chip">
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[14px] whitespace-nowrap">{label}</p>
    </button>
  );
}

export function ManuRow({ img = imgManuAnswerReady, title = "Manu", sub = "Answered in 1.2 s from the manual" }: { img?: string; title?: string; sub?: string }) {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Manu row">
      <div className="relative shrink-0 size-[40px]" data-name="Manu · Answer ready"><img alt="" className="absolute block max-w-none" src={img} /></div>
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[1.2] relative shrink-0 whitespace-nowrap" data-name="Text">
        <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--text-primary,white)]">{title}</p>
        <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[12px] text-[color:var(--text-secondary,#92959a)]">{sub}</p>
      </div>
    </div>
  );
}

export function AnswerScreen({ id, name, q, card, actions, top = 130, extra, manuImg, manuTitle, manuSub }: { id: string; name: string; q: string; card: React.ReactNode; actions?: string[]; top?: number; extra?: React.ReactNode; manuImg?: string; manuTitle?: string; manuSub?: string }) {
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] w-[350px]" style={{ top }} data-name="Content">
        <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Question"><QuestionBubble flow text={q} /></div>
        <ManuRow img={manuImg} title={manuTitle} sub={manuSub} />
        {card}
        {actions && <div className="content-start flex flex-wrap gap-[8px] items-start relative shrink-0 w-full" data-name="Actions">{actions.map(a => <ActionChip key={a} label={a} />)}</div>}
      </div>
      {extra}
      <StatusBar node="" />
      <TopBack node="" btn="" title="Ask Manu" />
      <MoreBtn left={326} top={56} />
      <TabBar active="ask" />
      <HomeIndicator node="" />
    </div>
  );
}

export default function Component14AnswerTyrePressure() {
  return (
    <AnswerScreen id="520:3706" name="14 · Answer · Tyre pressure" q="What is the amber tyre icon?" actions={["Hear it", "Where is it?", "Shorter"]}
      card={<AnswerCard node="520:3715" symbolBg="rgba(245,165,36,0.16)" icon={imgIconTyre} title="Tyre pressure warning" dot={imgDot} tag="Amber, good to know"
        key1="A tyre is out of range." detail="If the icon flashes, the tyre pressure monitoring system has a fault: contact Tesla." source="Model Y Owner’s Manual, Car Status" />} />
  );
}

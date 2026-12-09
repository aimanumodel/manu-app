// Figma frame 521:3351 · "52 · Word check · Assisted Driving" — generated from Figma (get_design_context).
import type React from "react";
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, TopBack, TabBar, MoreBtn, FloatOrb, QuestionBubble, MicroCaps, Btn2 } from "./_chrome";
import { ActionChip } from "./S14";
import { useToday } from "../data/cars";
import { useViewDy } from "../runtime/proto";
const imgOrb = A("52/imgOrb", "I621:5620;621:4852");
export function CenterAnswer({ id, name, q, orbNode, orbImg, title, body, tryLabel, chips, btn, glow = { left: 23.5, top: 97.5, size: 343 } }: { id: string; name: string; q: string; orbNode: string; orbImg: string; title: React.ReactNode; body: string; tryLabel: string; chips: string[]; btn: string; glow?: { left: number; top: number; size: number } }) {
  const tight = useViewDy() < 0; // shorter view (Safari): a little more compact, so the button stays above the tab bar
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <Glow {...glow} />
      <div className={`absolute content-stretch flex flex-col ${tight ? "gap-[14px] top-[116px]" : "gap-[24px] top-[130px]"} items-start left-[20px] w-[350px]`} data-name="Content">
        <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Question"><QuestionBubble flow text={q} /></div>
        <div className="content-stretch flex items-start justify-center relative shrink-0 w-full" data-name="center">
          <FloatOrb node={orbNode.split(";")[0].slice(1)} orbNode={orbNode} w={tight ? 136 : 176} img={orbImg} name="Manu · float" />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[10px] items-center relative shrink-0 text-center w-full" data-name="Heading">
          <div className="leading-[0] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] w-full">{title}</div>
          <p className="leading-[1.4] relative shrink-0 text-[16px] text-[color:var(--text-secondary,#92959a)] w-full">{body}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-center relative shrink-0 w-full" data-name="Try">
          <MicroCaps>{tryLabel}</MicroCaps>
          <div className="flex flex-nowrap gap-[8px] items-start justify-center relative shrink-0 mx-[-12px] w-[calc(100%+24px)]" data-name="Chips">{chips.map(c => <ActionChip key={c} label={c} />)}</div>
        </div>
        <Btn2 className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" label={btn} />
      </div>
      <StatusBar node="" />
      <TopBack node="" btn="" title="Ask Manu" />
      <MoreBtn left={326} top={56} />
      <TabBar active="ask" />
      <HomeIndicator node="" />
    </div>
  );
}
export default function Component52() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return <CenterAnswer id="521:3351" name="52 · Word check · Assisted Driving" q={`Is ${T.system} self-driving?`} orbNode="I621:5620;621:4852" orbImg={imgOrb}
    title={<><p className="leading-[1.12] mb-0">{T.system}</p><p className="leading-[1.12]">is not self-driving.</p></>}
    body={T.wordCheck}
    tryLabel="Names it is mixed up with" chips={["Autopilot", "Self-Driving", "Full Self-Driving"]} btn="Got it: hands on, eyes on" />;
}

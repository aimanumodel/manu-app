// Figma frame 520:4937 · "51 · Sheet · Topic not covered yet" (overlay) — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { Sheet, SheetBody, BtnSoft, BtnDark } from "./S18";
const imgManu = A("51/imgManuWaitingForCalm", "520:4942");
export default function Component51() {
  return <ManuSheet id="520:4937" name="51 · Sheet · Topic not covered yet" img={imgManu} title="Not covered yet" sub="This topic is still ahead of you" body="Manu has not explained this topic to you yet. Ask about it while you are parked." soft="Not now" dark="Ask Manu" />;
}

export function ManuSheet({ id, name, img, title, sub, body, soft, dark, top = 570 }: { id: string; name: string; img: string; title: string; sub: string; body: string; soft: string; dark: string; top?: number }) {
  return (
    <Sheet id={id} name={name} top={top}>
      <div className="content-stretch flex gap-[14px] items-center relative shrink-0" data-name="Header">
        <div className="relative shrink-0 size-[56px]" data-name="Manu · Waiting for calm"><img alt="" className="absolute block max-w-none" src={img} /></div>
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[4px] items-start leading-[1.2] relative shrink-0 whitespace-nowrap" data-name="Titles">
          <p className="relative shrink-0 text-[#171a1f] text-[20px] tracking-[-0.1px]">{title}</p>
          <p className="relative shrink-0 text-[#6b707a] text-[12px]">{sub}</p>
        </div>
      </div>
      <SheetBody>{body}</SheetBody>
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label={soft} /><BtnDark label={dark} /></div>
    </Sheet>
  );
}

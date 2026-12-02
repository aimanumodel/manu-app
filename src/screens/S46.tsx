// Figma frame 520:4962 · "46 · Overlay · Reading aloud" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { Sheet } from "./S18";
import { BtnSoftFull } from "./S38";
import { FloatOrb } from "./_chrome";
const imgOrb = A("46/imgOrb", "I621:5584;621:4852");
const W = [8, 14, 22, 30, 18, 36, 26, 12, 20, 34, 24, 10, 16, 28, 14, 8];
export default function Component46() {
  return (
    <Sheet id="520:4962" name="46 · Overlay · Reading aloud" top={462} gap={14}>
      <div className="contents [&>*]:self-center">
        <FloatOrb node="621:5584" orbNode="I621:5584;621:4852" w={104} img={imgOrb} name="Manu · Speaking" className="relative shrink-0 self-center" />
        <div className="content-stretch flex gap-[4px] h-[40px] items-center relative shrink-0 self-center voice-wave" data-name="Voice Wave">
          {W.map((h, i) => <div key={i} className="bg-[#4d7094] relative rounded-[1.5px] shrink-0 w-[3px]" style={{ height: h, animationDelay: `${(i % 7) * -0.13}s` }} />)}
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 self-center text-[#171a1f] text-[20px] tracking-[-0.1px] whitespace-nowrap">Manu is reading it aloud</p>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] relative shrink-0 self-center text-[#6b707a] text-[13px] whitespace-nowrap">Say “quiet” or tap Stop</p>
        <BtnSoftFull label="Stop" />
      </div>
    </Sheet>
  );
}

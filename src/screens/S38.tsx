// Figma frame 520:4926 · "38 · Sheet · Erase keychain" (overlay) — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { Sheet } from "./S18";
import { BtnDanger } from "./S50";
const imgTrash = A("38/imgIconTrash", "520:4931");
export const BtnSoftFull = ({ label }: { label: string }) => (
  <div className="bg-[#eef0f2] content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name={`Button · ${label}`}>
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">{label}</p>
  </div>
);
export default function Component38() {
  return (
    <Sheet id="520:4926" name="38 · Sheet · Erase keychain" top={466}>
      <div className="bg-[#e5474d] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius-full,999px)] shrink-0 size-[52px]" data-name="glyph">
        <div className="relative shrink-0 size-[26px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrash} /></div>
      </div>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[#171a1f] text-[20px] tracking-[-0.1px] whitespace-nowrap">Erase keychain?</p>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#171a1f] text-[16px] w-[min-content]">Your preferences and saved pages will be deleted from the tag. This cannot be undone.</p>
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnDanger label="Erase keychain" /><BtnSoftFull label="Keep it" /></div>
    </Sheet>
  );
}

// Figma frame 621:4626 · "28c · Sheet · End the drive?" (overlay) — generated from Figma; hierarchy fixed in Figma (Dark, not Danger).
import { A } from "../runtime/assets";
import { Sheet } from "./S18";
import { BtnSoftFull } from "./S38";
const imgSteer = A("28c/imgIconSteering", "621:4630");
export default function C28c() {
  return (
    <Sheet id="621:4626" name="28c · Sheet · End the drive?" top={466}>
      <div className="bg-[#16181c] content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius-full,999px)] shrink-0 size-[52px]" data-name="glyph">
        <img alt="" className="absolute block max-w-none" src={imgSteer} />
      </div>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[#171a1f] text-[20px] tracking-[-0.1px] whitespace-nowrap">End the drive?</p>
      <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#171a1f] text-[16px] w-[min-content]">Park the car before you end it. Manu keeps what you practised so you can save it to your keychain.</p>
      <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons">
        <div className="bg-[#16181c] content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name="Button · End the drive">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">End the drive</p>
        </div>
        <BtnSoftFull label="Keep driving" />
      </div>
    </Sheet>
  );
}

// Figma frame 621:4285 · "37e · Your keychain · not paired" — generated from Figma (get_design_context); badge fixed in Figma.
import { BG, StatusBar, HomeIndicator, TabBar, Eyebrow } from "./_chrome";
import { KeychainStatus } from "./S39";
import { go } from "../runtime/proto";
export default function C37e() {
  return (
    <div className="relative size-full" data-node-id="621:4285" style={BG} data-name="37e · Your keychain · not paired">
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] pb-[166px] top-[60px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow>Manu keychain</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] whitespace-nowrap">Your keychain</p>
          <p className="font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] w-[min-content]">Pair a keychain and Manu remembers your choices and the pages you save. Nothing else.</p>
        </div>
        <KeychainStatus badge="Not paired" sub="No keychain paired yet" onTap={() => go("08")} />
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Actions">
          <div className="bg-white content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full"><p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">Pair your keychain</p></div>
          <div className="backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid content-stretch cursor-pointer flex h-[56px] items-center justify-center relative rounded-[28px] shrink-0 w-full"><p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[16px] whitespace-nowrap">What Manu stores, and why</p></div>
        </div>
      </div>
      <div className="absolute h-[154px] left-0 top-[690px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(53, 73, 92, 0) 0%, rgba(64, 85, 104, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[60px] left-0 to-[rgba(10,16,25,0)] top-0 via-[55%] via-[rgba(10,15,24,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node="621:4483" />
      <TabBar active="keychain" />
      <HomeIndicator node="621:4489" />
    </div>
  );
}

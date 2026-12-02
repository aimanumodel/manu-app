// Figma frame 520:4785 · "39 · Keychain erased" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, Btn1, Btn2, FloatOrb, Glass } from "./_chrome";
import { own } from "./_chrome";
import { go } from "../runtime/proto";
const imgOrb = A("39/imgOrb", "I621:5475;621:4852");
const imgNfc = A("39/imgIconNfc", "520:4794");
const imgDot = A("39/imgEllipse", "520:4799");
export function KeychainStatus({ badge, dot = imgDot, nfc = imgNfc, sub = "Random ID, encrypted", onTap }: { badge: string; dot?: string; nfc?: string; sub?: string; onTap?: () => void }) {
  return (
    <div {...(onTap ? own(onTap) : {})} className={`${Glass}${onTap ? " cursor-pointer" : ""} content-stretch flex gap-[14px] items-center overflow-clip px-[18px] py-[16px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Keychain status">
      <div className="bg-white content-stretch flex items-center justify-center relative rounded-[22px] shrink-0 size-[44px]" data-name="NFC">
        <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={nfc} /></div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px relative whitespace-nowrap" data-name="Text">
        <p className="font-['Geist:Medium'] font-medium relative shrink-0 text-[#f4f6f8] text-[15px]">Manu keychain</p>
        <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px]">{sub}</p>
      </div>
      <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex gap-[6px] items-center pl-[10px] pr-[12px] py-[6px] relative rounded-[14px] shrink-0" data-name="Badge">
        <div className="relative shrink-0 size-[6px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={dot} /></div>
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[13px] whitespace-nowrap">{badge}</p>
      </div>
    </div>
  );
}
export default function Component39KeychainErased() {
  return (
    <div className="relative size-full" data-node-id="520:4785" style={BG} data-name="39 · Keychain erased">
      <Glow node="520:4786" left={52} top={61} size={286} />
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[139px] w-[350px]" data-node-id="520:4787" data-name="Content">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5475" orbNode="I621:5475;621:4852" w={130} img={imgOrb} name="Manu · Sleep" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">Keychain erased</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]">Nothing about you is stored any more. You can pair it again any time.</p>
        </div>
        <KeychainStatus badge="Not paired" dot={imgDot} onTap={() => go("08")} />
      </div>
      <StatusBar node="520:4801" />
      <Btn2 label="Pair again" node="520:4803" />
      <Btn1 label="Back to Home" top={678} node="520:4802" />
      <HomeIndicator node="520:4804" />
    </div>
  );
}

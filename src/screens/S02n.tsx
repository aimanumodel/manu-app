// Figma frame 621:4641 · "02n · Keychain not recognised" — generated from Figma (get_design_context). Same layout as 39.
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, Glow, Btn1, Btn2, FloatOrb } from "./_chrome";
import { KeychainStatus } from "./S39";
import { NavBack, own } from "./_chrome";
import { tapLabel } from "../runtime/proto";
const imgOrb = A("02n/imgOrb", "I621:5511;621:4852");
export default function C02n() {
  return (
    <div className="relative size-full" data-node-id="621:4641" style={BG} data-name="02n · Keychain not recognised">
      <Glow node="621:4642" left={52} top={61} size={286} />
      <div className="absolute content-stretch flex flex-col gap-[22px] items-start left-[20px] top-[139px] w-[350px]" data-name="Content">
        <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0 w-full" data-name="Hero">
          <FloatOrb node="621:5511" orbNode="I621:5511;621:4852" w={130} img={imgOrb} name="Manu · Not understood" />
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[normal] relative shrink-0 text-[#f4f6f8] text-[30px] text-center whitespace-nowrap">Keychain not recognised</p>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[21px] min-w-full relative shrink-0 text-[#b9cad2] text-[15px] text-center w-[min-content]">Manu could not read this keychain. Hold it still near the phone, or continue as a new driver.</p>
        </div>
        <KeychainStatus badge="Not read" onTap={() => tapLabel("try again")} />
      </div>
      <StatusBar node="621:4657" />
      <Btn2 label="Continue as a new driver" />
      <Btn1 label="Try again" top={678} />
      <NavBack />
      <HomeIndicator node="621:4660" />
    </div>
  );
}

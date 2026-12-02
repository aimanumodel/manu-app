// Figma frame 520:3542 · "08 · Pair your keychain" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, TopBack, Progress, HomeIndicator, TopFade, KVPanel, Btn1, Btn2 } from "./_chrome";
import { own } from "./_chrome";
import { tapLabel } from "../runtime/proto";
const imgStateStart = A("08/imgStateStart", "603:4065");
const imgEllipse = A("08/imgEllipse", "520:3546");
const imgEllipse1 = A("08/imgEllipse1", "520:3547");
const imgEllipse2 = A("08/imgEllipse2", "520:3548");
const imgIconNfc = A("08/imgIconNfc", "520:3550");

export function PairingArt() {
  return (
    <div {...own(() => tapLabel("tap keychain (simulated)"))} className="h-[207px] relative shrink-0 w-full cursor-pointer" data-node-id="520:3545" data-name="Pairing">
          <div className="absolute left-[75px] size-[200px] top-[4px]" data-node-id="520:3546" data-name="Ellipse"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} /></div>
          <div className="absolute left-[95px] size-[160px] top-[24px]" data-node-id="520:3547" data-name="Ellipse"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} /></div>
          <div className="absolute left-[115px] size-[120px] top-[44px]" data-node-id="520:3548" data-name="Ellipse"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} /></div>
          <div className="absolute left-[65px] size-[220px] top-[-6px] pulse-nfc" data-node-id="603:4064" data-name="Pulse · NFC">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgStateStart} />
          </div>
          <div className="absolute bg-white content-stretch flex items-center justify-center left-[137px] overflow-clip rounded-[38px] size-[76px] top-[66px]" data-node-id="520:3549" data-name="Keychain">
            <div className="relative shrink-0 size-[30px]" data-node-id="520:3550" data-name="icon · nfc"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconNfc} /></div>
          </div>
        </div>
  );
}

export default function Component08PairYourKeychain() {
  return (
    <div className="relative size-full" data-node-id="520:3542" style={BG} data-name="08 · Pair your keychain">
      <div className="absolute content-stretch flex flex-col h-[717px] items-start justify-between left-[20px] pb-[194px] top-[148px] w-[350px]" data-node-id="520:3543" data-name="Content">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full" data-node-id="520:3544">Hold your keychain near the phone</p>
        <PairingArt />
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Medium'] font-medium gap-[6px] items-center relative shrink-0 w-full whitespace-nowrap" data-node-id="520:3551" data-name="Status">
          <p className="leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px]" data-node-id="520:3552">Waiting for the keychain…</p>
          <a className="block cursor-pointer leading-[0] relative shrink-0 text-[#6fa8dc] text-[13px]" data-node-id="520:3553">
            <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[normal] underline">Not connecting?</p>
          </a>
        </div>
        <KVPanel node="520:3554" name="Panel · Privacy" rows={[["Stored", "Random ID + your choices"], ["Never stored", "Name or location"], ["Space used", "38 / 144 bytes"]]} />
      </div>
      <div className="absolute h-[174px] left-0 top-[670px] w-[390px]" data-node-id="520:3566" style={{ backgroundImage: "linear-gradient(180deg, rgba(40, 59, 78, 0) 0%, rgba(55, 75, 94, 0.5) 28%, rgba(70, 92, 111, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <TopFade node="520:3567" />
      <StatusBar node="520:3568" />
      <TopBack node="520:3569" btn="520:3570" />
      <Progress node="520:3571" step={6} />
      <Btn2 label="I will do it later" node="520:3578" />
      <Btn1 label="Tap keychain (simulated)" top={678} node="520:3579" />
      <HomeIndicator node="520:3580" />
    </div>
  );
}

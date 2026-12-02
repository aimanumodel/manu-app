// Figma frame 621:4233 · "38h · Hold your keychain to erase" — generated from Figma (get_design_context). Same layout as 02r / 08.
import { BG, StatusBar, TopBack, HomeIndicator, TopFade, KVPanel, Btn1, Btn2 } from "./_chrome";
import { PairingArt } from "./S08";
const Link = ({ t }: { t: string }) => (
  <a className="block cursor-pointer leading-[0] relative shrink-0 text-[#6fa8dc] text-[13px]"><p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[normal] underline">{t}</p></a>
);
export default function C38h() {
  return (
    <div className="relative size-full" data-node-id="621:4233" style={BG} data-name="38h · Hold your keychain to erase">
      <div className="absolute content-stretch flex flex-col h-[717px] items-start justify-between left-[20px] pb-[194px] top-[148px] w-[350px]" data-node-id="621:4234" data-name="Content">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full">Hold your keychain near the phone to erase it</p>
        <PairingArt />
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Medium'] font-medium gap-[6px] items-center relative shrink-0 w-full whitespace-nowrap" data-name="Status">
          <p className="leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px]">Waiting for the keychain…</p>
          <Link t="Not connecting?" />
        </div>
        <KVPanel node="621:4246" name="Panel · Privacy" rows={[["Stored", "Random ID + your choices"], ["Never stored", "Name or location"], ["Space used", "74 / 144 bytes"]]} />
      </div>
      <div className="absolute h-[174px] left-0 top-[670px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(40, 59, 78, 0) 0%, rgba(55, 75, 94, 0.5) 28%, rgba(70, 92, 111, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <TopFade node="621:4259" />
      <StatusBar node="621:4260" />
      <TopBack node="621:4261" btn="621:4262" />
      <Btn2 label="Cancel, keep my keychain" />
      <Btn1 label="Tap keychain (simulated)" top={678} />
      <HomeIndicator node="621:4265" />
    </div>
  );
}

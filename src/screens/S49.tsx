// Figma frame 520:4950 · "49 · Sheet · More" (overlay) — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { Sheet } from "./S18";
import { BtnSoftFull } from "./S38";
import { own } from "./_chrome";
import { useInstall, addToHome, shareApp, ICON_ADD, ICON_SHARE } from "../runtime/install";
const imgChat = A("49/imgIconChat", "I520:4955;20:141");
const imgBook = A("49/imgIconBook", "I520:4956;20:141");
const imgKey = A("49/imgIconKey", "I520:4957;20:141");
const imgSliders = A("49/imgIconSliders", "I520:4958;20:141");
const imgShield = A("49/imgIconShield", "I520:4959;20:141");
const imgRestart = A("49/imgIconRestart", "I623:4373;20:141");
const imgChevron = A("49/imgChevron", "I520:4955;20:146");
export function LightRow({ icon, t, node, onTap }: { icon: string; t: string; node?: string; onTap?: () => void }) {
  return (
    <a {...(onTap ? own(onTap) : {})} className="bg-[#f0f2f5] content-stretch cursor-pointer flex gap-[14px] h-[64px] items-center px-[16px] py-[14px] relative rounded-[var(--radius-lg,28px)] shrink-0 w-full" data-node-id={node} data-name={`Row · ${t}`}>
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[var(--radius-sm,12px)] shrink-0 size-[40px]" data-name="leading">
        <div aria-hidden className="absolute backdrop-blur-[14px] bg-white inset-0 pointer-events-none rounded-[var(--radius-sm,12px)]" />
        <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
        <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.08)]" />
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px overflow-clip relative" data-name="text">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#171a1f] text-[14px] text-left w-full">{t}</p>
      </div>
      <div className="relative shrink-0 size-[18px]" data-name="chevron"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevron} /></div>
    </a>
  );
}
export default function Component49() {
  const { canAdd } = useInstall(); const extra = canAdd ? 2 : 1; // + Add to Home Screen, + Share Manu
  return (
    <Sheet id="520:4950" name="49 · Sheet · More" top={246 - extra * 72} gap={8}>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#6b707a] text-[10px] tracking-[1.2px] uppercase whitespace-nowrap">Go to</p>
      <LightRow node="520:4955" icon={imgChat} t="Ask Manu" />
      <LightRow node="520:4956" icon={imgBook} t="Your manual" />
      <LightRow node="520:4957" icon={imgKey} t="Your keychain" />
      <LightRow node="520:4958" icon={imgSliders} t="Preferences" />
      <LightRow node="520:4959" icon={imgShield} t="What Manu stores" />
      <LightRow node="623:4373" icon={imgRestart} t="Restart for the next driver" />
      {canAdd && <LightRow icon={ICON_ADD} t="Add Manu to your Home Screen" onTap={() => { void addToHome(); }} />}
      <LightRow icon={ICON_SHARE} t="Share Manu" onTap={() => { void shareApp(); }} />
      <div className="h-[4px] relative shrink-0 w-px" data-name="gap" />
      <BtnSoftFull label="Close" />
    </Sheet>
  );
}

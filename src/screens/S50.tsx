// Figma frame 520:4753 · "50 · What Manu stores" — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { BG, StatusBar, HomeIndicator, TopBack, TabBar, Glass, Divider } from "./_chrome";
const imgNfc = A("50/imgIconNfc", "520:4758");
const imgClock = A("50/imgIconClock", "520:4764");
const imgBook = A("50/imgIconBook1", "520:4770");
export function IconRow({ icon, t, s }: { icon: string; t: string; s: string }) {
  return (
    <div className="content-stretch flex gap-[14px] items-start py-[14px] relative shrink-0 w-full" data-name={`Row · ${t}`}>
      <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-name="Text">
        <p className="font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#f4f6f8] text-[15px] w-full">{t}</p>
        <p className="font-['Geist:Regular'] font-normal leading-[18px] relative shrink-0 text-[#b9cad2] text-[13px] w-full">{s}</p>
      </div>
    </div>
  );
}
export const BtnDanger = ({ label, className = "relative shrink-0 w-full" }: { label: string; className?: string }) => (
  <div className={`bg-[#e5484d] content-stretch cursor-pointer flex h-[56px] items-center justify-center rounded-[28px] ${className}`} data-name={`Button · ${label}`}>
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">{label}</p>
  </div>
);
export default function Component50WhatManuStores() {
  return (
    <div className="relative size-full" data-node-id="520:4753" style={BG} data-name="50 · What Manu stores">
      <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4754" data-name="Content">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full">Only what helps you drive this car.</p>
        <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`} data-name="Panel · Stores">
          <IconRow icon={imgNfc} t="On the keychain" s="A random ID, your choices and your saved pages. No name, no location. Encrypted, and never more than 144 bytes." />
          <Divider />
          <IconRow icon={imgClock} t="When it reads and writes" s="Only when you are parked and tap the keychain." />
          <Divider />
          <IconRow icon={imgBook} t="Where answers come from" s="Only this car’s owner’s manual. If it is not there, Manu says: “This information is not included in the manual. Please ask staff.”" />
        </div>
        <BtnDanger label="Erase my keychain" />
      </div>
      <StatusBar node="520:4775" />
      <TopBack node="520:4776" btn="520:4777" title="What Manu stores" />
      <TabBar active="keychain" />
      <HomeIndicator node="520:4784" />
    </div>
  );
}

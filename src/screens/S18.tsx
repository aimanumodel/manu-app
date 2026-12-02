// Figma frame 520:4806 · "18 · Sheet · Tyre pressure" (overlay) — generated from Figma (get_design_context).
import type React from "react";
import { A } from "../runtime/assets";
const imgIconTyre = A("18/imgIconTyre", "520:4812");
const imgDot = A("18/imgEllipse", "520:4816");
export const imgBookSheet = A("18/imgIconBook", "I520:4822;21:98");
export const orbGrad = (c: string) => `url("data:image/svg+xml;utf8,<svg viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(3.2 0 0 3.2 32 32)'><stop stop-color='rgba(${c},0.95)' offset='0'/><stop stop-color='rgba(${c},0.75)' offset='0.75'/><stop stop-color='rgba(${c},0.55)' offset='1'/></radialGradient></defs></svg>")`;
export const BtnSoft = ({ label }: { label: string }) => (
  <div className="bg-[#eef0f2] content-stretch cursor-pointer flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px relative rounded-[28px]" data-name={`Button · ${label}`}>
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#16181c] text-[16px] whitespace-nowrap">{label}</p>
  </div>
);
export const BtnDark = ({ label }: { label: string }) => (
  <div className="bg-[#16181c] content-stretch cursor-pointer flex flex-[1_0_0] h-[56px] items-center justify-center min-w-px relative rounded-[28px]" data-name={`Button · ${label}`}>
    <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap">{label}</p>
  </div>
);
export function Sheet({ id, name, top, gap = 16, children }: { id: string; name: string; top: number; gap?: number; children: React.ReactNode }) {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] relative size-full" data-node-id={id} data-name={name}>
      <button className="absolute bg-[rgba(0,0,0,0)] block cursor-pointer h-[844px] left-0 top-0 w-[390px]" data-name="Scrim →close" />
      <div className="absolute sheet-dark content-stretch flex flex-col items-start left-0 pb-[42px] pt-[4px] px-[20px] rounded-[var(--radius-2xl,52px)] w-[390px] sheet-in" style={{ top, gap }} data-name="Sheet">
        <div className="h-[24px] relative shrink-0 w-full" data-name="Sheet Handle"><div className="absolute bg-[#cccfd4] h-[5px] left-[175px] rounded-[3px] top-[10px] w-[40px]" data-name="grabber" /></div>
        {children}
      </div>
    </div>
  );
}
export function SheetHeader({ grad, icon, title, dot, tag }: { grad: string; icon: string; title: string; dot: string; tag: string }) {
  return (
    <div className="content-stretch flex gap-[14px] items-center relative shrink-0" data-name="Header">
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[32px] shrink-0 size-[64px]" style={{ backgroundImage: grad }} data-name="Orb">
        <div className="relative shrink-0 size-[27px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={icon} /></div>
      </div>
      <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="Titles">
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[#171a1f] text-[20px] tracking-[-0.1px] whitespace-nowrap">{title}</p>
        <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-name="Tag">
          <div className="relative shrink-0 size-[6px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={dot} /></div>
          <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.2] relative shrink-0 text-[#6b707a] text-[12px] whitespace-nowrap">{tag}</p>
        </div>
      </div>
    </div>
  );
}
export const SheetBody = ({ children }: { children: React.ReactNode }) => <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[#171a1f] text-[16px] w-[min-content]">{children}</p>;
export function SheetSection({ label, text }: { label: string; text: string }) {
  return (
    <div className="[word-break:break-word] border-[rgba(0,0,0,0.08)] border-solid border-t content-stretch flex flex-col gap-[8px] items-start pb-[6px] pt-[16px] relative shrink-0 text-[#6b707a] w-full" data-name={label}>
      <p className="font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[10px] tracking-[1.2px] uppercase whitespace-nowrap">{label}</p>
      <p className="font-['Geist:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] w-[min-content]">{text}</p>
    </div>
  );
}
export const SheetSource = ({ t }: { t: string }) => (
  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Source">
    <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookSheet} /></div>
    <p className="[word-break:break-word] font-['Geist_Mono:Regular'] font-normal leading-[1.3] relative shrink-0 text-[#6b707a] text-[11px] whitespace-nowrap">{t}</p>
  </div>
);
export default function Component18() {
  return (
    <Sheet id="520:4806" name="18 · Sheet · Tyre pressure" top={413}>
      <SheetHeader grad={orbGrad("245,165,36")} icon={imgIconTyre} title="Tyre pressure" dot={imgDot} tag="Amber, good to know" />
      <SheetBody>A tyre is out of range. If the icon flashes, the pressure monitoring system has a fault: contact Tesla.</SheetBody>
      <SheetSection label="Where it is" text="On the touchscreen, in the car status area. Manu shows it only when you are parked or when you ask." />
      <SheetSource t="Model Y Owner’s Manual, Car Status" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

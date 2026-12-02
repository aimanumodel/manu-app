// Figma frame 520:3972 · "21 · What changes" — generated from Figma (get_design_context).
// Title / "Your …" labels follow the Figma variables car/compareTitle and car/your.
import { carImg, useKnown, useToday, type Car, type CarKey } from "../data/cars";
import { BG, StatusBar, HomeIndicator, TopBack, Btn, Eyebrow, Glass, Divider, own, open3D } from "./_chrome";
import { imgClose } from "./S12";
// Two-way comparison between the car the driver knows and today's car (frame 62, "Two-way comparison"):
// the system is described, never the brand judged. Lines come from src/data/cars.ts.
export function StackRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] py-[14px] relative shrink-0 w-full">
      <p className="font-['Geist:Regular'] font-normal relative shrink-0 text-[#b9cad2] text-[13px] whitespace-nowrap">{k}</p>
      <p className="font-['Geist:Medium'] font-medium min-w-full relative shrink-0 text-[#f4f6f8] text-[15px] w-[min-content]">{v}</p>
    </div>
  );
}
export function StackPanel({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <Eyebrow>{title}</Eyebrow>
      <div className={`${Glass} content-stretch flex flex-col items-start overflow-clip px-[18px] py-[4px] relative rounded-[24px] shrink-0 w-full`}>
        {rows.map(([k, v], i) => <div key={k} className="contents">{i > 0 && <Divider />}<StackRow k={k} v={v} /></div>)}
      </div>
    </div>
  );
}
export function CarCell({ car, label }: { car: CarKey; label: string }) {
  return (
    <div {...own(() => open3D(car))} className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative cursor-pointer" data-name={`Car · ${label}`}>
      <div className="h-[90px] relative shrink-0 w-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[89.329px] left-1/2 top-[calc(50%+2px)] w-[169px]">
          <div className="absolute inset-[0.04%_0]"><img key={car} alt="" className="absolute block inset-0 max-w-none size-full" src={carImg(car, "34")} /></div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-[#b9cad2] text-[13px] whitespace-nowrap">{label}</p>
    </div>
  );
}

export function Compare({ id, name }: { id: string; name: string }) {
  const today = useToday(), known = useKnown();
  const same = !!known && known.key === today.key, first = !known;
  const title = same ? `You already know the ${today.short}` : first ? `Your first car: the ${today.short}` : `From your ${known!.short} to the ${today.short}`;
  const sub = same ? "Same car, same system. Manu only reminds you of the 3 limits."
    : first ? `${today.steer} is a hands-on system. Manu explains it from the beginning, compared with driving without it.`
    : `Both are hands-on systems. ${known!.system} and ${today.system} check you and stop differently.`;
  const both = !same && !first;
  const rows = (f: (c: Car) => string): [string, string][] => both ? [[`Your ${known!.short}`, f(known!)], [`${today.short} today`, f(today)]] : [[`${today.short} today`, f(today)]];
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] pb-[162px] top-[132px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Geist:Regular'] font-normal gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <p className="leading-[36px] relative shrink-0 text-[#f4f6f8] text-[30px] w-full">{title}</p>
          <p className="leading-[21px] relative shrink-0 text-[#b9cad2] text-[15px] w-full">{sub}</p>
        </div>
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Cars">
          {both && <CarCell car={known!.key} label={`Your ${known!.short}`} />}
          <CarCell car={today.key} label={`Today: ${today.short}`} />
          {!both && <div className="flex-[1_0_0] min-w-px" />}
        </div>
        {first && <StackPanel title="Without it" rows={[["You", "You steer, brake and keep your distance yourself, all the time."], ["With it", `${today.system} helps, but you still drive. Hands on, eyes on.`]]} />}
        <StackPanel title="Hands" rows={rows(c => c.handsLong)} />
        <StackPanel title="How it checks you" rows={rows(c => c.checksLong)} />
        <StackPanel title="If you do not respond" rows={rows(c => c.noRespLong)} />
      </div>
      <div className="absolute h-[150px] left-0 top-[694px] w-[390px]" style={{ backgroundImage: "linear-gradient(180deg, rgba(54, 74, 93, 0) 0%, rgba(65, 86, 105, 0.5) 28%, rgba(76, 98, 117, 0.86) 58%, rgba(92, 116, 135, 0.98) 100%)" }} data-name="Bottom fade" />
      <div className="absolute bg-gradient-to-b from-[rgba(9,14,22,0.96)] h-[112px] left-0 to-[rgba(12,18,28,0)] top-0 via-[55%] via-[rgba(10,16,25,0.75)] w-[390px]" data-name="Top fade" />
      <StatusBar node={id === "520:3972" ? "520:4006" : "621:3982"} />
      <TopBack node={id === "520:3972" ? "520:4007" : "621:3983"} btn={id === "520:3972" ? "520:4008" : "621:3984"} icon={imgClose} title="Before you drive" />
      <Btn label="Show me the 3 limits" />
      <HomeIndicator node={id === "520:3972" ? "520:4011" : "621:3987"} />
    </div>
  );
}
export default function Component21WhatChanges() { return <Compare id="520:3972" name="21 · What changes" />; }

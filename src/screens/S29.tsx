// Figma frames 520:4213/4242/4271/4300 · "29–32 · Moment 1–4" — generated from Figma (get_design_context + use_figma dumps).
// The "Drive cluster (official visual)" instance (State=Calm / Lines fading / Take over / You steer) is exported whole as one image,
// so every cluster detail (3D render, arcs, Manu ring, SF Pro readouts) matches Figma exactly.
import type React from "react";
import { A } from "../runtime/assets";
import { DriveScene, useDriveReady } from "../runtime/drive";
import { useToday, type Car } from "../data/cars";
import { BG, StatusBar, HomeIndicator, Btn1, Notice, Glass } from "./_chrome";
import { imgClose } from "./S12";
const CL = { 1: A("29/cluster", "520:4214"), 2: A("30/cluster", "520:4243"), 3: A("31/cluster", "520:4272"), 4: A("32/cluster", "520:4301"), 5: A("31n/cluster", "623:4257") } as Record<number, string>;
const imgSound = A("29/imgIconSoundOn", "520:4235");
const imgHands = A("29/imgIconHands", "520:4239");

function TileM({ label, value, mark, name }: { label: string; value: string; mark: React.ReactNode; name: string }) {
  return (
    <div className={`${Glass} content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px overflow-clip px-[12px] py-[14px] relative rounded-[20px] self-stretch`} data-name={name}>
      {mark}
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[10px] text-[color:var(--text-secondary,#92959a)] tracking-[1.2px] uppercase whitespace-nowrap">{label}</p>
      <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] min-w-full relative shrink-0 text-[14px] text-[color:var(--text-primary,white)] w-[min-content]">{value}</p>
    </div>
  );
}
const Icon16 = ({ src }: { src: string }) => <div className="relative shrink-0 size-[16px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={src} /></div>;

// live road scene per cluster state; the readouts (speed, Manu, PRND, range, status pill, red vignette) are the Figma layers without the 3D render
const DRIVE_STATE = { 1: "calm", 2: "fading", 3: "takeover", 4: "steer", 5: "stop", 6: "off" } as const; // 6: the system switched off for good (no stop)
const UI: Record<number, string> = { 1: "assets/cluster-ui-calm.png", 2: "assets/cluster-ui-fading.png", 3: "assets/cluster-ui-takeover.png", 4: "assets/cluster-ui-steer.png", 5: "assets/cluster-ui-stop.png", 6: "assets/cluster-ui-takeover.png" };
export function Moment({ n, id, title, sub: subIn, light, lightColor, sound, you, btn, timeline, extra, bg = BG, cluster = n, fill }: { n: number; id: string; title: string; sub: string | ((c: Car) => string); light: string; lightColor: string; sound: string; you: string; btn: React.ReactNode; timeline: string; extra?: React.ReactNode; bg?: React.CSSProperties; cluster?: number; fill?: { color: string; w: number } }) {
  const live = useDriveReady(); const car = useToday();
  const sub = typeof subIn === "function" ? subIn(car) : subIn;
  // when the driver does not respond: only some cars stop in the lane (frame 62); the others switch the system off
  const cl = cluster === 5 && !car.stopsInLane ? 6 : cluster;
  return (
    <div className="relative size-full" data-node-id={id} style={bg} data-name={`Moment ${n}`}>
      <div className="absolute h-[440px] left-0 overflow-clip rounded-bl-[34px] rounded-br-[34px] top-0 w-[390px]" data-name="Drive cluster (official visual)">
        {car.key === "tesla" ? <img alt="" className="absolute block max-w-none" src={CL[cluster]} /> : <div className="absolute inset-0 bg-[#0b111a]" data-name="Cluster (loading)" />}
        <DriveScene state={DRIVE_STATE[cl]} car={car.key} />
        {live && <img alt="" className="absolute inset-0 block size-full max-w-none pointer-events-none" src={UI[cl]} data-name="Cluster readouts" />}
      </div>
      <StatusBar node="" />
      {btn}
      <HomeIndicator node="" />
      <div className="absolute bg-[rgba(255,255,255,0.9)] border border-[rgba(255,255,255,0.3)] border-solid content-stretch cursor-pointer flex items-center justify-center left-[16px] rounded-[22px] size-[44px] top-[56px]" data-name="Close →28">
        <div className="relative shrink-0 size-[20px]"><img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} /></div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[20px] top-[462px] w-[350px]" data-name="Content">
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-name="Header">
          <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[1.2] relative shrink-0 text-[10px] text-[color:var(--accent-orb-rim,#9cb7d0)] tracking-[1.2px] uppercase whitespace-nowrap">Simulation, moment {n} of 4</p>
          <div className="content-stretch flex gap-[5px] items-center overflow-clip relative shrink-0" data-name="Progress dots">
            {[1, 2, 3, 4].map(i => i === n ? <div key={i} className="bg-[var(--text-primary,white)] h-[5px] relative rounded-[3px] shrink-0 w-[18px]" /> : <div key={i} className="bg-[var(--text-tertiary,#4a4d53)] relative rounded-[3px] shrink-0 size-[5px]" />)}
          </div>
        </div>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.12] relative shrink-0 text-[30px] text-[color:var(--text-primary,white)] tracking-[-0.3px] whitespace-nowrap">{title}</p>
        <p className="[word-break:break-word] font-['Geist:Regular'] font-normal leading-[1.4] relative shrink-0 text-[13px] text-[color:var(--text-secondary,#92959a)] w-[350px]">{sub}</p>
        <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-name="Light · Sound · You">
          <TileM name="Tile · Light" label="Light" value={light} mark={<div className={`h-[16px] relative rounded-[4px] shrink-0 w-[8px] ${n === 3 ? "flash-2hz" : n === 2 ? "flash-double" : n === 4 ? "light-breathe" : n === 1 ? "light-faint" : ""}`} style={{ background: lightColor }} data-name="light" />} />
          <TileM name="Tile · Sound" label="Sound" value={sound} mark={<Icon16 src={imgSound} />} />
          <TileM name="Tile · You" label="You" value={you} mark={<Icon16 src={imgHands} />} />
        </div>
        {extra}
      </div>
      <div className="absolute h-[22px] left-[20px] overflow-clip top-[436px] w-[350px]" data-name="Sim timeline">
        <div className="absolute bg-[rgba(255,255,255,0.1)] h-[3px] left-0 rounded-[2px] top-0 w-[350px]" data-name="Track" />
        <div className="absolute h-[3px] left-0 rounded-[2px] top-0 sim-fill" style={{ background: fill ? fill.color : "#edf2f5", width: fill ? fill.w : 87.5 * n, ["--from" as string]: `${87.5 * (n - 1)}px` }} data-name="Fill" />
        <div className="absolute bg-[#0d0f12] h-[3px] left-[86.5px] top-0 w-[2px]" />
        <div className="absolute bg-[#0d0f12] h-[3px] left-[174px] top-0 w-[2px]" />
        <div className="absolute bg-[#0d0f12] h-[3px] left-[261.5px] top-0 w-[2px]" />
        <p className="[word-break:break-word] absolute font-['Inter:Medium'] font-medium leading-[normal] left-0 not-italic text-[#b8bfc7] text-[12px] top-[7px] whitespace-nowrap">{timeline}</p>
      </div>
      <Notice left={62.5} top={112} />
    </div>
  );
}

export default function Component29() {
  return <Moment n={1} id="520:4213" title="All calm." sub={c => `${c.steer} is steering. Manu stays quiet.`} light="Faint ring, face still" lightColor="var(--text-secondary,#92959a)" sound="Silent" you="Hands on, eyes on the road"
    btn={<Btn1 label="Next moment" top={746} />} timeline="Plays by itself. Tap Next to skip." />;
}

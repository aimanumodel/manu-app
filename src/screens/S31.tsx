// Figma frame 520:4271 · "31 · Moment 3 · Take over" — Danger button (#e5484d) with the Take-over pulse ring (600:3986: In→Out 1.1 s, loop).
import { Moment } from "./S29";
export default function C31() {
  return <Moment n={3} id="520:4271" title="Take the wheel now." sub={c => `${c.steer} is handing control back to you.`} light="Red, flashing twice a second" lightColor="#e5484d" sound="Alarm" you="Steer now"
    timeline="Waiting for you. Tap when your hands are on the wheel."
    btn={<>
      <div className="absolute left-[14px] top-[740px] w-[362px] h-[68px] pointer-events-none" data-name="Take-over pulse"><div className="takeover-ring" /></div>
      <div className="absolute bg-[#e5484d] content-stretch cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[350px]" data-node-id="520:4274" data-name="Button · I have the wheel">
        <p className="[word-break:break-word] font-['Geist:Medium'] font-medium leading-[normal] relative shrink-0 text-white text-[16px] whitespace-nowrap">I have the wheel</p>
      </div>
    </>} />;
}

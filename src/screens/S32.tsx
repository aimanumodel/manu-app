// Figma frame 520:4300 · "32 · Moment 4 · You steer".
import { Moment } from "./S29";
import { Btn1 } from "./_chrome";
export default function C32() {
  return <Moment n={4} id="520:4300" title="You have the wheel." sub={c => `${c.steer} is off. You are steering.`} light="Green, then the rim breathes" lightColor="var(--status-success,#3dd68c)" sound="Soft tone" you="Keep driving. Manu stays quiet."
    btn={<Btn1 label="Back to driving" top={746} />} timeline="Simulation complete"
    extra={<a className="[word-break:break-word] block cursor-pointer font-['Geist:Medium'] font-medium leading-[0] relative shrink-0 text-[15px] text-white whitespace-nowrap" data-node-id="580:3616"><p className="leading-[normal] whitespace-pre">{`Why did it switch off?  →`}</p></a>} />;
}

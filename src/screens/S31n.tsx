// Figma frame 623:4256 · "31n · Moment 3 · No response" — shared Moment layout; red "Take over" background and cluster from Figma.
import { Moment } from "./S29";
import { useToday } from "../data/cars";
import { own } from "./_chrome";
import { go } from "../runtime/proto";
export default function C31n() {
  const car = useToday();
  return <Moment n={3} cluster={5} id="623:4256" title="You did not take the wheel." sub={c => c.noRespLong} light="Red, steady" lightColor="var(--status-critical,#e5484d)" sound="Continuous tone" you="Hands on the wheel"
    bg={{ backgroundImage: "linear-gradient(180deg, rgb(106, 28, 36) 0%, rgb(33, 20, 26) 38%, rgb(43, 47, 61) 74%, rgb(86, 104, 122) 100%)" }}
    fill={{ color: "#ffb840", w: 350 }} timeline={car.stopsInLane ? "No response: the car slows to a stop" : `No response: ${car.steer} switches off`} btn={<>
      <div {...own(() => go("32", 500))} className="absolute backdrop-blur-[10px] bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.22)] border-solid cursor-pointer flex h-[56px] items-center justify-center left-[20px] rounded-[28px] top-[746px] w-[136px]" data-name="Button · Next moment">
        <p className="font-['Geist:Medium'] font-medium leading-[normal] text-[#f4f6f8] text-[16px] whitespace-nowrap">Next moment</p>
      </div>
      <div className="absolute bg-white cursor-pointer flex h-[56px] items-center justify-center left-[164px] rounded-[28px] top-[746px] w-[206px]" data-node-id="623:4260" data-name="Button · Try this moment again">
        <p className="font-['Geist:Medium'] font-medium leading-[normal] text-[#16181c] text-[16px] whitespace-nowrap">Try this moment again</p>
      </div></>} />;
}

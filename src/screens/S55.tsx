// Figma frame 521:3621 · "55 · Troubleshooting · Why did it switch off?" — generated from Figma (get_design_context), labels fixed in Figma.
import type React from "react";
import { BG, StatusBar, HomeIndicator, TopBack, Eyebrow } from "./_chrome";
import { Option } from "./S25";
import { useToday } from "../data/cars";
export function Trouble({ id, name, eyebrow, title, options }: { id: string; name: string; eyebrow: string; title: React.ReactNode; options: string[] }) {
  return (
    <div className="relative size-full" data-node-id={id} style={BG} data-name={name}>
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow>{eyebrow}</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]">{title}</p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Options">{options.map(o => <Option key={o} label={o} />)}</div>
      </div>
      <StatusBar node="" />
      <TopBack node="" btn="" title="Troubleshooting" />
      <HomeIndicator node="" />
    </div>
  );
}
export default function C55() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return <Trouble id="521:3621" name="55 · Troubleshooting · Why did it switch off?" eyebrow="Why did it switch off? First check"
    title={`${T.steer} is hands-on: keep your hands on the steering wheel at all times. Did that help?`} options={["Yes, that was it", "No: next check", "Ask staff"]} />;
}

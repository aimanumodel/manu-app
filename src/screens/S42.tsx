// Figma frame 520:4866 · "42 · Sheet · Brake system" (overlay) — same Sheet template as 18/40 (verified via use_figma: identical structure; values below).
import { A } from "../runtime/assets";
import { Sheet, SheetHeader, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
const imgIcon = A("42/imgIconBrake", "520:4872");
const imgDot = A("42/imgEllipse", "520:4876");
export default function Component42() {
  return (
    <Sheet id="520:4866" name="42 · Sheet · Brake system" top={435}>
      <SheetHeader grad={orbGrad("229,72,77")} icon={imgIcon} title="Brake system" dot={imgDot} tag="Red, stop when possible" />
      <SheetBody>Shown at any time other than briefly at start-up: a brake system fault, or low brake fluid.</SheetBody>
      <SheetSection label="What you do" text="Press the brake pedal firmly and steadily and stop when you can do so safely. Contact Tesla immediately." />
      <SheetSource t="Model Y Owner’s Manual, Car Status" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

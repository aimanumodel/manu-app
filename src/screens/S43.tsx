// Figma frame 520:4886 · "43 · Sheet · ABS" (overlay) — same Sheet template as 18/40 (verified via use_figma: identical structure; values below).
import { A } from "../runtime/assets";
import { Sheet, SheetHeader, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
const imgIcon = A("43/imgIconAbs", "520:4892");
const imgDot = A("43/imgEllipse", "520:4896");
export default function Component43() {
  return (
    <Sheet id="520:4886" name="43 · Sheet · ABS" top={417}>
      <SheetHeader grad={orbGrad("245,165,36")} icon={imgIcon} title="ABS" dot={imgDot} tag="Amber, fault" />
      <SheetBody>It lights up briefly at start-up. Lit at any other time: the ABS has a fault and is not working.</SheetBody>
      <SheetSection label="What you do" text="The brakes still work, but stopping distances may be longer. Drive cautiously, avoid heavy braking and contact Tesla." />
      <SheetSource t="Model Y Owner’s Manual, Car Status" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

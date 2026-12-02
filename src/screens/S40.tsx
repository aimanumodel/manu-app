// Figma frame 520:4826 · "40 · Sheet · Seat belt" (overlay) — generated from Figma (get_design_context).
import { A } from "../runtime/assets";
import { Sheet, SheetHeader, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
const imgIcon = A("40/imgIconSeatbelt", "520:4832");
const imgDot = A("40/imgEllipse", "520:4836");
export default function Component40() {
  return (
    <Sheet id="520:4826" name="40 · Sheet · Seat belt" top={435}>
      <SheetHeader grad={orbGrad("229,72,77")} icon={imgIcon} title="Seat belt" dot={imgDot} tag="Red, act now" />
      <SheetBody>A seat belt for an occupied seat is not fastened. Fasten it before you drive.</SheetBody>
      <SheetSection label="Where it is" text="On the touchscreen, in the car status area. Manu shows it only when you are parked or when you ask." />
      <SheetSource t="Model Y Owner’s Manual, Car Status" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

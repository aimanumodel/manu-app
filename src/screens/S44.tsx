// Figma frame 520:4906 · "44 · Sheet · Vehicle Hold" (overlay) — same Sheet template as 18/40 (verified via use_figma: identical structure; values below).
import { A } from "../runtime/assets";
import { Sheet, SheetHeader, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
const imgIcon = A("44/imgIconHold", "520:4912");
const imgDot = A("44/imgEllipse", "520:4916");
export default function Component44() {
  return (
    <Sheet id="520:4906" name="44 · Sheet · Vehicle Hold" top={435}>
      <SheetHeader grad={orbGrad("146,149,154")} icon={imgIcon} title="Vehicle Hold" dot={imgDot} tag="Grey, information" />
      <SheetBody>Vehicle Hold is actively applying the brakes. Nothing is wrong.</SheetBody>
      <SheetSection label="Where it is" text="On the touchscreen, in the car status area. Manu shows it only when you are parked or when you ask." />
      <SheetSource t="Model Y Owner’s Manual, Car Status" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

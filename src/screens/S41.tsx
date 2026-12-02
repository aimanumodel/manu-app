// Figma frame 520:4846 · "41 · Sheet · Autosteer" (overlay) — same Sheet template as 18/40 (verified via use_figma: identical structure; values below).
import { A } from "../runtime/assets";
import { Sheet, SheetHeader, SheetBody, SheetSection, SheetSource, BtnSoft, BtnDark, orbGrad } from "./S18";
const imgIcon = A("41/imgIconSteering", "520:4852");
const imgDot = A("41/imgEllipse", "520:4856");
export default function Component41() {
  return (
    <Sheet id="520:4846" name="41 · Sheet · Autosteer" top={435}>
      <SheetHeader grad={orbGrad("77,163,245")} icon={imgIcon} title="Autosteer" dot={imgDot} tag="Grey or blue, status" />
      <SheetBody>Grey: available but not steering. Blue: Autosteer is steering, and the lane edges show in blue.</SheetBody>
      <SheetSection label="When it cancels" text="A chime sounds and the icon turns grey or disappears. Keep your hands on the wheel and steer." />
      <SheetSource t="Model Y Owner’s Manual, Autosteer" />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="Buttons"><BtnSoft label="Hear it" /><BtnDark label="Done" /></div>
    </Sheet>
  );
}

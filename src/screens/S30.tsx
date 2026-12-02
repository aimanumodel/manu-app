// Figma frame 520:4242 · "30 · Moment 2 · Lines fading" (shared Moment layout, values from Figma).
import { Moment } from "./S29";
import { Btn1 } from "./_chrome";
export default function C30() {
  return <Moment n={2} id="520:4242" title="Lines are fading." sub="The car may soon hand the wheel back." light="Amber, double flash, then still" lightColor="#f5a524" sound="Double tone" you="Get ready to steer"
    btn={<Btn1 label="Next moment" top={746} />} timeline="Plays by itself. Tap Next to skip." />;
}

// Figma frame 520:4126 · "25 · Quick check (yes / no)" — generated from Figma (get_design_context).
import { BG, StatusBar, HomeIndicator, TopBack, Eyebrow, Glass } from "./_chrome";
import { useToday } from "../data/cars";
export function Option({ label, node }: { label: string; node?: string }) {
  return (
    <a className={`${Glass} cursor-pointer content-stretch flex items-center pl-[20px] pr-[16px] py-[18px] relative rounded-[22px] shrink-0 w-full`} data-node-id={node} data-name={`Option · ${label}`}>
      <p className="[word-break:break-word] flex-[1_0_0] font-['Geist:Medium'] font-medium leading-[normal] min-w-px relative text-[#f4f6f8] text-[15px] text-left">{label}</p>
    </a>
  );
}
export default function Component25QuickCheckYesNo() {
  const T = useToday(); // today's demo car (src/data/cars.ts)
  return (
    <div className="relative size-full" data-node-id="520:4126" style={BG} data-name="25 · Quick check (yes / no)">
      <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[20px] top-[132px] w-[350px]" data-node-id="520:4127" data-name="Content">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Heading">
          <Eyebrow node="520:4129">Quick check, one per block</Eyebrow>
          <p className="font-['Geist:Regular'] font-normal leading-[1.12] min-w-full relative shrink-0 text-[#f4f6f8] text-[30px] w-[min-content]" data-node-id="520:4130">Do you know what {T.steer} can miss?</p>
        </div>
        <div className="content-stretch cursor-pointer flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="520:4131" data-name="Options">
          <Option node="520:4132" label="Yes, I know" />
          <Option node="520:4134" label="No, or not sure" />
        </div>
      </div>
      <StatusBar node="520:4138" />
      <TopBack node="520:4139" btn="520:4140" title="Quick check" />
      <HomeIndicator node="520:4142" />
    </div>
  );
}

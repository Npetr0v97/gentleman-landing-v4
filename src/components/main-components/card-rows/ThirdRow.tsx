import { CARD_BACKGROUNDS } from "@/constants";
import { FadeIn } from "@/components/shared";

import Card from "../Card";

export default function ThirdRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn
        delay={600}
        className="w-full lg:min-w-[250px] lg:w-auto lg:flex-1"
      >
        <Card
          title="Trade without getting hunted."
          description={
            <>
              MEV-resistant routing. <br />
              No frontrunning. No sandwich attacks.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.TRADE_WITHOUT_GETTING_HUNTED}
        />
      </FadeIn>
      <FadeIn delay={200} className="w-full lg:w-[780px] lg:flex-none">
        <Card
          title="Your strategy. Your rules."
          description={
            <>
              If/then triggers. Multi-step sequences. <br />
              Conditional exits. What others do manually, you run on autopilot.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.YOUR_STRATEGY}
        />
      </FadeIn>
    </div>
  );
}

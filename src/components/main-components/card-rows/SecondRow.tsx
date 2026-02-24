import { CARD_BACKGROUNDS } from "@/constants";
import { FadeIn } from "@/components/shared";

import Card from "../Card";

export default function SecondRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn
        delay={200}
        className="w-full lg:min-w-[250px] lg:w-auto lg:flex-1"
      >
        <Card
          title="First in. Every time."
          description={
            <>
              Proprietary execution engine. <br />
              Your orders don&apos;t wait - they cut to the front.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.FIRST_IN}
        />
      </FadeIn>
      <FadeIn delay={400} className="w-full lg:w-[780px] lg:flex-none">
        <Card
          title="See the full picture."
          description={
            <>
              Sub-second candles. Volume overlays, custom indicators, <br />
              full TradingView integration - all updating faster than anything
              on the market.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.SEE_THE_FULL_PICTURE}
        />
      </FadeIn>
    </div>
  );
}

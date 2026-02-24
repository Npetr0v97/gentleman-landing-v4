import { CARD_BACKGROUNDS } from "@/constants";
import { FadeIn } from "@/components/shared";

import Card from "../Card";

export default function FourthRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={200} className="w-full lg:w-[780px] lg:flex-none">
        <Card
          title="Leverage. On Chain."
          description={
            <>
              Long or short with full leverage. <br />
              Same interface, same speed - no platform hopping.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.LEVERAGE_ON_CHAIN}
        />
      </FadeIn>
      <FadeIn
        delay={600}
        className="w-full lg:min-w-[250px] lg:w-auto lg:flex-1"
      >
        <Card
          title="One terminal. Every chain."
          description={
            <>
              Solana, BSC, Base, and beyond - one interface.
              <br />
              No bridging and no missed opportunities.
            </>
          }
          backgroundImage={CARD_BACKGROUNDS.ONE_TERMINAL}
        />
      </FadeIn>
    </div>
  );
}

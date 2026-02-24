import { CARD_BACKGROUNDS } from "@/constants";
import { FadeIn } from "@/components/shared";

import Card from "../Card";

export default function FirstRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={200} className="w-full lg:w-[760px] lg:flex-none">
        <Card
          title="Blocks ahead. Always."
          description="Colocated infrastructure. Sub-millisecond HFT data. While others process, you've already moved."
          backgroundImage={CARD_BACKGROUNDS.BLOCKS_AHEAD}
        />
      </FadeIn>
      <FadeIn
        delay={400}
        className="w-full lg:min-w-[250px] lg:w-auto lg:flex-1"
      >
        <Card
          title="Market. Limit. Custom."
          description="Snipe at launch, graduation, or liquidity. Execute lands your position before the crowd sees it."
          backgroundImage={CARD_BACKGROUNDS.MARKET_LIMIT_CUSTOM}
        />
      </FadeIn>
    </div>
  );
}

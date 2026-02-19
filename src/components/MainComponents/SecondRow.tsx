import { FadeIn } from "@/components/shared";
import { CardHeight, CardWidth } from "@/types";

import Card from "./Card";

export default function SecondRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={200}>
        <Card
          height={CardHeight.TALL}
          width={CardWidth.NARROW}
          title="First in. Every time."
          subtitle="Land in Under One Block."
          description="Auto-buy tokens the moment they launch, graduate, or add liquidity - across any launchpad, any chain. Set your filters, set your size, and let Sniper land your position before the crowd even sees it."
        />
      </FadeIn>
      <FadeIn delay={400}>
        <Card
          height={CardHeight.TALL}
          width={CardWidth.WIDE}
          title="See the full picture."
          subtitle="Professional-Grade Charts. Built In."
          description="Sub-second real-time candles powered by the same colocated infrastructure that drives your trades. Volume overlays, custom indicators, and full TradingView integration - all updating faster than anything else on the market."
        />
      </FadeIn>
    </div>
  );
}

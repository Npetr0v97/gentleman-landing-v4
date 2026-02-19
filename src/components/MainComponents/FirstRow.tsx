import { CARD_BACKGROUNDS } from "@/constants";
import { FadeIn } from "@/components/shared";
import { CardHeight, CardWidth } from "@/types";

import Card from "./Card";

export default function FirstRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={200}>
        <Card
          height={CardHeight.TALL}
          width={CardWidth.WIDE}
          title="Blocks ahead. Always."
          subtitle="The Fastest Data on the Market"
          description="Purpose-built high-frequency trading software paired with colocated nodes. We don't just process data faster - we see it first. Millisecond advantages compound into massive edges."
        />
      </FadeIn>
      <FadeIn delay={400}>
        <Card
          height={CardHeight.TALL}
          width={CardWidth.NARROW}
          title="Market. Limit. Custom. All Optimized. Find it first. Trade it first."
          subtitle="Sub-block execution with MEV-resistant routing and priority optimization."
          description="Our proprietary execution engine and colocated infrastructure mean your orders don't wait in line — they cut to the front."
          backgroundImage={CARD_BACKGROUNDS.SMART_ROUTING}
        />
      </FadeIn>
    </div>
  );
}

import { FadeIn } from "@/components/shared";
import { CardHeight, CardWidth } from "@/types";

import Card from "./Card";

export default function FourthRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={200}>
        <Card
          height={CardHeight.SHORT}
          width={CardWidth.WIDE}
          title="Leverage. On Chain."
          subtitle="Trade Perps Directly from Execute."
          description="Go long or short with full leverage, integrated right into your workflow. Same speed, same precision, same interface - no platform hopping."
        />
      </FadeIn>
      <FadeIn delay={600}>
        <Card
          height={CardHeight.SHORT}
          width={CardWidth.NARROW}
          title="One terminal. Every chain."
          subtitle="Trade Wherever the Action Is."
          description="Solana, Ethereum, Base, and beyond — all from one interface. No bridging, no wallet switching, no missed opportunities because you were on the wrong chain."
        />
      </FadeIn>
    </div>
  );
}

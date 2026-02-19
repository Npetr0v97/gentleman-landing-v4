import { FadeIn } from "@/components/shared";
import { CardHeight, CardWidth } from "@/types";

import Card from "./Card";

export default function ThirdRow() {
  return (
    <div className="flex flex-col gap-4 px-5 lg:flex-row lg:px-16">
      <FadeIn delay={600}>
        <Card
          height={CardHeight.SHORT}
          width={CardWidth.NARROW}
          title="Trade without getting hunted."
          subtitle="Frontrunning-Proof Execution."
          description="Every order routes through MEV-resistant paths that block frontrunning and sandwich attacks."
        />
      </FadeIn>
      <FadeIn delay={200}>
        <Card
          height={CardHeight.SHORT}
          width={CardWidth.WIDE}
          title="Your strategy. Your rules."
          subtitle="Build Workflows That Think Like You."
          description="Chain actions, set conditions, and create fully custom trading logic. If/then triggers, multi-step sequences, and conditional exits. What others do manually, you run on autopilot."
        />
      </FadeIn>
    </div>
  );
}

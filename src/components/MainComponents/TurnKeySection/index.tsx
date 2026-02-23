import { FadeIn } from "@/components/shared";
import TurnkeyCard from "./TurnkeyCard";

export default function TurnKeySection() {
  return (
    <FadeIn delay={0} threshold={0.1}>
      <div className="gradient-border-special-case py-[1px]">
        <div className="flex flex-col gradient-app-background items-center py-[40px] md:py-[90px] gap-[40px]">
          <div className="flex flex-col items-center px-5 text-center lg:px-[60px]">
            <FadeIn delay={0}>
              <h2 className="text-[40px] font-bold capitalize leading-[1.45] tracking-[-0.16px] text-typo-active md:tracking-[-0.2px] md:text-[48px] lg:tracking-[-0.24px]">
                Self-Custody Wallets
              </h2>
            </FadeIn>
            <FadeIn delay={0}>
              <p className="text-[32px] font-medium leading-[1.45] tracking-[-0.1px] text-typo-sec md:text-[32px] md:tracking-[-0.14px] lg:tracking-[-0.16px]">
                Your Keys. Your Crypto.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={0}>
            <TurnkeyCard />
          </FadeIn>
        </div>
      </div>
    </FadeIn>
  );
}

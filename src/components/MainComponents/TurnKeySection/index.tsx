import TurnkeyCard from "./TurnkeyCard";

export default function TurnKeySection() {
  return (
    <div className="gradient-border-special-case py-[1px]">
      <div className="flex flex-col gradient-app-background items-center py-[40px] md:py-[90px] gap-[40px]">
        <div className="flex flex-col items-center gap-3 px-5 text-center lg:px-[60px]">
          <h2 className="text-[32px] font-bold capitalize leading-[1.45] tracking-[-0.16px] text-typo-active md:text-[40px] md:tracking-[-0.2px] lg:text-[48px] lg:tracking-[-0.24px]">
            Self-Custody Wallets
          </h2>
          <p className="text-[20px] leading-[1.45] tracking-[-0.1px] text-typo-sec md:text-[28px] md:tracking-[-0.14px] lg:text-[32px] lg:tracking-[-0.16px]">
            Your Keys. Your Crypto.
          </p>
        </div>
        <TurnkeyCard />
      </div>
    </div>
  );
}

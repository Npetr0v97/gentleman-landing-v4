import Image from "next/image";

import { FadeIn } from "@/components/shared";

export default function InviteTradeEarnCard() {
  return (
    <div className="flex flex-col gap-5 px-5 lg:px-[60px] py-8">
      <FadeIn>
        <h2 className="text-[20px] md:text-[30px] font-semibold leading-normal tracking-[-0.24px] text-white lg:w-[590px]">
          Invite. Trade. Earn.
        </h2>
      </FadeIn>
      <FadeIn>
        <Image
          src="/cards/content.webp"
          alt="Invite Trade Earn"
          width={590}
          height={400}
          className="w-full h-auto mx-auto"
        />
      </FadeIn>
      <FadeIn>
        <p className="text-[20px] leading-[1.45] tracking-[-0.1px] text-typo-sec">
          <span className="text-indigo-600">Trade</span>
          {", "}
          <span className="text-indigo-600">refer</span>
          {", and "}
          <span className="text-indigo-600">level up</span>
          {
            " to earn real rewards. Get SOL cashback on every trade, earn multi-tier referral income from your network, and collect points through trading and quests to unlock higher reward rates and future perks."
          }
        </p>
      </FadeIn>
    </div>
  );
}

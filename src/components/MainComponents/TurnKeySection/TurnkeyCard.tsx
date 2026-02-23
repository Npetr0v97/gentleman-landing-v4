import { Lock } from "lucide-react";

import TurnkeyLogo from "@/components/icons/TurnkeyLogo";
import { FadeIn, FiveXMarks } from "@/components/shared";
import { TURNKEY_WALLETS } from "@/constants";

import WalletCard from "./WalletCard";

export default function TurnkeyCard() {
  return (
    <div className="mx-2 rounded-lg border border-section-fill-1 bg-dark-blur-60 px-1.5 md:px-5 py-2.5 md:py-5 lg:mx-16">
      <div className="overflow-hidden rounded-[5px] backdrop-blur-[3px]">
        <div className="flex flex-col gap-8 gradient-app-background p-5 lg:flex-row lg:items-stretch lg:gap-0 lg:px-10 py-5 md:py-12 lg:py-5">
          {/* Left Section - Visual */}
          <div className="flex flex-col lg:flex-1">
            {/* Visual - Blurred wallets with Turnkey overlay */}
            <FadeIn delay={200}>
              <div className="relative h-[450px] w-full max-w-[450px] overflow-hidden flex flex-1 items-center mx-auto lg:mx-0">
                {/* Blurred wallet cards */}
                <div className="absolute ml-2.5 left-1/2 -translate-x-1/2 flex gap-5 blur-[10px]">
                  <div className="flex flex-col gap-5 -translate-y-4">
                    {TURNKEY_WALLETS.slice(0, 4).map((wallet) => (
                      <WalletCard key={wallet.name} {...wallet} />
                    ))}
                  </div>
                  <div className="flex flex-col gap-5 translate-y-4">
                    {TURNKEY_WALLETS.slice(4).map((wallet) => (
                      <WalletCard key={wallet.name} {...wallet} />
                    ))}
                  </div>
                </div>

                {/* Turnkey overlay */}
                <div className="relative h-[450px] w-full max-w-[450px] z-10 flex flex-col items-center justify-center rounded-[20px]">
                  <div className="absolute inset-0 bg-[radial-gradient(50%_50%_at_50%_50%,hsl(var(--special-case-stroke)/0.85)_0%,rgba(0,0,0,0.01)_75%)]" />
                  <div className="relative flex flex-col justify-center items-center gap-2 -translate-x-0.5">
                    <Lock
                      className="h-[60px] w-[60px] text-white"
                      strokeWidth={1.5}
                    />
                    <TurnkeyLogo />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Section - Text Content */}
          <div className="flex flex-col gap-3 md:gap-5 lg:flex-1 lg:items-end lg:gap-[120px] lg:py-5">
            <FadeIn delay={200} className="hidden lg:block">
              <FiveXMarks />
            </FadeIn>
            <div className="flex w-full flex-col">
              <FadeIn
                delay={200}
                className="w-full justify-center flex lg:hidden mb-3"
              >
                <FiveXMarks />
              </FadeIn>
              <FadeIn delay={400}>
                <h4 className="text-[20px] font-bold leading-[1.45] tracking-[-0.14px] text-typo-active text-center md:text-[32px] md:tracking-[-0.2px] lg:text-left">
                  Secured by{" "}
                  <span className="text-special-case-stroke">Turnkey</span>.
                  <br />
                  Controlled by{" "}
                  <span className="text-special-case-stroke">You</span>.
                </h4>
              </FadeIn>
              <FadeIn delay={600}>
                <p className="text-[14px] font-sans font-normal leading-[36px] tracking-[-0.07px] text-typo-sec text-center md:font-[inherit] md:leading-[1.45] md:text-[20px] md:tracking-[-0.1px] lg:text-left sm:mt-[12px] md:mt-[20px] lg:mt-[120px]">
                  True self-custody backed by Turnkey&apos;s institutional-grade
                  infrastructure. Air-gapped architecture protects your private
                  keys from vulnerabilities while enabling seamless recovery and
                  cross-chain management.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FadeIn, SlideInLeft } from "@/components/shared";
import AnimatedExeDecor from "../shared/AnimatedExeDecor";
import Divider from "../shared/Divider";
import InviteTradeEarnCard from "./InviteTradeEarnCard";

export default function LastFeaturesSection() {
  return (
    <div>
      <div className="flex bg-black flex-col gap-3 px-5 pb-[60px] lg:flex-row lg:px-[60px] mt-[80px]">
        {/* API Card */}
        <FadeIn delay={0} className="lg:flex-1">
          <div className="relative flex h-[240px] w-full flex-col justify-end overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-5 pb-5">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 z-10"
            >
              <ExternalLink className="cursor-pointer w-[14] h-[14] text-icon-light hover:text-icon-active transition-colors" />
            </a>
            <div className="absolute top-0 left-0 w-full h-[60%]">
              <div className="relative w-full h-full">
                <Image
                  src="/cards/api.webp"
                  alt=""
                  fill
                  className="object-cover [object-position:center_-50px] md:[object-position:center_-50px] lg:[object-position:center_-50px]"
                />
              </div>
            </div>
            <h3 className="relative z-10 font-sans font-bold text-[24px] leading-normal tracking-[-0.16px] text-white">
              Complete Programmatic Access
            </h3>
            <p className="relative z-10 text-[16px] font-normal leading-normal tracking-[-0.08px] text-typo-sec">
              Full API access to every feature. <br />
              Build dashboards, integrate your stack, or automate workflows.
              Your code, our infrastructure.
            </p>
          </div>
        </FadeIn>

        {/* Support Card */}
        <FadeIn delay={600} className="lg:flex-1">
          <div className="relative flex h-[240px] w-full flex-col justify-end overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-5 pb-5">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 right-3 z-10"
            >
              <ExternalLink className="cursor-pointer w-[13.5px] h-[13.5px] text-icon-light hover:text-icon-active transition-colors" />
            </a>
            <div className="absolute top-0 left-0 w-full h-[60%]">
              <div className="relative w-full h-full">
                <Image
                  src="/cards/support.webp"
                  alt=""
                  fill
                  className="object-cover [object-position:center_-10px] md:[object-position:center_-50px] lg:[object-position:center_-50px]"
                />
              </div>
            </div>
            <h3 className="relative z-10 font-sans font-bold text-[24px] leading-normal tracking-[-0.16px] text-white">
              24/7 Support
            </h3>
            <p className="relative z-10 text-[16px] font-normal leading-normal tracking-[-0.08px] text-typo-sec">
              Got a question?
              <br />
              Our team is standing by around the clock - ready to help you move
              forward, not sit on hold.
            </p>
          </div>
        </FadeIn>
      </div>

      {/* They Trade, You Earn Section */}
      <div className="flex items-end justify-between gap-3 px-5 pt-[60px] lg:px-[60px]">
        <SlideInLeft>
          <h2 className="font-sans font-semibold text-[24px] md:text-[48px] leading-normal tracking-[-0.32px] text-white">
            They Trade, You Earn.
          </h2>
        </SlideInLeft>
        <AnimatedExeDecor />
      </div>

      <div className="px-5 lg:px-[60px] mt-1">
        <Divider />
      </div>

      <div className="mt-[60px] mb-[40px] lg:mb-[140px]">
        <InviteTradeEarnCard />
      </div>
    </div>
  );
}

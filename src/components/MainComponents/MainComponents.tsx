import { FadeIn } from "@/components/shared";
import { CHAIN_ITEMS, DEX_ITEMS } from "@/constants";

import AnimatedExeDecor from "./AnimatedExeDecor";
import Background from "./Background";
import BrandRows from "./BrandRows";
import FirstRow from "./FirstRow";
import FourthRow from "./FourthRow";
import Header from "./Header";
import LastFeaturesSection from "./LastFeaturesSection";
import OrderTypesSection from "./OrderTypesSection";
import SecondRow from "./SecondRow";
import ThirdRow from "./ThirdRow";
import TradersDemandSection from "./TradersDemandSection";
import TurnKeySection from "./TurnKeySection";
export default function MainComponents() {
  return (
    <section className="flex flex-col bg-black">
      {/* Header is sticky only within this wrapper — stops sticking before LastFeaturesSection */}
      <div>
        <Header />
        <Background>
          <div className="flex pt-[220px] flex-col gap-8 py-8">
            <FirstRow />
            <SecondRow />
            <div className="flex flex-col gap-3 lg:px-[80px] md:px-[40px] px-[12px] pt-[60px] pb-[120px]">
              <FadeIn>
                <BrandRows items={CHAIN_ITEMS} movesForward={true} />
              </FadeIn>
              <FadeIn>
                <BrandRows items={DEX_ITEMS} movesForward={false} />
              </FadeIn>
            </div>
            <TradersDemandSection />
            <div className="flex h-20 w-full items-end justify-between px-[40px] lg:px-[115px]">
              <AnimatedExeDecor />
            </div>
            <OrderTypesSection />
            <div className="my-[60px] md:my-[100px] flex flex-col gap-8 lg:my-[160px]">
              <ThirdRow />
              <FourthRow />
            </div>
          </div>
        </Background>
        <FadeIn>
          <TurnKeySection />
        </FadeIn>
      </div>
      <LastFeaturesSection />
    </section>
  );
}

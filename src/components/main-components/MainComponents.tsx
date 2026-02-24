import { FadeIn } from "@/components/shared";
import { CHAIN_ITEMS, DEX_ITEMS } from "@/constants";

import Background from "./Background";
import BrandRows from "./BrandRows";
import FirstRow from "./card-rows/FirstRow";
import FourthRow from "./card-rows/FourthRow";
import Header from "./Header";
import LastFeaturesSection from "./LastFeaturesSection";
import OrderTypesSection from "./order-types-section";
import SecondRow from "./card-rows/SecondRow";
import ThirdRow from "./card-rows/ThirdRow";
import TradersDemandSection from "./TradersDemandSection";
import TurnKeySection from "./turnkey-section";
export default function MainComponents() {
  return (
    <section className="flex flex-col bg-black">
      {/* Header is sticky only within this wrapper — stops sticking before LastFeaturesSection */}
      <div>
        <Header />
        <Background>
          <div className="flex pt-[220px] flex-col gap-4 lg:gap-8 py-8">
            <FirstRow />
            <SecondRow />
            <div className="flex flex-col gap-3 lg:px-[80px] md:px-[40px] px-[12px] pt-[60px] pb-[50px] md:pb-[80px] lg:pb-[120px]">
              <FadeIn>
                <BrandRows items={CHAIN_ITEMS} movesForward={true} />
              </FadeIn>
              <FadeIn>
                <BrandRows items={DEX_ITEMS} movesForward={false} />
              </FadeIn>
            </div>
            <TradersDemandSection />
            <OrderTypesSection />
            <div className="my-[60px] md:my-[100px] flex flex-col gap-4 lg:gap-8 lg:my-[140px]">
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

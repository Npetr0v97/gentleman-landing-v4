import AnimatedDecorFooter from "./AnimatedDecorFooter";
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
      <Header />
      <Background>
        <div className="flex mt-[220px] flex-col gap-8 py-8">
          <FirstRow />
          <SecondRow />
          <div className="flex flex-col gap-3 pt-[60px] pb-[120px]">
            <BrandRows />
            <BrandRows />
          </div>
          <TradersDemandSection />
          <AnimatedDecorFooter />
          <OrderTypesSection />
          <div className="my-[60px] md:my-[100px] flex flex-col gap-8 lg:my-[160px]">
            <ThirdRow />
            <FourthRow />
          </div>
        </div>
      </Background>
      <TurnKeySection />
      <LastFeaturesSection />
    </section>
  );
}

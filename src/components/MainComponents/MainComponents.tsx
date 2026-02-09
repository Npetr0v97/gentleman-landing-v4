import Image from "next/image";

import Background from "./Background";
import BrandRows from "./BrandRows";
import FirstRow from "./FirstRow";
import Header from "./Header";
import OrderTypesSection from "./OrderTypesSection";
import SecondRow from "./SecondRow";
import TradersDemandSection from "./TradersDemandSection";
import AnimatedDecorFooter from "./AnimatedDecorFooter";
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
        </div>
      </Background>
    </section>
  );
}

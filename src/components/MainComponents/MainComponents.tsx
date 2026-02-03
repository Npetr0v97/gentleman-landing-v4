import Image from "next/image";

import Background from "./Background";
import BrandRows from "./BrandRows";
import FirstRow from "./FirstRow";
import Header from "./Header";
import OrderTypesSection from "./OrderTypesSection";
import SecondRow from "./SecondRow";
import TradersDemandSection from "./TradersDemandSection";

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
          <footer className="flex h-20 w-full items-end justify-between lg:px-[100px]">
            <Image
              src="/globe.svg"
              alt=""
              width={70}
              height={70}
              className="shrink-0"
            />
          </footer>
          <OrderTypesSection />
        </div>
      </Background>
    </section>
  );
}

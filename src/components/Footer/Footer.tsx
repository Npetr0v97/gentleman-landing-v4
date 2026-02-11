import { CTAButton } from "@/components/shared";
import FooterDetails from "./FooterDetails";

export default function Footer() {
  return (
    <footer className="bg-black">
      <section className="relative flex h-dvh min-h-[600px] flex-col items-center justify-center gap-10 px-5">
        <div className="flex flex-col items-center text-center">
          <h2 className="font-fyodor text-[28px] md:text-[36px] lg:text-[48px] leading-normal tracking-[-0.24px] text-white">
            Engineered with Precision
          </h2>
          <p className="font-fyodor text-[22px] md:text-[28px] lg:text-[36px] capitalize leading-normal tracking-[-0.18px] text-indigo-800">
            start profiting now
          </p>
        </div>
        <CTAButton />
      </section>
      <FooterDetails />
    </footer>
  );
}

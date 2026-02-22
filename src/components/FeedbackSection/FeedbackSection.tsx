import Divider from "../MainComponents/Divider";
import FadeIn from "../shared/FadeIn";
import QnASection from "./QnASection";
import TelegramDemo from "./TelegramDemo";
export default function FeedbackSection() {
  return (
    <section className="bg-black">
      <div className="flex items-center justify-center px-5 py-[20px] md:py-[40px] px-5 md:px-40 lg:px-[160px]">
        <FadeIn delay={600}>
          <h2 className="max-w-[700px] text-center text-[24px] md:text-[32px] font-bold md:leading-[50px] tracking-[-0.16px] text-white">
            We <span className="text-indigo-600">listen</span>, we{" "}
            <span className="text-indigo-600">adapt</span>, we{" "}
            <span className="text-indigo-600">build</span> for traders who know
            what they want.
          </h2>
        </FadeIn>
      </div>
      <div>
        <FadeIn delay={200} duration={1200}>
          <TelegramDemo />
        </FadeIn>
      </div>
      <div className="pb-[40px] lg:pb-[140px]">
        <Divider />
      </div>
      <div className="mt-[10px] pb-[40px]">
        <QnASection />
      </div>
    </section>
  );
}

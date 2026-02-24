import dynamic from "next/dynamic";
import { Hero, MainComponents, Footer } from "@/components";

const FeedbackSection = dynamic(
  () => import("@/components/feedback-section").then((m) => m.FeedbackSection),
  { loading: () => <div className="h-[800px] bg-black" /> }
);

export default function Home() {
  return (
    <>
      <Hero />
      <MainComponents />
      <FeedbackSection />
      <Footer />
    </>
  );
}

import LargeContentSection from "./LargeContentSection";

export default function TradersDemandSection() {
  return (
    <LargeContentSection>
      <h2 className="text-[24px] mt-[160px] leading-[50px] tracking-tight text-typo-active lg:text-[32px]">
        Built for traders who demand{" "}
        <span className="text-typo-special-case">more</span>.
      </h2>
      <p className="text-lg mb-[160px] leading-[50px] tracking-tight text-typo-sec lg:text-2xl">
        That&apos;s just the engine. And here&apos;s what you can do with it.
      </p>
    </LargeContentSection>
  );
}

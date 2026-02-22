import { ScaleIn } from "@/components/shared";

export default function TradersDemandSection() {
  return (
    // LargeContentSection
    <div className="flex flex-col items-center justify-center gap-1 px-5 text-center lg:px-40">
      <ScaleIn delay={0}>
        <h2 className="mt-[100px] lg:mt-[160px] text-2xl font-semibold leading-[50px] tracking-tight text-typo-active lg:text-[32px]">
          Built for traders who demand{" "}
          <span className="text-typo-special-case">more</span>.
        </h2>
      </ScaleIn>
      <ScaleIn delay={0}>
        <p className="mb-[100px] lg:mb-[160px] text-lg leading-[50px] tracking-tight text-typo-sec lg:text-2xl">
          That&apos;s just the engine. And here&apos;s what you can do with it.
        </p>
      </ScaleIn>
    </div>
  );
}

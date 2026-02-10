export default function LastFeaturesSection() {
  return (
    <div>
      <div className="flex flex-col gap-3 px-5 pb-[60px] lg:flex-row lg:px-[60px] mt-[80px]">
        {/* API Card */}
        <div className="flex h-[180px] w-full flex-col items-center justify-center overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-5 py-10 lg:min-w-[250px] lg:flex-1">
          <h3 className="text-center font-fyodor text-[24px] md:text-[32px] leading-normal tracking-[-0.16px] text-white">
            Complete Programmatic Access
          </h3>
          <p className="text-center text-[14px] md:text-[16px] font-bold leading-normal tracking-[-0.08px] text-typo-sec">
            Full read/write API access to every Execute feature. Build custom
            dashboards, integrate with your existing stack, or automate entire
            workflows. Your strategy, your code, our infrastructure.
          </p>
        </div>

        {/* Support Card */}
        <div className="flex h-[180px] w-full flex-col items-center gap-5 overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black px-5 py-10 text-center lg:min-w-[250px] lg:flex-1">
          <h3 className="font-fyodor text-[24px] md:text-[32px] leading-normal tracking-[-0.16px] text-white">
            24/7 Support
          </h3>
          <p className="text-center text-[14px] md:text-[16px] font-bold leading-normal tracking-[-0.08px] text-typo-sec">
            Got a question? Our team is standing by around the clock - ready to
            help you move forward, not sit on hold.
          </p>
        </div>
      </div>
    </div>
  );
}

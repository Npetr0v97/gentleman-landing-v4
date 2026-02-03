import ProOrderDemoForm from "./ProOrderDemoForm";
export default function ProOrderTypes() {
  return (
    <div className="flex h-full flex-col">
      {/* Header placeholder */}
      <div className="h-[72px] shrink-0" />

      {/* Content */}
      <div className="flex flex-1 gap-6">
        {/* Left side - flexible */}
        <div className="flex flex-1 flex-col justify-center px-[40] py-[60px]">
          <h3 className="text-[40px] leading-tight text-typo-active">
            Beyond buy and sell.
          </h3>
          <p className="mt-1.5 max-w-[580px] text-lg leading-relaxed text-typo-sec">
            Ladder in. Scale out. Trail stops. Chain take-profits with
            stop-losses in a single setup. Stack conditional orders that fire in
            sequence - so your strategy plays out exactly as planned, even while
            you sleep.
          </p>
        </div>

        {/* Right side - fixed width */}
        <div className="flex w-[352px] shrink-0 flex-col justify-end mr-1">
          <ProOrderDemoForm />
        </div>
      </div>
    </div>
  );
}

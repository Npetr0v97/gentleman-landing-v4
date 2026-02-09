import ProOrderDemoForm from "./ProOrderDemoForm";
export default function ProOrderTypes() {
  return (
    <div className="flex h-full flex-col">
      {/* Header placeholder */}
      <div className="h-[72px] shrink-0" />

      {/* Content */}
      <div className="flex flex-1 flex-col gap-8 md:flex-row md:gap-6">
        {/* Text section - on top for small, left for lg */}
        <div className="flex flex-1 flex-col justify-center px-3 lg:px-[40px] py-6 lg:py-[60px]">
          <h3 className="text-[24px] lg:text-[40px] font-bold lg:font-normal leading-normal lg:leading-tight tracking-[-0.12px] lg:tracking-normal capitalize text-typo-active">
            Beyond buy and sell.
          </h3>
          <p className="mt-1.5 max-w-[580px] text-[14px] lg:text-lg leading-[1.45] lg:leading-relaxed tracking-[-0.07px] lg:tracking-normal text-typo-sec">
            Ladder in. Scale out. Trail stops. Chain take-profits with
            stop-losses in a single setup. Stack conditional orders that fire in
            sequence - so your strategy plays out exactly as planned, even while
            you sleep.
          </p>
        </div>

        {/* Demo - below text for small, right for lg */}
        <div className="flex w-full md:w-[352px] shrink-0 flex-col justify-end px-3 md:px-0 md:mr-1">
          <ProOrderDemoForm />
        </div>
      </div>
    </div>
  );
}

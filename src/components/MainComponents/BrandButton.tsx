import Image from "next/image";

import { CornerDecoration } from "@/components/shared";

export interface BrandItem {
  label: string;
  icon: string;
  hoverIcon: string;
  textClassName?: string;
}

export default function BrandButton({
  label,
  icon,
  hoverIcon,
  textClassName,
}: BrandItem) {
  return (
    <button
      type="button"
      className="group flex justify-center items-center relative bg-dark-blur/20 hover:bg-base-2/20 flex items-center gap-2 px-6 py-3 w-[187px] backdrop-blur-[24px] transition-colors"
    >
      <CornerDecoration />

      <div className="relative h-5 w-5">
        <Image
          src={icon}
          alt=""
          width={20}
          height={20}
          className="absolute inset-0 h-5 w-5 transition-opacity group-hover:opacity-0"
        />
        <Image
          src={hoverIcon}
          alt=""
          width={20}
          height={20}
          className="absolute inset-0 h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100"
        />
      </div>
      <span
        className={`text-sm font-bold uppercase tracking-tight text-section-fill-1 transition-colors ${textClassName ?? "group-hover:text-typo-active"}`}
      >
        {label}
      </span>
    </button>
  );
}

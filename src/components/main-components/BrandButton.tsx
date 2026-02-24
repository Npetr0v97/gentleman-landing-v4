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
      className="group flex justify-center items-center relative bg-black flex items-center gap-2 px-6 py-3 w-[187px] transition-colors"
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
      <span className="relative text-sm text-nowrap font-medium uppercase tracking-tight">
        {/* Default label */}
        <span className={`transition-opacity text-section-fill-1 ${textClassName ? "group-hover:opacity-0" : "group-hover:text-typo-active transition-colors"}`}>
          {label}
        </span>
        {/* Hover label — only rendered when a custom textClassName is provided */}
        {textClassName && (
          <span
            aria-hidden
            className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity ${textClassName}`}
          >
            {label}
          </span>
        )}
      </span>
    </button>
  );
}

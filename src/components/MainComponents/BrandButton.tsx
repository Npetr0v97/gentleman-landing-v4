import Image from "next/image";

import { CornerDecoration } from "@/components/shared";

export interface BrandButtonProps {
  label: string;
  icon: string;
}

export default function BrandButton({ label, icon }: BrandButtonProps) {
  return (
    <button
      type="button"
      className="relative flex items-center gap-2 bg-black/20 px-6 py-3 backdrop-blur-sm transition-colors hover:bg-black/40"
    >
      <CornerDecoration corner="top-left" />
      <CornerDecoration corner="top-right" />
      <CornerDecoration corner="bottom-left" />
      <CornerDecoration corner="bottom-right" />

      <Image src={icon} alt="" width={20} height={20} className="h-5 w-5" />
      <span className="text-sm font-bold uppercase tracking-tight text-typo-kicker">
        {label}
      </span>
    </button>
  );
}

import Image from "next/image";

import { CARD_HEIGHT_CLASSES, CARD_WIDTH_CLASSES } from "@/constants";
import type { CardProps } from "@/types";

export default function Card({
  title,
  subtitle,
  description,
  height,
  width,
  backgroundImage,
}: CardProps) {
  const heightClass = height ? CARD_HEIGHT_CLASSES[height] : "";
  const widthClass = width ? CARD_WIDTH_CLASSES[width] : "";

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black pt-10 ${heightClass} ${widthClass}`}
    >
      {/* Background image (optional) */}
      {backgroundImage && (
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="pointer-events-none object-cover"
        />
      )}

      {/* Title */}
      <div className="relative z-10 px-5">
        <h3 className="font-fyodor text-[24px] md:text-[32px] leading-normal tracking-tight text-white">
          {title}
        </h3>
      </div>

      {/* Content with gradient overlay */}
      <div
        className="relative z-10 flex flex-col gap-3 px-3 md:px-5 py-10 mt-auto"
        style={{
          background: backgroundImage
            ? "linear-gradient(to top, hsl(var(--black)) 50%, transparent 100%)"
            : "linear-gradient(to bottom, transparent 0%, hsl(var(--black)) 100%)",
        }}
      >
        <p className="text-[20px] leading-normal tracking-tight text-typo-sec">
          {subtitle}
        </p>
        <p className="text-[14px] md:text-[16px] lg:text-base leading-normal tracking-tight text-typo-kicker">
          {description}
        </p>
      </div>
    </div>
  );
}

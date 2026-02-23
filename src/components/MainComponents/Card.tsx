import Image from "next/image";

import type { CardProps } from "@/types";

export default function Card({
  title,
  description,
  backgroundImage,
}: CardProps) {
  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black p-5 h-[320px] w-full"
    >
      {/* Background image — top-aligned, 80% height */}
      {backgroundImage && (
        <div className={`absolute top-0 left-0 right-0 h-[80%] overflow-hidden pointer-events-none ${backgroundImage.containerClassName ?? ''}`}>
          <div
            className="absolute left-0 right-0 bottom-0"
            style={{ top: backgroundImage.imageOffset ? `-${backgroundImage.imageOffset}px` : 0 }}
          >
            <Image
              src={backgroundImage.src}
              alt=""
              fill
              className={`object-cover object-top ${backgroundImage.imageClassName ?? ''}`}
            />
          </div>
        </div>
      )}

      {/* Gradient overlay */}
      {backgroundImage && (
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 z-[5]"
          style={{
            background:
              "linear-gradient(to top, hsl(var(--black)) 50%, transparent 100%)",
          }}
        />
      )}

      {/* Title + description pinned to bottom */}
      <div className="relative z-10 flex flex-col gap-1 mt-auto">
        <h3 className="font-sans font-bold text-[24px] md:text-[32px] leading-normal tracking-tight text-white">
          {title}
        </h3>
        <p className="font-normal text-[14px] md:text-[16px] leading-normal tracking-tight text-typo-kicker">
          {description}
        </p>
      </div>
    </div>
  );
}

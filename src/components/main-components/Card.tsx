import Image from "next/image";

import type { CardProps, CardBackgroundOffset, CardBackgroundClassName } from "@/types";

function resolveImageClassName(cls: string | CardBackgroundClassName | undefined): string {
  if (!cls) return ''
  if (typeof cls === 'string') return cls
  return [cls.base, cls.md, cls.lg].filter(Boolean).join(' ')
}

function resolveOffsets(offset: number | CardBackgroundOffset | undefined) {
  if (offset === undefined) return { base: 0, md: 0, lg: 0 }
  if (typeof offset === 'number') return { base: offset, md: offset, lg: offset }
  return {
    base: offset.base ?? 0,
    md: offset.md ?? offset.base ?? 0,
    lg: offset.lg ?? offset.md ?? offset.base ?? 0,
  }
}

export default function Card({
  title,
  description,
  backgroundImage,
}: CardProps) {
  const offsets = resolveOffsets(backgroundImage?.imageOffset)

  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-[10px] border-2 border-section-fill-1 bg-black p-5 h-[320px] w-full"
    >
      {/* Background image — top-aligned, 80% height */}
      {backgroundImage && (
        <div className={`absolute top-0 left-0 right-0 h-[80%] overflow-hidden pointer-events-none ${backgroundImage.containerClassName ?? ''}`}>
          <div
            className={`card-img-inner absolute origin-top ${resolveImageClassName(backgroundImage.imageClassName)}`}
            style={{
              '--img-offset-base': `${-offsets.base}px`,
              '--img-offset-md': `${-offsets.md}px`,
              '--img-offset-lg': `${-offsets.lg}px`,
              left: '-2px',
              right: '-2px',
              bottom: '-2px',
            } as React.CSSProperties}
          >
            <Image
              src={backgroundImage.src}
              alt=""
              fill
              className="object-contain md:object-cover object-top"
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

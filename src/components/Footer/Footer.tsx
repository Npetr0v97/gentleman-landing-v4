'use client'

// Backdrop blur with a clean rectangular hole for the CTA button.
//
// Why not 4 separate blur rects?
// Each backdrop-filter element is an independent compositing layer — the browser
// clips and renders the blur per element. Where two rects meet at a corner there
// is no single element covering both edges, so the blur renders differently at
// each boundary, producing visible seams at all four corners of the hole.
//
// Single element + clip-path approach:
// One `backdrop-blur` div covers the entire container (absolute inset-0).
// A single element = a single blur pass = no seams possible.
// `clip-path: path(...)` cuts a rectangular hole where the button sits using
// two SVG sub-paths:
//   1. Outer rect — clockwise   → fills the container
//   2. Button rect — counter-clockwise → punches a hole (nonzero fill rule)
// ResizeObserver recomputes path coordinates on every resize so the hole stays
// aligned across all responsive breakpoints.

import { useRef, useEffect, useState } from 'react'
import {
  CornerDecoration,
  CTAButton,
  FadeIn,
  ScaleIn,
} from "@/components/shared";
import FooterDetails from "./FooterDetails";

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLDivElement>(null)
  const [blurPath, setBlurPath] = useState('')

  useEffect(() => {
    const compute = () => {
      const container = containerRef.current
      const button = buttonRef.current
      if (!container || !button) return

      const c = container.getBoundingClientRect()
      const b = button.getBoundingClientRect()
      const bL = b.left - c.left
      const bT = b.top - c.top
      const bR = b.right - c.left
      const bB = b.bottom - c.top

      setBlurPath(
        `M 0 0 L ${c.width} 0 L ${c.width} ${c.height} L 0 ${c.height} Z ` +
        `M ${bL} ${bT} L ${bL} ${bB} L ${bR} ${bB} L ${bR} ${bT} Z`
      )
    }

    compute()

    const observer = new ResizeObserver(compute)
    if (containerRef.current) observer.observe(containerRef.current)
    if (buttonRef.current) observer.observe(buttonRef.current)

    return () => observer.disconnect()
  }, [])

  return (
    <footer className="bg-black">
      <section className="relative flex h-dvh min-h-[600px] flex-col items-center justify-center px-5 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/footer.mp4" type="video/mp4" />
        </video>
        <div
          ref={containerRef}
          className="relative z-10 flex flex-col items-center justify-center gap-10 w-full max-w-[310px] md:max-w-[658px] lg:max-w-[840px] h-[343px] md:h-[319px] lg:h-[374px]"
        >
          <CornerDecoration className="z-10" />
          <div className="absolute inset-[0.5px] border border-dashed border-stroke-main pointer-events-none" />
          {blurPath && (
            <div
              className="absolute inset-0 backdrop-blur-[12px] pointer-events-none z-0"
              style={{ clipPath: `path('${blurPath}')` }}
            />
          )}
          <div className="relative z-10 flex flex-col items-center text-center px-3 md:px-15">
            <FadeIn delay={0}>
              <h2 className="font-sans font-bold text-[32px] md:text-[48px] leading-normal tracking-[-0.24px] text-white">
                Engineered with Precision
              </h2>
            </FadeIn>
            <FadeIn delay={0}>
              <p className="font-sans font-medium text-[24px] capitalize leading-normal tracking-[-0.18px] text-indigo-800">
                Start Profiting Now
              </p>
            </FadeIn>
          </div>
          <div ref={buttonRef} className="relative z-10">
            <ScaleIn delay={0}>
              <CTAButton />
            </ScaleIn>
          </div>
        </div>
      </section>
      <FooterDetails />
    </footer>
  );
}

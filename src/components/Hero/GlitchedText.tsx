import { GlitchVariant } from "@/types";

interface GlitchedTextProps {
  text: string;
  variant?: GlitchVariant;
}

export default function GlitchedText({
  text,
  variant = GlitchVariant.DEFAULT,
}: GlitchedTextProps) {
  return (
    <span className="relative inline-block">
      {/* Glitch layers behind */}
      {(variant === GlitchVariant.DEFAULT ||
        variant === GlitchVariant.RED_ONLY) && (
        <span
          aria-hidden="true"
          className="absolute -inset-0.75 z-2 text-logo-left-wing-red"
        >
          {text}
        </span>
      )}
      {(variant === GlitchVariant.DEFAULT ||
        variant === GlitchVariant.BLUE_ONLY) && (
        <span
          aria-hidden="true"
          className="absolute inset-0.75 z-1 text-logo-right-wing-blue"
        >
          {text}
        </span>
      )}
      {/* Main text on top */}
      <span className="relative z-10 text-typo-active">{text}</span>
    </span>
  );
}

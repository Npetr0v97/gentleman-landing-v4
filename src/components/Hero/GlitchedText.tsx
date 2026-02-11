interface GlitchedTextProps {
  text: string;
}

export default function GlitchedText({ text }: GlitchedTextProps) {
  return (
    <span className="relative inline-block">
      <span className="text-typo-active">{text}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-glitch-1 opacity-80"
        style={{ textShadow: "-2px 0 hsl(var(--logo-left-wing-red))" }}
      >
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-glitch-2 opacity-80"
        style={{ textShadow: "2px 0 hsl(var(--logo-right-wing-blue))" }}
      >
        {text}
      </span>
    </span>
  );
}

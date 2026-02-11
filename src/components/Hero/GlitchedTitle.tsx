export default function GlitchedTitle() {
  return (
    <div className="relative select-none">
      {/* Main text */}
      <h1 className="font-fyodor text-[40px] md:text-[48px] lg:text-[64px] leading-[1.45] tracking-tight text-nowrap text-typo-active">
        the unfair advantage
      </h1>

      {/* Glitch layers */}
      <h1
        aria-hidden="true"
        className="font-fyodor text-[40px] md:text-[48px] lg:text-[64px] leading-[1.45] tracking-tight text-nowrap text-typo-active absolute inset-0 animate-glitch-1 opacity-80"
        style={{ textShadow: '-2px 0 hsl(var(--logo-left-wing-red))' }}
      >
        the unfair advantage
      </h1>
      <h1
        aria-hidden="true"
        className="font-fyodor text-[40px] md:text-[48px] lg:text-[64px] leading-[1.45] tracking-tight text-nowrap text-typo-active absolute inset-0 animate-glitch-2 opacity-80"
        style={{ textShadow: '2px 0 hsl(var(--logo-right-wing-blue))' }}
      >
        the unfair advantage
      </h1>
    </div>
  )
}

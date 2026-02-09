interface BackgroundProps {
  children?: React.ReactNode;
}

export default function Background({ children }: BackgroundProps) {
  return (
    <div
      className="relative min-h-[4049px] w-full bg-[length:101.5%_auto] bg-top bg-no-repeat"
      style={{ backgroundImage: "url(/main-bg.svg)" }}
    >
      {children}

      {/* Bottom gradient fade */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--black)) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}

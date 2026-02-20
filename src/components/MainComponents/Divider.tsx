export default function Divider() {
  return (
    <div
      className="h-0.5 w-full rounded-full animate-[divider-scroll_0.75s_linear_infinite]"
      style={{
        backgroundImage: `repeating-linear-gradient(
          to right,
          hsl(var(--stroke-main)) 0px,
          hsl(var(--stroke-main)) 10px,
          transparent 10px,
          transparent 20px
        )`,
      }}
    />
  );
}

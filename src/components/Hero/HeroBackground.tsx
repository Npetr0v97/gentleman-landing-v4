export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 bg-bg-2">
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
    </div>
  )
}

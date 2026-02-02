import { Header } from './Header'
import { HeroBackground } from './HeroBackground'
import { HeroContent } from './HeroContent'

export function Hero() {
  return (
    <section className="relative flex h-dvh min-h-[600px] flex-col">
      <HeroBackground />
      <Header />
      <HeroContent />
    </section>
  )
}

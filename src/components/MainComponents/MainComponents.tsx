import Background from './Background'
import Header from './Header'

export default function MainComponents() {
  return (
    <section className="flex flex-col bg-black">
      <Header />
      <Background>
        {/* Content will go here */}
      </Background>
    </section>
  )
}

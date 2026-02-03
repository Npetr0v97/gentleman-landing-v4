import ContentWindow from './ContentWindow'
import Navigation from './Navigation'

export default function OrderTypesSection() {
  return (
    <section className="flex flex-col gap-8 py-8">
      <Navigation />
      <ContentWindow />
    </section>
  )
}

export { ContentWindow, Navigation }

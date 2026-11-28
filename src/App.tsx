import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { Pricing } from './sections/Pricing'

export default function App() {
  return (
    <div className="relative overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <div className="px-20 pt-100">
          <div className="mx-auto flex max-w-page flex-col gap-100">
            <HowItWorks />
            <Pricing />
          </div>
        </div>
      </main>
      <div className="mt-200 px-20">
        <div className="mx-auto max-w-page">
          <Footer />
        </div>
      </div>
    </div>
  )
}

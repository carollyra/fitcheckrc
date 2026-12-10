import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Dores } from '../sections/Dores'
import { Hero } from '../sections/Hero'
import { HowItWorks } from '../sections/HowItWorks'
import { PorQue } from '../sections/PorQue'
import { Pricing } from '../sections/Pricing'

export function Home() {
  return (
    <div className="relative overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <div className="flex flex-col gap-100 px-20 pt-100">
          <Dores />
          <HowItWorks />
          <PorQue />
          <div className="mx-auto w-full max-w-page">
            <Pricing />
          </div>
        </div>
      </main>
      <div className="mt-200 px-20 pb-36">
        <div className="mx-auto max-w-page">
          <Footer />
        </div>
      </div>
    </div>
  )
}

import { ChatPreview } from '../components/ChatPreview'
import { SectionHeading } from '../components/SectionHeading'

export function HowItWorks() {
  return (
    <section aria-labelledby="como-funciona-title" className="flex flex-col items-center gap-48">
      <SectionHeading
        id="como-funciona-title"
        eyebrow="Como funciona"
        title="Ajuste o currículo conversando"
        description="Peça mudanças no chat e veja o currículo mudar ao lado"
      />
      <ChatPreview />
    </section>
  )
}

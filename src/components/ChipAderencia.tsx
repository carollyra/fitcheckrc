import { tomDaNota } from '../lib/nota'
import { cn } from '../lib/cn'
import { MiniAnel } from './MiniAnel'

type ChipAderenciaProps = {
  /** Nota atual: o anel, a cor e o número vão até ela com animação quando muda. */
  valor: number
  /** Texto de baixo, como "era 64". */
  apoio: string
  className?: string
}

/** Chip de vidro com o mini anel da nota, "Aderência" e um texto de apoio. */
export function ChipAderencia({ valor, apoio, className }: ChipAderenciaProps) {
  return (
    <div className={cn('vidro flex items-center gap-10 rounded-xl px-14 py-10', className)}>
      <MiniAnel valor={valor} tom={tomDaNota(valor)} />
      <span aria-hidden="true" className="flex flex-col">
        <span className="text-label text-neutral-900">Aderência</span>
        <span key={apoio} className="animate-fade-in text-caption whitespace-nowrap text-neutral-500">
          {apoio}
        </span>
      </span>
      <span className="sr-only">
        Aderência {valor}, {apoio}
      </span>
    </div>
  )
}

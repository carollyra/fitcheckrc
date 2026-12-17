import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Placeholder, type MidiaItem, type PlaceholderPattern } from './Placeholder'

// Mola frouxa: a foto chega atrasada em relação ao cursor, como algo solto sobre a mesa.
const MOLA = { stiffness: 120, damping: 18, mass: 0.7 }

const limitar = (valor: number) => Math.min(1, Math.max(-1, valor))

export type FotoFlutuanteProps = MidiaItem & {
  pattern?: PlaceholderPattern
  /** Giro do card, em graus. */
  rotate?: number
  /** Largura, em px. O card encolhe junto se o contêiner for menor. */
  width?: number
  /** Proporção da foto, como "4 / 5". */
  ratio?: string
  /** Legenda em mono embaixo da foto. */
  caption?: ReactNode
  /** Quanto a moldura anda com o mouse, em px. A foto anda o mesmo tanto a mais, por dentro. */
  parallax?: number
  /** Fixa o deslocamento, de -1 a 1 em cada eixo. Desliga o mouse. Para documentação e capturas. */
  offset?: { x: number; y: number }
  className?: string
}

/**
 * Foto solta sobre a página: card levemente girado, que acompanha o mouse com atraso.
 * A foto desloca um pouco mais que a moldura, o que dá profundidade. Parada no toque e com movimento reduzido.
 */
export function FotoFlutuante({
  src,
  alt,
  initials,
  meta,
  tone,
  pattern,
  rotate = -3,
  width = 240,
  ratio = '4 / 5',
  caption,
  parallax = 10,
  offset,
  className,
}: FotoFlutuanteProps) {
  const reduzir = useReducedMotion()
  const ponteiroX = useMotionValue(0)
  const ponteiroY = useMotionValue(0)
  const molaX = useSpring(ponteiroX, MOLA)
  const molaY = useSpring(ponteiroY, MOLA)

  const fixo = offset !== undefined
  const fixoX = offset?.x ?? 0
  const fixoY = offset?.y ?? 0

  useEffect(() => {
    if (reduzir) {
      ponteiroX.jump(0)
      ponteiroY.jump(0)
      molaX.jump(0)
      molaY.jump(0)
    } else if (fixo) {
      ponteiroX.set(limitar(fixoX))
      ponteiroY.set(limitar(fixoY))
    }
  }, [ponteiroX, ponteiroY, molaX, molaY, reduzir, fixo, fixoX, fixoY])

  const molduraX = useTransform(molaX, (x) => x * parallax)
  const molduraY = useTransform(molaY, (y) => y * parallax)
  const conteudoX = useTransform(molaX, (x) => x * parallax)
  const conteudoY = useTransform(molaY, (y) => y * parallax)

  const seguir = (evento: PointerEvent<HTMLDivElement>) => {
    if (reduzir || fixo || evento.pointerType === 'touch') return
    const caixa = evento.currentTarget.getBoundingClientRect()
    ponteiroX.set(limitar(((evento.clientX - caixa.left) / caixa.width - 0.5) * 2))
    ponteiroY.set(limitar(((evento.clientY - caixa.top) / caixa.height - 0.5) * 2))
  }

  const soltar = () => {
    if (fixo) return
    ponteiroX.set(0)
    ponteiroY.set(0)
  }

  return (
    // A área que escuta o mouse não gira nem anda, para o cursor não "perder" a foto na borda.
    <div onPointerMove={seguir} onPointerLeave={soltar} className={cn('relative w-full', className)} style={{ maxWidth: width }}>
      <motion.figure
        data-foto-moldura
        className="flex flex-col gap-6 rounded-ds-md border border-ds-border bg-ds-surface p-6 shadow-ds-3"
        style={{ rotate, x: molduraX, y: molduraY }}
      >
        <div className="relative w-full overflow-hidden rounded-ds-sm" style={{ aspectRatio: ratio }}>
          {/* A foto sobra para fora do recorte o tanto que pode deslocar, para nunca mostrar a borda. */}
          <motion.div data-foto-conteudo className="absolute" style={{ inset: -parallax, x: conteudoX, y: conteudoY }}>
            <Placeholder src={src} alt={alt} initials={initials} meta={meta} tone={tone} pattern={pattern} bleed={parallax * 2} />
          </motion.div>
        </div>
        {caption && <figcaption className="truncate px-4 pb-2 font-ds-mono text-ds-caption2 text-ds-fg-subtle">{caption}</figcaption>}
      </motion.figure>
    </div>
  )
}

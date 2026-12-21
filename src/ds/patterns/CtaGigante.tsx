import { ArrowRight } from 'iconsax-react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useId, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import type { Glifo } from '../components/Icon'
import { molaSuave } from '../tokens/motion'
import { papeisDoBloco } from './blocoCor'

export type CtaGiganteTitleSize = 'lg' | 'xl'
export type CtaGiganteTone = 'creme' | 'vinho' | 'marinho'

export type CtaGiganteProps = {
  /** Âncora da seção. */
  id?: string
  /** Fundo da seção: creme ou um bloco de cor sólido. */
  tone?: CtaGiganteTone
  /** Rótulo pequeno acima do título. */
  eyebrow?: ReactNode
  title: string
  /** Trecho do título em cinza quente, em geral a segunda linha. Precisa estar contido em `title`. */
  highlight?: string
  /** Escala do título: `lg` (até 112px) convive com a mídia ao lado; `xl` (até 160px) pede a largura toda. */
  titleSize?: CtaGiganteTitleSize
  description?: ReactNode
  primaryLabel: string
  primaryIcon?: Glifo
  onPrimaryClick?: () => void
  secondaryLabel?: string
  onSecondaryClick?: () => void
  /** Linha pequena abaixo dos botões, como o limite do plano grátis. */
  note?: ReactNode
  /** Objeto ao lado do título (abaixo dele em telas estreitas, e menor). */
  media?: ReactNode
  /** A mídia flutua devagar enquanto está na tela. Desligado com menos movimento. */
  floating?: boolean
  /** Nível do título, para encaixar na hierarquia da página. */
  headingLevel?: 2 | 3
  className?: string
}

const escalas: Record<CtaGiganteTitleSize, string> = {
  lg: 'text-ds-gigante',
  xl: 'text-ds-gigante',
}

/** Separa o título em volta do trecho de destaque. */
function comDestaque(titulo: string, destaque?: string): ReactNode {
  const inicio = destaque ? titulo.indexOf(destaque) : -1
  if (!destaque || inicio < 0) return titulo
  return (
    <>
      {titulo.slice(0, inicio)}
      <span className="ds-destaque">{destaque}</span>
      {titulo.slice(inicio + destaque.length)}
    </>
  )
}

const fundos: Record<CtaGiganteTone, string> = {
  creme: 'bg-ds-canvas',
  vinho: 'bg-ds-brand',
  marinho: 'bg-ds-marinho',
}

/**
 * Fechamento de página em escala de cartaz: título gigante, uma ação e um objeto ao lado.
 * O fundo é creme ou um bloco de cor sólido; o destaque do título vai em cinza quente e, nos blocos, o botão principal é o claro.
 */
export function CtaGigante({
  id,
  tone = 'creme',
  eyebrow,
  title,
  highlight,
  titleSize = 'lg',
  description,
  primaryLabel,
  primaryIcon = ArrowRight,
  onPrimaryClick,
  secondaryLabel,
  onSecondaryClick,
  note,
  media,
  floating = true,
  headingLevel = 2,
  className,
}: CtaGiganteProps) {
  const reduzir = useReducedMotion()
  const idTitulo = useId()
  const palco = useRef<HTMLDivElement>(null)
  const naTela = useInView(palco, { amount: 0.2 })
  const Titulo = `h${headingLevel}` as const
  const bloco = tone === 'creme' ? null : tone

  const entrada = (atraso: number) =>
    reduzir
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.4 },
          transition: { ...molaSuave, delay: atraso },
        }

  return (
    <section
      id={id}
      aria-labelledby={idTitulo}
      style={bloco ? papeisDoBloco(bloco) : undefined}
      className={cn('@container relative isolate w-full scroll-mt-80 overflow-hidden font-ds-sans text-ds-strong', fundos[tone], className)}
    >
      <div className="relative mx-auto flex w-full max-w-ds-conteudo flex-col gap-56 px-20 py-80 @tela-md:flex-row @tela-md:items-center @tela-md:justify-between @tela-md:gap-48 @tela-md:px-32 @tela-md:py-120">
        <div className="flex min-w-0 flex-col items-start gap-32 @tela-md:gap-40">
          <motion.div {...entrada(0)} className="flex flex-col gap-20">
            {eyebrow && <p className="ds-rotulo">{eyebrow}</p>}
            <Titulo id={idTitulo} className={cn('text-balance text-ds-strong', escalas[titleSize])}>
              {comDestaque(title, highlight)}
            </Titulo>
            {description && <p className="max-w-ds-prosa text-ds-corpo text-pretty text-ds-subtle @tela-md:text-ds-corpo">{description}</p>}
          </motion.div>

          <motion.div {...entrada(0.08)} className="flex flex-col items-start gap-16">
            <div className="flex flex-wrap items-center gap-12">
              <Button variant={bloco ? 'secondary' : 'primary'} size="lg" rightIcon={primaryIcon} onClick={onPrimaryClick}>
                {primaryLabel}
              </Button>
              {secondaryLabel && (
                <Button variant={bloco ? 'ghost' : 'tertiary'} size="lg" onClick={onSecondaryClick}>
                  {secondaryLabel}
                </Button>
              )}
            </div>
            {note && <p className="ds-rotulo">{note}</p>}
          </motion.div>
        </div>

        {media && (
          <motion.div {...entrada(0.16)} ref={palco} className="w-full max-w-240 shrink-0 self-center @tela-md:w-1/3 @tela-md:max-w-none">
            {/* Só flutua enquanto aparece, para não gastar quadro fora da tela. */}
            <motion.div
              className="flex justify-center"
              animate={floating && naTela && !reduzir ? { y: [0, -10, 0] } : { y: 0 }}
              transition={floating && naTela && !reduzir ? { duration: 6, ease: 'easeInOut', repeat: Infinity } : molaSuave}
            >
              {media}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  )
}

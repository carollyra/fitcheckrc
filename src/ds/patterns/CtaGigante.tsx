import { ArrowRight } from 'iconsax-react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useId, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import type { Glifo } from '../components/Icon'
import { FundoAura } from '../fundos/FundoAura'
import { FundoGrade } from '../fundos/FundoGrade'
import { molaSuave } from '../tokens/motion'

export type CtaGiganteTitleSize = 'lg' | 'xl'

export type CtaGiganteProps = {
  /** Âncora da seção. */
  id?: string
  /** Rótulo técnico em mono, acima do título. */
  eyebrow?: ReactNode
  title: string
  /** Trecho do título que recebe o destaque em espectro. Precisa estar contido em `title`. */
  highlight?: string
  /** Escala do título: `lg` (até 112px) convive com a mídia ao lado; `xl` (até 160px) pede a largura toda. */
  titleSize?: CtaGiganteTitleSize
  description?: ReactNode
  primaryLabel: string
  primaryIcon?: Glifo
  onPrimaryClick?: () => void
  secondaryLabel?: string
  onSecondaryClick?: () => void
  /** Linha em mono abaixo dos botões, como o limite do plano grátis. */
  note?: ReactNode
  /** Objeto ao lado do título (abaixo dele em telas estreitas, e menor). */
  media?: ReactNode
  /** A mídia flutua devagar enquanto está na tela. Desligado com menos movimento. */
  floating?: boolean
  /** Acende a aura do espectro, bem sutil, atrás da mídia. */
  aura?: boolean
  /** Nível do título, para encaixar na hierarquia da página. */
  headingLevel?: 2 | 3
  className?: string
}

const escalas: Record<CtaGiganteTitleSize, string> = {
  lg: 'text-ds-display-lg',
  xl: 'text-ds-display-xl',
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

/** Marca de registro nos cantos da área de conteúdo. */
function Mira({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none" className={cn('pointer-events-none absolute stroke-ds-fg-subtle', className)}>
      <path d="M6.5 0v13M0 6.5h13" strokeWidth="1" />
    </svg>
  )
}

/**
 * Fechamento de página em escala de cartaz: título gigante, uma ação e um objeto ao lado.
 * O fundo é a grade técnica dissolvida nas bordas; o espectro fica no destaque do título e, se pedido, numa aura discreta.
 */
export function CtaGigante({
  id,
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
  aura = false,
  headingLevel = 2,
  className,
}: CtaGiganteProps) {
  const reduzir = useReducedMotion()
  const idTitulo = useId()
  const palco = useRef<HTMLDivElement>(null)
  const naTela = useInView(palco, { amount: 0.2 })
  const Titulo = `h${headingLevel}` as const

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
      className={cn('@container relative isolate w-full scroll-mt-80 overflow-hidden bg-ds-bg font-ds-sans text-ds-fg', className)}
    >
      <FundoGrade fade="radial" majorEvery={4} className="-z-10" />
      {aura && <FundoAura count={2} intensity="sutil" fade="radial" className="-z-10" />}

      <div className="relative mx-auto flex w-full max-w-ds-conteudo flex-col gap-56 px-20 py-80 @tela-md:flex-row @tela-md:items-center @tela-md:justify-between @tela-md:gap-48 @tela-md:px-32 @tela-md:py-120">
        <Mira className="top-32 left-20 @tela-md:top-48 @tela-md:left-32" />
        <Mira className="top-32 right-20 @tela-md:top-48 @tela-md:right-32" />
        <Mira className="bottom-32 left-20 @tela-md:bottom-48 @tela-md:left-32" />
        <Mira className="right-20 bottom-32 @tela-md:right-32 @tela-md:bottom-48" />

        <div className="flex min-w-0 flex-col items-start gap-32 @tela-md:gap-40">
          <motion.div {...entrada(0)} className="flex flex-col gap-20">
            {eyebrow && <p className="ds-rotulo">{eyebrow}</p>}
            <Titulo id={idTitulo} className={cn('text-balance text-ds-fg', escalas[titleSize])}>
              {comDestaque(title, highlight)}
            </Titulo>
            {description && <p className="max-w-ds-prosa text-ds-callout text-pretty text-ds-fg-muted @tela-md:text-ds-body">{description}</p>}
          </motion.div>

          <motion.div {...entrada(0.08)} className="flex flex-col items-start gap-16">
            <div className="flex flex-wrap items-center gap-12">
              <Button variant="primary" size="lg" rightIcon={primaryIcon} onClick={onPrimaryClick}>
                {primaryLabel}
              </Button>
              {secondaryLabel && (
                <Button variant="tertiary" size="lg" onClick={onSecondaryClick}>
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

import { ArrowRight } from 'iconsax-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'

export type FaixaCTAVariant = 'clara' | 'escura' | 'grade'

export type FaixaCTAProps = {
  variant?: FaixaCTAVariant
  /** Rótulo técnico acima do título, em mono. */
  eyebrow?: string
  title: string
  /** Trecho do título que recebe o destaque. Precisa estar contido em `title`. */
  highlight?: string
  description?: ReactNode
  primaryLabel: string
  onPrimaryClick?: () => void
  secondaryLabel?: string
  onSecondaryClick?: () => void
  /** Linha pequena abaixo dos botões, como "Sem cartão de crédito". */
  note?: ReactNode
  align?: 'centro' | 'esquerda'
  /** Nível do título, de 2 a 4. */
  headingLevel?: 2 | 3 | 4
  className?: string
}

const fundos: Record<FaixaCTAVariant, string> = {
  clara: 'border-ds-border bg-ds-surface',
  // Preto fixo: a faixa escura é a mesma nos dois temas.
  escura: 'border-ds-border bg-ds-gray-950',
  grade: 'border-ds-border bg-ds-bg-subtle',
}

/** Separa o título em volta da palavra de destaque. */
function comDestaque(titulo: string, destaque?: string): ReactNode {
  const inicio = destaque ? titulo.indexOf(destaque) : -1
  if (!destaque || inicio < 0) return titulo
  return (
    <>
      {titulo.slice(0, inicio)}
      <span className="ds-destaque whitespace-nowrap">{destaque}</span>
      {titulo.slice(inicio + destaque.length)}
    </>
  )
}

/** Marca de registro nos cantos da faixa com grade. */
function Mira({ className }: { className: string }) {
  return (
    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 13 13" fill="none" className={cn('absolute stroke-ds-fg-subtle', className)}>
      <path d="M6.5 0v13M0 6.5h13" strokeWidth="1" />
    </svg>
  )
}

/**
 * Faixa de fechamento de página: uma frase, um botão principal e, se preciso, um secundário.
 * O fundo é sempre neutro; a faixa escura leva um único fio em espectro na borda de cima.
 */
export function FaixaCTA({
  variant = 'clara',
  eyebrow,
  title,
  highlight,
  description,
  primaryLabel,
  onPrimaryClick,
  secondaryLabel,
  onSecondaryClick,
  note,
  align = 'centro',
  headingLevel = 2,
  className,
}: FaixaCTAProps) {
  const idTitulo = useId()
  const Titulo = `h${headingLevel}` as const
  const centro = align === 'centro'

  return (
    <section
      aria-labelledby={idTitulo}
      // O que vai dentro da faixa escura usa sempre os papéis do tema escuro.
      data-ds-theme={variant === 'escura' ? 'dark' : undefined}
      className={cn('@container relative isolate w-full overflow-hidden rounded-ds-lg border', fundos[variant], className)}
    >
      {variant === 'grade' && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          {/* A grade some em direção ao centro, para não disputar com o texto. */}
          <span
            className="ds-grade absolute inset-0"
            style={{ maskImage: 'radial-gradient(ellipse at center, transparent 20%, #000 90%)', backgroundPosition: 'center' }}
          />
          <Mira className="top-12 left-12" />
          <Mira className="top-12 right-12" />
          <Mira className="bottom-12 left-12" />
          <Mira className="right-12 bottom-12" />
        </div>
      )}
      {variant === 'escura' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ds-espectro"
          style={{ maskImage: 'linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)' }}
        />
      )}

      <div
        className={cn(
          'relative flex flex-col gap-28 px-24 py-48 @min-[640px]:px-64 @min-[640px]:py-76',
          centro ? 'items-center text-center' : 'items-start text-left',
        )}
      >
        <div className={cn('flex flex-col gap-16', centro && 'items-center')}>
          {eyebrow && <p className="ds-rotulo">{eyebrow}</p>}
          <Titulo id={idTitulo} className="max-w-ds-prosa text-ds-h4 text-balance text-ds-fg @min-[640px]:text-ds-h2">
            {comDestaque(title, highlight)}
          </Titulo>
          {description && <p className="max-w-ds-prosa text-ds-body text-pretty text-ds-fg-muted">{description}</p>}
        </div>

        <div className={cn('flex flex-col gap-14', centro && 'items-center')}>
          <div className={cn('flex flex-wrap items-center gap-12', centro && 'justify-center')}>
            <Button variant="primary" size="lg" rightIcon={ArrowRight} onClick={onPrimaryClick}>
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button variant="tertiary" size="lg" onClick={onSecondaryClick}>
                {secondaryLabel}
              </Button>
            )}
          </div>
          {note && <p className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">{note}</p>}
        </div>
      </div>
    </section>
  )
}

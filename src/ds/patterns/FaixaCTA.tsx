import { ArrowRight } from 'iconsax-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { papeisDoBloco } from './blocoCor'

export type FaixaCTAVariant = 'clara' | 'creme' | 'vinho' | 'marinho'

export type FaixaCTAProps = {
  variant?: FaixaCTAVariant
  /** Rótulo pequeno acima do título. */
  eyebrow?: string
  title: string
  /** Trecho do título em cinza quente, em geral a segunda linha. Precisa estar contido em `title`. */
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
  clara: 'border border-ds-border bg-ds-surface',
  creme: 'border border-ds-border bg-ds-bg-subtle',
  vinho: 'bg-ds-vinho',
  marinho: 'bg-ds-marinho',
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

/**
 * Faixa de fechamento de página: uma frase, um botão principal e, se preciso, um secundário.
 * O fundo é papel, creme ou um bloco de cor sólido (vinho ou marinho); nos blocos, o botão principal é o claro.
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
  const bloco = variant === 'vinho' || variant === 'marinho' ? variant : null

  return (
    <section
      aria-labelledby={idTitulo}
      style={bloco ? papeisDoBloco(bloco) : undefined}
      className={cn('@container relative isolate w-full overflow-hidden rounded-ds-lg', fundos[variant], className)}
    >

      <div
        className={cn(
          'relative flex flex-col gap-28 px-24 py-48 @min-[640px]:px-64 @min-[640px]:py-76',
          centro ? 'items-center text-center' : 'items-start text-left',
        )}
      >
        <div className={cn('flex flex-col gap-16', centro && 'items-center')}>
          {eyebrow && <p className="ds-rotulo">{eyebrow}</p>}
          <Titulo id={idTitulo} className="max-w-ds-prosa text-ds-titulo-card text-balance text-ds-fg @min-[640px]:text-ds-subtitulo">
            {comDestaque(title, highlight)}
          </Titulo>
          {description && <p className="max-w-ds-prosa text-ds-corpo text-pretty text-ds-fg-muted">{description}</p>}
        </div>

        <div className={cn('flex flex-col gap-14', centro && 'items-center')}>
          <div className={cn('flex flex-wrap items-center gap-12', centro && 'justify-center')}>
            <Button variant={bloco ? 'secondary' : 'primary'} size="lg" rightIcon={ArrowRight} onClick={onPrimaryClick}>
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button variant={bloco ? 'ghost' : 'tertiary'} size="lg" onClick={onSecondaryClick}>
                {secondaryLabel}
              </Button>
            )}
          </div>
          {note && <p className="text-ds-pequeno text-ds-fg-subtle">{note}</p>}
        </div>
      </div>
    </section>
  )
}

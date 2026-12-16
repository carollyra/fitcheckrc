import { ArrowRight } from 'iconsax-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button, type ButtonVariant } from '../components/Button'

export type FaixaCTAVariant = 'clara' | 'indigo' | 'inversa'

export type FaixaCTAProps = {
  variant?: FaixaCTAVariant
  title: string
  /** Trecho do título que sai em serifa itálica. Precisa estar contido em `title`. */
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

type Tom = {
  fundo: string
  titulo: string
  texto: string
  nota: string
  costura: string
  secundario: ButtonVariant
  secundarioExtra?: string
  /** Auras desfocadas, do canto de cima à esquerda ao de baixo à direita. */
  auras: [string, string, string]
}

const tons: Record<FaixaCTAVariant, Tom> = {
  clara: {
    fundo: 'border border-ds-border bg-ds-bg-subtle',
    titulo: 'text-ds-fg',
    texto: 'text-ds-fg-muted',
    nota: 'text-ds-fg-subtle',
    costura: 'border-ds-costura',
    secundario: 'tertiary',
    auras: ['bg-ds-lilas opacity-70', 'bg-ds-ceu opacity-60', 'bg-ds-pessego opacity-60'],
  },
  indigo: {
    fundo: 'bg-ds-indigo-900',
    titulo: 'text-ds-gray-0',
    texto: 'text-ds-indigo-200',
    nota: 'text-ds-indigo-300',
    costura: 'border-ds-indigo-400/50',
    secundario: 'ghost',
    secundarioExtra: 'border border-ds-indigo-300/50',
    auras: ['bg-ds-indigo-500 opacity-60', 'bg-ds-indigo-400 opacity-30', 'bg-ds-indigo-600 opacity-70'],
  },
  inversa: {
    fundo: 'bg-ds-surface-inverse',
    titulo: 'text-ds-fg-inverse',
    texto: 'text-ds-fg-inverse/70',
    nota: 'text-ds-fg-inverse/55',
    costura: 'border-ds-fg-inverse/25',
    secundario: 'tertiary',
    auras: ['bg-ds-indigo-500 opacity-35', 'bg-ds-indigo-400 opacity-20', 'bg-ds-indigo-500 opacity-25'],
  },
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
 * Faixa de fechamento de página: uma frase, um botão principal no acento linha e, se preciso, um secundário.
 * É o único lugar da página em que o acento linha deve aparecer.
 */
export function FaixaCTA({
  variant = 'clara',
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
  const tom = tons[variant]
  const Titulo = `h${headingLevel}` as const
  const centro = align === 'centro'

  return (
    <section
      aria-labelledby={idTitulo}
      // O índigo é escuro nos dois temas: o que vai dentro dele usa sempre os papéis do tema escuro.
      data-ds-theme={variant === 'indigo' ? 'dark' : undefined}
      className={cn('@container relative isolate w-full overflow-hidden rounded-ds-xl', tom.fundo, className)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className={cn('absolute -top-1/4 -left-1/12 size-3/5 rounded-ds-full blur-ds-aura', tom.auras[0])} />
        <span className={cn('absolute -top-1/3 right-0 h-3/5 w-2/5 rounded-ds-full blur-ds-aura', tom.auras[1])} />
        <span className={cn('absolute -right-1/12 -bottom-1/2 h-4/5 w-1/2 rounded-ds-full blur-ds-aura', tom.auras[2])} />
      </div>
      {/* Pesponto: a faixa é uma peça costurada por dentro da borda. */}
      <span aria-hidden="true" className={cn('pointer-events-none absolute inset-10 rounded-ds-lg border border-dashed', tom.costura)} />

      <div
        className={cn(
          'relative flex flex-col gap-28 px-28 py-56 @min-[640px]:px-64 @min-[640px]:py-84',
          centro ? 'items-center text-center' : 'items-start text-left',
        )}
      >
        <div className={cn('flex flex-col gap-16', centro && 'items-center')}>
          <Titulo id={idTitulo} className={cn('max-w-ds-prosa text-ds-h4 text-balance @min-[640px]:text-ds-h2', tom.titulo)}>
            {comDestaque(title, highlight)}
          </Titulo>
          {description && <p className={cn('max-w-ds-prosa text-ds-body text-pretty', tom.texto)}>{description}</p>}
        </div>

        <div className={cn('flex flex-col gap-14', centro && 'items-center')}>
          <div className={cn('flex flex-wrap items-center gap-12', centro && 'justify-center')}>
            <Button variant="accent" size="lg" rightIcon={ArrowRight} onClick={onPrimaryClick}>
              {primaryLabel}
            </Button>
            {secondaryLabel && (
              <Button variant={tom.secundario} size="lg" onClick={onSecondaryClick} className={tom.secundarioExtra}>
                {secondaryLabel}
              </Button>
            )}
          </div>
          {note && <p className={cn('text-ds-footnote', tom.nota)}>{note}</p>}
        </div>
      </div>
    </section>
  )
}

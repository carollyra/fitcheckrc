import { motion, useReducedMotion } from 'framer-motion'
import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { pressionar } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type PillVariant = 'surface' | 'muted' | 'brand' | 'glass'
export type PillSize = 'sm' | 'md' | 'lg'

const variantes: Record<PillVariant, { base: string; clicavel: string; selecionada: string }> = {
  surface: {
    base: 'border border-ds-hairline bg-ds-base text-ds-strong',
    clicavel: 'hover:border-ds-line hover:bg-ds-tint active:bg-ds-recessed',
    selecionada: 'border border-ds-strong bg-ds-strong text-ds-inverse hover:bg-ds-default active:bg-ds-default',
  },
  muted: {
    base: 'border border-transparent bg-ds-recessed text-ds-default',
    clicavel: 'hover:bg-ds-hairline active:bg-ds-line',
    selecionada: 'border border-transparent bg-ds-strong text-ds-inverse hover:bg-ds-default active:bg-ds-default',
  },
  brand: {
    base: 'border border-transparent bg-ds-brand-tint text-ds-link',
    clicavel: 'hover:bg-ds-brand-tint active:bg-ds-brand-tint',
    selecionada: 'border border-transparent bg-ds-brand text-ds-on-brand hover:bg-ds-brand-hover active:bg-ds-brand-hover',
  },
  glass: {
    base: 'ds-vidro text-ds-strong',
    clicavel: 'hover:bg-ds-base active:bg-ds-base',
    selecionada: 'border border-ds-strong bg-ds-strong text-ds-inverse hover:bg-ds-default active:bg-ds-default',
  },
}

const tamanhos: Record<PillSize, { caixa: string; comRemover: string; icone: 14 | 16; remover: string }> = {
  sm: { caixa: 'h-28 gap-6 px-10 text-ds-pequeno', comRemover: 'pr-4', icone: 14, remover: 'size-20' },
  md: { caixa: 'h-32 gap-6 px-12 text-ds-legenda', comRemover: 'pr-6', icone: 14, remover: 'size-20' },
  lg: { caixa: 'h-40 gap-8 px-16 text-ds-legenda', comRemover: 'pr-8', icone: 16, remover: 'size-24' },
}

// Mola curta e seca: o toque responde sem quicar.
const molaCurta = { type: 'spring', stiffness: 520, damping: 32 } as const

export type PillProps = {
  variant?: PillVariant
  size?: PillSize
  icon?: Glifo
  /** Torna a pílula um botão. */
  onClick?: MouseEventHandler<HTMLButtonElement>
  /** Marca a pílula clicável como ativa (`aria-pressed`). Útil em filtros. */
  selected?: boolean
  /** Mostra o botão de remover. */
  onRemove?: () => void
  /** Nome acessível do botão de remover. */
  removeLabel?: string
  disabled?: boolean
  className?: string
  children: ReactNode
}

/** Pílula de rótulo: eyebrow de seção, filtro clicável ou item removível. */
export function Pill({
  variant = 'surface',
  size = 'md',
  icon,
  onClick,
  selected,
  onRemove,
  removeLabel = 'Remover',
  disabled = false,
  className,
  children,
}: PillProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const tom = variantes[variant]
  const clicavel = Boolean(onClick)
  const forma = cn(
    'inline-flex shrink-0 items-center rounded-ds-full font-medium whitespace-nowrap transition-colors duration-200 ease-ds',
    medida.caixa,
  )
  const conteudo = (
    <>
      {icon && <Icon icon={icon} size={medida.icone} />}
      {children}
    </>
  )

  if (clicavel && !onRemove) {
    return (
      <motion.button
        type="button"
        aria-pressed={selected}
        aria-disabled={disabled || undefined}
        whileTap={disabled || reduzir ? undefined : pressionar}
        transition={molaCurta}
        onClick={disabled ? (evento) => evento.preventDefault() : onClick}
        className={cn(
          forma,
          'ds-foco cursor-pointer select-none aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
          // As cores da pílula ativa substituem as da base, em vez de disputar com elas.
          selected ? tom.selecionada : tom.base,
          !selected && !disabled && tom.clicavel,
          className,
        )}
      >
        {conteudo}
      </motion.button>
    )
  }

  return (
    <span className={cn(forma, tom.base, onRemove && medida.comRemover, disabled && 'opacity-50', className)}>
      {clicavel ? (
        <button
          type="button"
          aria-disabled={disabled || undefined}
          onClick={disabled ? (evento) => evento.preventDefault() : onClick}
          style={{ gap: 'inherit' }}
          className="ds-foco inline-flex cursor-pointer items-center rounded-ds-xs underline-offset-4 hover:underline aria-disabled:cursor-not-allowed aria-disabled:no-underline"
        >
          {conteudo}
        </button>
      ) : (
        conteudo
      )}
      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          aria-disabled={disabled || undefined}
          onClick={disabled ? undefined : onRemove}
          // O alvo de toque passa da área visível para chegar a 32px.
          className={cn(
            'ds-foco relative -ml-2 inline-flex shrink-0 cursor-pointer items-center justify-center rounded-ds-full opacity-60 transition duration-200 ease-ds',
            'before:absolute before:-inset-6 hover:bg-ds-hover hover:opacity-100 active:bg-ds-pressed aria-disabled:cursor-not-allowed aria-disabled:hover:bg-transparent aria-disabled:hover:opacity-60',
            medida.remover,
          )}
        >
          <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 2l6 6M8 2L2 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  )
}

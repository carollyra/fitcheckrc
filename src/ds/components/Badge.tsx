import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon, type Glifo } from './Icon'

/** `accent` é obsoleto e cai no tom `brand`. */
export type BadgeVariant = 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'accent'
export type BadgeAppearance = 'soft' | 'solid' | 'outline'
export type BadgeSize = 'sm' | 'md' | 'lg'

type Tom = Exclude<BadgeVariant, 'accent'>

const aparencias: Record<BadgeAppearance, Record<Tom, string>> = {
  soft: {
    neutral: 'bg-ds-bg-muted text-ds-fg-secondary',
    brand: 'bg-ds-brand-subtle text-ds-brand-fg',
    success: 'bg-ds-success-bg text-ds-success-fg',
    warning: 'bg-ds-warning-bg text-ds-warning-fg',
    danger: 'bg-ds-danger-bg text-ds-danger-fg',
    info: 'bg-ds-info-bg text-ds-info-fg',
  },
  solid: {
    neutral: 'bg-ds-fg text-ds-fg-inverse',
    brand: 'bg-ds-brand text-ds-on-brand',
    // Verde e âmbar pedem texto escuro para manter o contraste.
    success: 'bg-ds-success-solid text-ds-on-success',
    warning: 'bg-ds-warning-solid text-ds-on-warning',
    danger: 'bg-ds-danger-solid text-ds-gray-0',
    info: 'bg-ds-info-solid text-ds-gray-0',
  },
  outline: {
    neutral: 'border border-ds-border-strong text-ds-fg-secondary',
    brand: 'border border-ds-brand/45 text-ds-brand-fg',
    success: 'border border-ds-success-border text-ds-success-fg',
    warning: 'border border-ds-warning-border text-ds-warning-fg',
    danger: 'border border-ds-danger-border text-ds-danger-fg',
    info: 'border border-ds-info-border text-ds-info-fg',
  },
}

/** Cor do ponto de status nos estilos soft e outline. No sólido ele segue a cor do texto. */
const pontos: Record<Tom, string> = {
  neutral: 'bg-ds-fg-subtle',
  brand: 'bg-ds-brand',
  success: 'bg-ds-success-solid',
  warning: 'bg-ds-warning-solid',
  danger: 'bg-ds-danger-solid',
  info: 'bg-ds-info-solid',
}

const tamanhos: Record<BadgeSize, { caixa: string; ponto: string }> = {
  sm: { caixa: 'h-20 gap-4 px-6 text-ds-caption2', ponto: 'size-4' },
  md: { caixa: 'h-24 gap-6 px-8 text-ds-caption1', ponto: 'size-6' },
  lg: { caixa: 'h-28 gap-6 px-10 text-ds-footnote', ponto: 'size-6' },
}

export type BadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
  variant?: BadgeVariant
  /** Peso visual: fundo suave, cor cheia ou só o contorno. */
  appearance?: BadgeAppearance
  size?: BadgeSize
  /** Ponto de status antes do texto. */
  dot?: boolean
  icon?: Glifo
  children: ReactNode
}

/** Selo pequeno para status e contagens. Não é interativo: para filtros e rótulos clicáveis, use Pill. */
export function Badge({ variant = 'neutral', appearance = 'soft', size = 'md', dot = false, icon, className, children, ...resto }: BadgeProps) {
  const medida = tamanhos[size]
  const tom: Tom = variant === 'accent' ? 'brand' : variant
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center rounded-ds-xs font-medium whitespace-nowrap',
        medida.caixa,
        aparencias[appearance][tom],
        className,
      )}
      {...resto}
    >
      {dot && <span aria-hidden="true" className={cn('shrink-0 rounded-ds-full', medida.ponto, appearance === 'solid' ? 'bg-current' : pontos[tom])} />}
      {icon && <Icon icon={icon} size={14} className={size === 'sm' ? 'size-12' : undefined} />}
      {children}
    </span>
  )
}

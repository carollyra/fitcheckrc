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
    neutral: 'bg-ds-recessed text-ds-default',
    brand: 'bg-ds-brand-tint text-ds-link',
    success: 'bg-ds-sucesso-tint text-ds-sucesso-texto',
    warning: 'bg-ds-alerta-tint text-ds-alerta-texto',
    danger: 'bg-ds-erro-tint text-ds-erro-texto',
    info: 'bg-ds-info-tint text-ds-info-texto',
  },
  solid: {
    neutral: 'bg-ds-strong text-ds-inverse',
    brand: 'bg-ds-brand text-ds-on-brand',
    // Verde e âmbar pedem texto escuro para manter o contraste.
    success: 'bg-ds-sucesso text-ds-on-status',
    warning: 'bg-ds-alerta text-ds-on-alerta',
    danger: 'bg-ds-erro text-ds-sobre-midia',
    info: 'bg-ds-info text-ds-sobre-midia',
  },
  outline: {
    neutral: 'border border-ds-line text-ds-default',
    brand: 'border border-ds-brand/45 text-ds-link',
    success: 'border border-ds-sucesso-borda text-ds-sucesso-texto',
    warning: 'border border-ds-alerta-borda text-ds-alerta-texto',
    danger: 'border border-ds-erro-borda text-ds-erro-texto',
    info: 'border border-ds-info-borda text-ds-info-texto',
  },
}

/** Cor do ponto de status nos estilos soft e outline. No sólido ele segue a cor do texto. */
const pontos: Record<Tom, string> = {
  neutral: 'bg-ds-subtle',
  brand: 'bg-ds-brand',
  success: 'bg-ds-sucesso',
  warning: 'bg-ds-alerta',
  danger: 'bg-ds-erro',
  info: 'bg-ds-info',
}

const tamanhos: Record<BadgeSize, { caixa: string; ponto: string }> = {
  sm: { caixa: 'h-20 gap-4 px-6 text-ds-pequeno', ponto: 'size-4' },
  md: { caixa: 'h-24 gap-6 px-8 text-ds-pequeno', ponto: 'size-6' },
  lg: { caixa: 'h-28 gap-6 px-10 text-ds-legenda', ponto: 'size-6' },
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

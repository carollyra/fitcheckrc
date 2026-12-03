import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type PillVariant = 'brand' | 'palco' | 'vidro' | 'plain' | 'success' | 'warning' | 'danger'
export type PillSize = 'sm' | 'md' | 'lg'

type PillProps = {
  children: ReactNode
  /**
   * `brand`: selo lilás das seções. `palco`: borda no tom do texto, com as cores vindas de fora
   * (troca suave, junto com o palco do carrossel). `vidro`: translúcida sobre fundo colorido.
   * `plain`: só o texto. `success|warning|danger`: status.
   */
  variant?: PillVariant
  size?: PillSize
  className?: string
}

const variants: Record<PillVariant, string> = {
  brand: 'border border-primary-100 bg-primary-50 text-primary-600',
  palco: 'border border-current/15 transition-[background-color,color,border-color] duration-800 ease-apple',
  vidro: 'border border-neutral-0/30 bg-neutral-0/18 text-neutral-0 backdrop-blur-glass',
  plain: 'text-neutral-500',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
  danger: 'bg-red-100 text-red-700',
}

const sizes: Record<PillSize, { padding: string; text: string }> = {
  sm: { padding: 'px-10 py-4', text: 'text-caption' },
  md: { padding: 'px-12 py-6', text: 'text-caption' },
  lg: { padding: 'px-12 py-4', text: 'text-body-md font-normal' },
}

export function Pill({ children, variant = 'brand', size = 'md', className }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-full',
        variants[variant],
        sizes[size].padding,
        variant === 'plain' ? 'text-body-sm' : sizes[size].text,
        className,
      )}
    >
      {children}
    </span>
  )
}

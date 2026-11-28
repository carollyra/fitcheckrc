import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type PillProps = {
  children: ReactNode
  /** `brand`: selo lilás das seções. `plain`: só o texto, sem fundo. */
  variant?: 'brand' | 'plain'
  className?: string
}

export function Pill({ children, variant = 'brand', className }: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap rounded-full px-12 py-6',
        variant === 'brand' && 'border border-primary-100 bg-primary-50 text-caption text-primary-600',
        variant === 'plain' && 'text-body-sm text-neutral-500',
        className,
      )}
    >
      {children}
    </span>
  )
}

import type { Icon as IconeIconsax } from 'iconsax-react'
import { cn } from '../../lib/cn'

export type Glifo = IconeIconsax

type IconProps = {
  icon: Glifo
  /** Lado do ícone em px. */
  size?: 14 | 16 | 20 | 24 | 32
  variant?: 'Linear' | 'Bold' | 'Bulk'
  className?: string
}

/** Ícone iconsax que herda a cor do texto. Sempre decorativo: o rótulo acessível fica em quem o usa. */
export function Icon({ icon: Desenho, size = 16, variant = 'Linear', className }: IconProps) {
  return (
    <Desenho
      size={size}
      variant={variant}
      color="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    />
  )
}

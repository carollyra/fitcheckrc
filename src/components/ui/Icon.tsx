import type { Icon as IconsaxIcon } from 'iconsax-react'
import { cn } from '../../lib/cn'

type IconProps = {
  icon: IconsaxIcon
  /** 16px (padrão) ou 20px, mantendo o traço de 1.5px do Figma. */
  tamanho?: 16 | 20
  className?: string
}

/**
 * Ícone iconsax no estilo Linear, 16px, herdando a cor do texto.
 * A cor é controlada com utilitários de texto (ex.: `text-neutral-700`).
 */
export function Icon({ icon: Glyph, tamanho = 16, className }: IconProps) {
  return (
    <Glyph
      variant="Linear"
      size={tamanho}
      color="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('icon shrink-0', tamanho === 20 ? 'icon-20 size-20' : 'size-16', className)}
    />
  )
}

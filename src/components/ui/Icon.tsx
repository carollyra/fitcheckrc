import type { Icon as IconsaxIcon } from 'iconsax-react'
import { cn } from '../../lib/cn'

type IconProps = {
  icon: IconsaxIcon
  className?: string
}

/**
 * Ícone iconsax no estilo Linear, 16px, herdando a cor do texto.
 * A cor é controlada com utilitários de texto (ex.: `text-neutral-700`).
 */
export function Icon({ icon: Glyph, className }: IconProps) {
  return (
    <Glyph
      variant="Linear"
      size={16}
      color="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn('icon size-16 shrink-0', className)}
    />
  )
}

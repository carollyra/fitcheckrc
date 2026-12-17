import { useId } from 'react'
import { cn } from '../../lib/cn'

export type FormaPilulaVariant = 'linha' | 'tracejada' | 'espectro'

export type FormaPilulaProps = {
  /** Largura e altura, em px. A menor das duas define o raio. */
  width?: number
  height?: number
  /** Contorno contínuo, tracejado ou com o espectro (só para marcar algo que o Fitcheck fez). */
  variant?: FormaPilulaVariant
  /** Preenche com a cor de superfície, para a pílula cobrir o que está atrás. */
  filled?: boolean
  /** Giro, em graus. */
  rotate?: number
  className?: string
}

/** Cápsula decorativa de contorno fino. No contorno neutro, a cor vem de `currentColor`. */
export function FormaPilula({ width = 120, height = 40, variant = 'linha', filled = false, rotate = 0, className }: FormaPilulaProps) {
  const id = useId()
  const raio = Math.min(width, height) / 2 - 0.5

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className={cn('inline-block max-w-full shrink-0 text-ds-border-strong', className)}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {variant === 'espectro' && (
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2={height}>
            <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
            <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
            <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
            <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
            <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
          </linearGradient>
        </defs>
      )}
      <rect
        x="0.5"
        y="0.5"
        width={width - 1}
        height={height - 1}
        rx={raio}
        fill={filled ? 'var(--ds-surface)' : 'none'}
        stroke={variant === 'espectro' ? `url(#${id})` : 'currentColor'}
        strokeWidth="1"
        strokeDasharray={variant === 'tracejada' ? '4 4' : undefined}
      />
    </svg>
  )
}

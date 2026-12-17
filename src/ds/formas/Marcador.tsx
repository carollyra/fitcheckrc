import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type MarcadorShape = 'cantos' | 'mira' | 'cota'
export type MarcadorOrientation = 'horizontal' | 'vertical'

export type MarcadorProps = {
  /** `cantos`: marcas de recorte nos quatro cantos do contêiner. `mira`: cruz de registro. `cota`: linha de medida com setas. */
  shape?: MarcadorShape
  /** Braço dos cantos ou lado da mira, em px. */
  size?: number
  /** Nos cantos: distância para fora do contêiner, em px. Negativo traz as marcas para dentro. */
  offset?: number
  /** Na cota: o valor escrito no meio da linha, como "320 px". */
  label?: ReactNode
  /** Na cota: direção da linha. A cota ocupa toda a largura (ou altura) do contêiner. */
  orientation?: MarcadorOrientation
  className?: string
}

const traco = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, shapeRendering: 'crispEdges' } as const

function Cantos({ size, offset, className }: { size: number; offset: number; className?: string }) {
  const canto = (lugar: CSSProperties, bordas: string) => (
    <span className={cn('absolute border-current', bordas)} style={{ width: size, height: size, ...lugar }} />
  )
  // Cada marca é um "L" que abraça o canto, como no visor de recorte.
  return (
    <span aria-hidden="true" className={cn('pointer-events-none absolute text-ds-fg-subtle', className)} style={{ inset: -offset }}>
      {canto({ top: 0, left: 0 }, 'border-t border-l')}
      {canto({ top: 0, right: 0 }, 'border-t border-r')}
      {canto({ bottom: 0, left: 0 }, 'border-b border-l')}
      {canto({ bottom: 0, right: 0 }, 'border-r border-b')}
    </span>
  )
}

function Mira({ size, className }: { size: number; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className={cn('inline-block shrink-0 text-ds-fg-subtle', className)}>
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <path {...traco} vectorEffect="non-scaling-stroke" d="M12 0v9M12 15v9M0 12h9M15 12h9" />
    </svg>
  )
}

/** Ponta da cota: seta cheia encostada no limite. */
function Seta({ giro }: { giro: number }) {
  return (
    <svg viewBox="0 0 6 8" width="6" height="8" className="shrink-0" style={{ transform: `rotate(${giro}deg)` }}>
      <path d="M0 4 6 0.5v7Z" fill="currentColor" />
    </svg>
  )
}

function Cota({ label, orientation, className }: { label: ReactNode; orientation: MarcadorOrientation; className?: string }) {
  const deitada = orientation === 'horizontal'
  const limite = <span className={cn('shrink-0 bg-current', deitada ? 'h-12 w-px' : 'h-px w-12')} />
  const linha = <span className={cn('min-h-0 min-w-0 flex-1 bg-current', deitada ? 'h-px' : 'w-px')} />

  return (
    <span
      aria-hidden="true"
      className={cn('flex items-center text-ds-fg-subtle', deitada ? 'w-full flex-row' : 'h-full flex-col', className)}
    >
      {limite}
      <Seta giro={deitada ? 0 : 90} />
      {linha}
      {label != null && (
        <span className={cn('shrink-0 font-ds-mono text-ds-caption2 whitespace-nowrap', deitada ? 'px-8' : 'py-6')}>{label}</span>
      )}
      {linha}
      <Seta giro={deitada ? 180 : 270} />
      {limite}
    </span>
  )
}

/** Marcas de registro e de medida, sempre decorativas. A cor vem de `currentColor`. */
export function Marcador({ shape = 'cantos', size, offset = 6, label, orientation = 'horizontal', className }: MarcadorProps) {
  if (shape === 'mira') return <Mira size={size ?? 24} className={className} />
  if (shape === 'cota') return <Cota label={label} orientation={orientation} className={className} />
  return <Cantos size={size ?? 8} offset={offset} className={className} />
}

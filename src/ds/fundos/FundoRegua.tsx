import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { cn } from '../../lib/cn'
import { camadaDeFundo, mascara, type FundoComumProps } from './comum'

export type FundoReguaSide = 'top' | 'bottom' | 'left' | 'right'

/** Altura dos traços: curto, de meia dezena e de dezena. */
const CURTO = 4
const MEIO = 7
const LONGO = 10
/** Faixa ocupada pela régua, com espaço para os números. */
const FAIXA = 24

const faixas: Record<FundoReguaSide, string> = {
  top: 'inset-x-0 top-0',
  bottom: 'inset-x-0 bottom-0',
  left: 'inset-y-0 left-0',
  right: 'inset-y-0 right-0',
}

export type FundoReguaProps = FundoComumProps & {
  /** Borda do contêiner em que a régua encosta. */
  side?: FundoReguaSide
  /** Distância entre dois traços, em px. A cada 10 traços sai um longo. */
  step?: number
  /** Escreve a medida em px ao lado de cada traço longo. */
  numbers?: boolean
}

/** Marcações de régua numa borda do contêiner, que precisa de `relative`. */
export function FundoRegua({ side = 'top', step = 8, numbers = false, intensity = 'sutil', fade = 'none', className }: FundoReguaProps) {
  const id = useId()
  const faixa = useRef<HTMLDivElement>(null)
  const [comprimento, setComprimento] = useState(0)
  const deitada = side === 'top' || side === 'bottom'
  const dezena = step * 10

  useEffect(() => {
    const no = faixa.current
    if (!no || !numbers) return
    const observador = new ResizeObserver(([entrada]) => setComprimento(deitada ? entrada.contentRect.width : entrada.contentRect.height))
    observador.observe(no)
    return () => observador.disconnect()
  }, [numbers, deitada])

  const tracos = Array.from({ length: 10 }, (_, indice) => {
    const posicao = indice * step + 0.5
    const altura = indice === 0 ? LONGO : indice === 5 ? MEIO : CURTO
    return (
      <path
        key={indice}
        d={deitada ? `M${posicao} 0V${altura}` : `M0 ${posicao}H${altura}`}
        stroke={indice === 0 ? 'var(--ds-fg-subtle)' : 'var(--ds-border-strong)'}
        strokeWidth="1"
        shapeRendering="crispEdges"
      />
    )
  })

  // A régua é desenhada para o topo e para a esquerda; nos outros lados é só espelhada.
  const espelho = side === 'bottom' ? 'scaleY(-1)' : side === 'right' ? 'scaleX(-1)' : undefined
  const quantos = numbers ? Math.floor(comprimento / dezena) + 1 : 0

  const lugarDoNumero = (indice: number): CSSProperties => {
    const aoLongo = indice * dezena + 4
    if (side === 'top') return { left: aoLongo, top: LONGO }
    if (side === 'bottom') return { left: aoLongo, bottom: LONGO }
    if (side === 'left') return { top: aoLongo, left: LONGO + 4 }
    return { top: aoLongo, right: LONGO + 4 }
  }

  return (
    <div aria-hidden="true" className={cn(camadaDeFundo, className)} style={{ ...mascara(fade), opacity: intensity === 'sutil' ? 0.65 : 1 }}>
      <div ref={faixa} className={cn('absolute', faixas[side])} style={deitada ? { height: FAIXA } : { width: FAIXA + 12 }}>
        <svg
          width={deitada ? '100%' : LONGO}
          height={deitada ? LONGO : '100%'}
          className={cn('absolute', side === 'bottom' ? 'bottom-0 left-0' : side === 'right' ? 'top-0 right-0' : 'top-0 left-0')}
          style={{ transform: espelho }}
        >
          <defs>
            <pattern id={id} width={deitada ? dezena : LONGO} height={deitada ? LONGO : dezena} patternUnits="userSpaceOnUse">
              {tracos}
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
        {Array.from({ length: quantos }, (_, indice) => (
          <span key={indice} className="absolute font-ds-mono text-ds-fg-subtle" style={{ fontSize: 9, lineHeight: '12px', ...lugarDoNumero(indice) }}>
            {indice * dezena}
          </span>
        ))}
      </div>
    </div>
  )
}

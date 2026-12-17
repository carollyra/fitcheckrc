import { useId } from 'react'
import { cn } from '../../lib/cn'
import { camadaDeFundo, mascara, type FundoComumProps, type FundoIntensity } from './comum'

export type FundoGradeMarks = 'none' | 'cruzes' | 'pontos'

const tintas: Record<FundoIntensity, { linha: string; mestra: string; marca: string; opacidadeDaMarca: number }> = {
  sutil: { linha: 'var(--ds-grade)', mestra: 'var(--ds-border-strong)', marca: 'var(--ds-fg-subtle)', opacidadeDaMarca: 0.55 },
  media: { linha: 'var(--ds-border-strong)', mestra: 'var(--ds-fg-disabled)', marca: 'var(--ds-fg-subtle)', opacidadeDaMarca: 0.9 },
}

/** Meio braço da cruz, em px. */
const BRACO = 4

export type FundoGradeProps = FundoComumProps & {
  /** Lado da célula, em px. */
  size?: number
  /** Marca nos cruzamentos. Com `majorEvery`, só os cruzamentos das linhas mestras são marcados. */
  marks?: FundoGradeMarks
  /** Desenha uma linha mestra, mais forte, a cada N células. */
  majorEvery?: number
}

/** Grade técnica fina para ficar atrás do conteúdo. O contêiner precisa de `relative`. */
export function FundoGrade({ size = 32, marks = 'none', majorEvery, intensity = 'sutil', fade = 'none', className }: FundoGradeProps) {
  const id = useId()
  const tinta = tintas[intensity]
  const mestras = majorEvery && majorEvery > 1 ? majorEvery : 0
  const modulo = mestras ? size * mestras : size
  // A marca fica no meio do próprio ladrilho, e o ladrilho é recuado meio módulo para ela cair no cruzamento sem ser cortada.
  const meio = modulo / 2
  const recuo = 0.5 - meio

  return (
    <svg aria-hidden="true" width="100%" height="100%" className={cn(camadaDeFundo, className)} style={mascara(fade)}>
      <defs>
        <pattern id={`${id}-fina`} width={size} height={size} patternUnits="userSpaceOnUse">
          <path d={`M0 .5H${size}M.5 0V${size}`} fill="none" stroke={tinta.linha} strokeWidth="1" shapeRendering="crispEdges" />
        </pattern>
        {mestras > 0 && (
          <pattern id={`${id}-mestra`} width={modulo} height={modulo} patternUnits="userSpaceOnUse">
            <path d={`M0 .5H${modulo}M.5 0V${modulo}`} fill="none" stroke={tinta.mestra} strokeWidth="1" shapeRendering="crispEdges" />
          </pattern>
        )}
        {marks !== 'none' && (
          <pattern id={`${id}-marca`} width={modulo} height={modulo} patternUnits="userSpaceOnUse" patternTransform={`translate(${recuo} ${recuo})`}>
            {marks === 'cruzes' ? (
              <path
                d={`M${meio - BRACO} ${meio}H${meio + BRACO}M${meio} ${meio - BRACO}V${meio + BRACO}`}
                fill="none"
                stroke={tinta.marca}
                strokeOpacity={tinta.opacidadeDaMarca}
                strokeWidth="1"
                shapeRendering="crispEdges"
              />
            ) : (
              <circle cx={meio} cy={meio} r="1.5" fill={tinta.marca} fillOpacity={tinta.opacidadeDaMarca} />
            )}
          </pattern>
        )}
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-fina)`} />
      {mestras > 0 && <rect width="100%" height="100%" fill={`url(#${id}-mestra)`} />}
      {marks !== 'none' && <rect width="100%" height="100%" fill={`url(#${id}-marca)`} />}
    </svg>
  )
}

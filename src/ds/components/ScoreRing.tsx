import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type ScoreRingSize = 'sm' | 'md' | 'lg'
export type ScoreRingTone = 'espectro' | 'auto' | 'brand' | 'neutral' | 'success' | 'warning' | 'danger'

const tamanhos: Record<ScoreRingSize, { lado: number; traco: number; numero: string; maximo: string; rotulo: string }> = {
  sm: { lado: 48, traco: 4, numero: 'text-ds-subheadline', maximo: 'text-ds-caption2', rotulo: 'text-ds-caption1' },
  md: { lado: 80, traco: 6, numero: 'text-ds-title1', maximo: 'text-ds-caption2', rotulo: 'text-ds-footnote' },
  lg: { lado: 120, traco: 8, numero: 'text-ds-h3', maximo: 'text-ds-caption1', rotulo: 'text-ds-footnote' },
}

const tons: Record<Exclude<ScoreRingTone, 'auto' | 'espectro'>, string> = {
  brand: 'stroke-ds-brand',
  neutral: 'stroke-ds-fg',
  success: 'stroke-ds-success-solid',
  warning: 'stroke-ds-warning-solid',
  danger: 'stroke-ds-danger-solid',
}

// Mais lenta que a mola dos controles: o arco precisa de tempo para ser lido.
const molaDoArco = { stiffness: 110, damping: 20, mass: 1 }

export type ScoreRingProps = {
  /** Nota de 0 a 100. */
  value: number
  size?: ScoreRingSize
  /** `espectro` traça o arco com o gradiente do espectro; `auto` escolhe a cor semântica pelo nível. */
  tone?: ScoreRingTone
  /** Limites entre nível baixo, médio e alto, usados pelo tom `auto`. */
  thresholds?: [number, number]
  /** Mostra "/100" abaixo do número. Não cabe no tamanho `sm`. */
  showMax?: boolean
  /** Texto abaixo do anel. Também nomeia o medidor para leitores de tela. */
  label?: ReactNode
  /** Enche o arco a partir do zero quando o anel aparece. */
  animateOnMount?: boolean
  className?: string
  'aria-label'?: string
}

/** Anel de nota de 0 a 100, com o arco em espectro e o número em mono animados juntos. */
export function ScoreRing({
  value,
  size = 'md',
  tone = 'espectro',
  thresholds = [50, 75],
  showMax = false,
  label,
  animateOnMount = false,
  className,
  ...resto
}: ScoreRingProps) {
  const reduzir = useReducedMotion()
  const idGradiente = useId()
  const nota = Math.min(100, Math.max(0, Math.round(value)))
  const medida = tamanhos[size]
  const raio = (medida.lado - medida.traco) / 2
  const centro = medida.lado / 2
  const cor =
    tone === 'espectro' ? undefined : tone === 'auto' ? (nota < thresholds[0] ? tons.danger : nota < thresholds[1] ? tons.warning : tons.success) : tons[tone]

  const mola = useSpring(animateOnMount && !reduzir ? 0 : nota, molaDoArco)
  useEffect(() => {
    if (reduzir) mola.jump(nota)
    else mola.set(nota)
  }, [mola, nota, reduzir])

  const arco = useTransform(mola, (atual) => Math.min(1, Math.max(0, atual / 100)))
  // Com ponta arredondada, um arco de comprimento zero ainda desenharia um ponto.
  const visivel = useTransform(mola, (atual) => (atual < 0.5 ? 0 : 1))
  const contagem = useTransform(mola, (atual) => Math.min(100, Math.max(0, Math.round(atual))))

  return (
    <div
      role="meter"
      aria-label={resto['aria-label'] ?? (typeof label === 'string' ? label : 'Nota')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={nota}
      aria-valuetext={`${nota} de 100`}
      className={cn('inline-flex flex-col items-center gap-8', className)}
    >
      <div className="relative" style={{ width: medida.lado, height: medida.lado }}>
        <svg aria-hidden="true" width={medida.lado} height={medida.lado} viewBox={`0 0 ${medida.lado} ${medida.lado}`} fill="none">
          {tone === 'espectro' && (
            <defs>
              {/* Em coordenadas do desenho, para o gradiente não depender da caixa do arco, que muda enquanto ele enche. */}
              <linearGradient id={idGradiente} gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={medida.lado} y2={medida.lado}>
                <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
                <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
                <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
                <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
                <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
              </linearGradient>
            </defs>
          )}
          <circle cx={centro} cy={centro} r={raio} strokeWidth={medida.traco} className="stroke-ds-bg-muted" />
          <g transform={`rotate(-90 ${centro} ${centro})`}>
            <motion.circle
              cx={centro}
              cy={centro}
              r={raio}
              strokeWidth={medida.traco}
              strokeLinecap="round"
              stroke={tone === 'espectro' ? `url(#${idGradiente})` : undefined}
              style={{ pathLength: arco, opacity: visivel }}
              className={cn('transition-colors duration-300 ease-ds', cor)}
            />
          </g>
        </svg>
        <span aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center font-ds-mono">
          <motion.span className={cn('font-medium text-ds-fg tabular-nums', medida.numero)}>{contagem}</motion.span>
          {showMax && size !== 'sm' && <span className={cn('text-ds-fg-subtle', medida.maximo)}>/100</span>}
        </span>
      </div>
      {label && <span className={cn('text-center font-medium text-ds-fg-muted', medida.rotulo)}>{label}</span>}
    </div>
  )
}

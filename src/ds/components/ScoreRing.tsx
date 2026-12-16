import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type ScoreRingSize = 'sm' | 'md' | 'lg'
export type ScoreRingTone = 'auto' | 'brand' | 'neutral' | 'success' | 'warning' | 'danger'

const tamanhos: Record<ScoreRingSize, { lado: number; traco: number; numero: string; rotulo: string }> = {
  sm: { lado: 48, traco: 5, numero: 'text-ds-subheadline font-semibold', rotulo: 'text-ds-caption1' },
  md: { lado: 80, traco: 7, numero: 'text-ds-title1', rotulo: 'text-ds-footnote' },
  lg: { lado: 120, traco: 9, numero: 'text-ds-h3', rotulo: 'text-ds-subheadline' },
}

const tons: Record<Exclude<ScoreRingTone, 'auto'>, string> = {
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
  /** `auto` escolhe a cor pelo nível: perigo, alerta ou sucesso. */
  tone?: ScoreRingTone
  /** Limites entre nível baixo, médio e alto, usados pelo tom `auto`. */
  thresholds?: [number, number]
  /** Texto abaixo do anel. Também nomeia o medidor para leitores de tela. */
  label?: ReactNode
  /** Desenha o arco a partir do zero quando o anel aparece. */
  animateOnMount?: boolean
  className?: string
  'aria-label'?: string
}

/** Anel de nota de 0 a 100, com o arco e o número animados juntos. */
export function ScoreRing({
  value,
  size = 'md',
  tone = 'auto',
  thresholds = [50, 75],
  label,
  animateOnMount = false,
  className,
  ...resto
}: ScoreRingProps) {
  const reduzir = useReducedMotion()
  const nota = Math.min(100, Math.max(0, Math.round(value)))
  const medida = tamanhos[size]
  const raio = (medida.lado - medida.traco) / 2
  const centro = medida.lado / 2
  const cor = tone === 'auto' ? (nota < thresholds[0] ? tons.danger : nota < thresholds[1] ? tons.warning : tons.success) : tons[tone]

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
          <circle cx={centro} cy={centro} r={raio} strokeWidth={medida.traco} className="stroke-ds-border" />
          <g transform={`rotate(-90 ${centro} ${centro})`}>
            <motion.circle
              cx={centro}
              cy={centro}
              r={raio}
              strokeWidth={medida.traco}
              strokeLinecap="round"
              style={{ pathLength: arco, opacity: visivel }}
              className={cn('transition-colors duration-300 ease-ds', cor)}
            />
          </g>
        </svg>
        <motion.span aria-hidden="true" className={cn('absolute inset-0 flex items-center justify-center text-ds-fg tabular-nums', medida.numero)}>
          {contagem}
        </motion.span>
      </div>
      {label && <span className={cn('text-center font-medium text-ds-fg-muted', medida.rotulo)}>{label}</span>}
    </div>
  )
}

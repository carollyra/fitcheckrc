import type { CSSProperties } from 'react'
import { cn } from '../lib/cn'

export type TomStatus = 'success' | 'warning' | 'danger'

const corDoArco: Record<TomStatus, string> = {
  success: 'stroke-green-500',
  warning: 'stroke-yellow-500',
  danger: 'stroke-red-500',
}

const RAIO = 18.5

const medidas = {
  /* Linhas de critério da Análise: arco a partir do topo. */
  padrao: { inicio: '-rotate-90' },
  /* Item do histórico em lista: arco a partir das 3 horas. */
  lista: { inicio: '' },
} as const

type MiniAnelProps = {
  valor: number
  tom: TomStatus
  variante?: keyof typeof medidas
  className?: string
}

/** Anel de 44px com a nota no centro; o arco cresce no sentido horário. */
export function MiniAnel({ valor, tom, variante = 'padrao', className }: MiniAnelProps) {
  const m = medidas[variante]
  const circunferencia = 2 * Math.PI * RAIO
  const proporcao = Math.min(100, Math.max(0, valor)) / 100
  const deslocamento = circunferencia * (1 - proporcao)

  return (
    <span aria-hidden="true" className={cn('relative flex size-44 shrink-0 items-center justify-center', className)}>
      <svg viewBox="0 0 44 44" fill="none" className={cn('absolute inset-0 size-full', m.inicio)}>
        <circle cx="22" cy="22" r="15.4" className="fill-neutral-0" />
        <circle
          cx="22"
          cy="22"
          r={RAIO}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circunferencia}
          strokeDashoffset={deslocamento}
          style={{ '--arco-inicio': circunferencia } as CSSProperties}
          className={cn('animate-arco', corDoArco[tom])}
        />
      </svg>
      <span className="relative text-label text-neutral-900/85 tabular-nums">{valor}</span>
    </span>
  )
}

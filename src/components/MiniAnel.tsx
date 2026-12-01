import type { CSSProperties } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import { cn } from '../lib/cn'

export type TomStatus = 'success' | 'warning' | 'danger'

const corDoArco: Record<TomStatus, string> = {
  success: 'stroke-green-500',
  warning: 'stroke-yellow-500',
  danger: 'stroke-red-500',
}

const RAIO = 18.5

type MiniAnelProps = {
  valor: number
  tom: TomStatus
  /** Valor de onde o arco e o número partem (padrão: o arco cresce do zero e o número fica fixo). */
  de?: number
  className?: string
}

/** Anel de 44px com a nota no centro; o arco começa no topo e cresce no sentido horário. */
export function MiniAnel({ valor, tom, de, className }: MiniAnelProps) {
  const circunferencia = 2 * Math.PI * RAIO
  const deslocamentoDe = (nota: number) => circunferencia * (1 - Math.min(100, Math.max(0, nota)) / 100)
  const numero = Math.round(useCountUp(valor, 700, de ?? valor))

  return (
    <span aria-hidden="true" className={cn('relative flex size-44 shrink-0 items-center justify-center', className)}>
      <svg viewBox="0 0 44 44" fill="none" className="absolute inset-0 size-full -rotate-90">
        <circle cx="22" cy="22" r="15.4" className="fill-neutral-0" />
        <circle
          cx="22"
          cy="22"
          r={RAIO}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circunferencia}
          strokeDashoffset={deslocamentoDe(valor)}
          style={{ '--arco-inicio': deslocamentoDe(de ?? 0) } as CSSProperties}
          className={cn('animate-arco', corDoArco[tom])}
        />
      </svg>
      <span className="relative text-label text-neutral-900/85 tabular-nums">{numero}</span>
    </span>
  )
}

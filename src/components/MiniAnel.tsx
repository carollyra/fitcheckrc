import { useEffect, useState } from 'react'
import { cn } from '../lib/cn'

export type TomStatus = 'success' | 'warning' | 'danger'

const corDoArco: Record<TomStatus, string> = {
  success: 'stroke-green-500',
  warning: 'stroke-yellow-500',
  danger: 'stroke-red-500',
}

const RAIO = 18
const CIRCUNFERENCIA = 2 * Math.PI * RAIO

type MiniAnelProps = {
  valor: number
  tom: TomStatus
  className?: string
}

/** Anel de 40px com a nota no centro; o arco começa no topo e cresce no sentido horário. */
export function MiniAnel({ valor, tom, className }: MiniAnelProps) {
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const frame = requestAnimationFrame(() => setVisivel(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const proporcao = Math.min(100, Math.max(0, valor)) / 100
  const deslocamento = CIRCUNFERENCIA * (1 - (visivel ? proporcao : 0))

  return (
    <span aria-hidden="true" className={cn('relative flex size-40 shrink-0 items-center justify-center', className)}>
      <svg viewBox="0 0 40 40" fill="none" className="absolute inset-0 size-40 -rotate-90">
        <circle cx="20" cy="20" r={RAIO} strokeWidth="4" className="stroke-neutral-50" />
        <circle
          cx="20"
          cy="20"
          r={RAIO}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={CIRCUNFERENCIA}
          strokeDashoffset={deslocamento}
          className={cn('transition-[stroke-dashoffset] duration-700 ease-apple', corDoArco[tom])}
        />
      </svg>
      <span className="relative text-label text-neutral-700 tabular-nums">{valor}</span>
    </span>
  )
}

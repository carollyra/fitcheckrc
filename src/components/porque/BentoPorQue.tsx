import { useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { CardAntesDepois, type StatusSugestao } from './CardAntesDepois'
import { CardFoto } from './CardFoto'

/**
 * Bento da seção "Por que o Fitcheck". O status da sugestão fica aqui, para o chip
 * de nota da foto reagir ao Aplicar, ao Descartar e ao "Ver de novo" do outro card.
 */
export function BentoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  const [status, setStatus] = useState<StatusSugestao>('inicial')

  return (
    <div className="grade-porque grid gap-12">
      <CardFoto status={status} reduzirMovimento={reduzirMovimento} />
      <CardAntesDepois status={status} onStatusChange={setStatus} reduzirMovimento={reduzirMovimento} />
    </div>
  )
}

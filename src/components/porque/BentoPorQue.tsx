import { useState } from 'react'
import { porque } from '../../data/porque'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { CardAntesDepois } from './CardAntesDepois'
import { CardFoto } from './CardFoto'

/** Bento da seção "Por que o Fitcheck": foto com a nota e o antes e depois do resumo. */
export function BentoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  // Conta as aplicações: cada uma refaz a animação do anel de 78 para 86.
  const [aplicacoes, setAplicacoes] = useState(0)

  return (
    <div className="grade-porque grid gap-12">
      <CardFoto aplicacoes={aplicacoes} reduzirMovimento={reduzirMovimento} />
      <CardAntesDepois
        reduzirMovimento={reduzirMovimento}
        onAplicar={() => setAplicacoes((n) => n + 1)}
        nota={porque.nota}
      />
    </div>
  )
}

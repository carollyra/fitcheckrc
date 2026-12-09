import { lazy, Suspense } from 'react'
import { classesGrade, classesSecao } from '../components/porque/layout'

// A seção usa a biblioteca de animação e a folha do chat: carrega à parte, como o carrossel.
const BlocoPorQue = lazy(() =>
  import('../components/porque/BlocoPorQue').then((m) => ({ default: m.BlocoPorQue })),
)

/** Reserva a altura dos cards enquanto a seção carrega, para a página não pular. */
function EspacoReservado() {
  return (
    <div aria-hidden="true" className={classesSecao}>
      <div className="h-96" />
      <div className={classesGrade}>
        <div className="porque-card-ajuste" />
        <div className="porque-card-pastas" />
      </div>
    </div>
  )
}

export function PorQue() {
  return (
    <Suspense fallback={<EspacoReservado />}>
      <BlocoPorQue />
    </Suspense>
  )
}

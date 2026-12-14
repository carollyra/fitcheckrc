import { lazy, Suspense } from 'react'

// A seção usa a biblioteca de animação: carrega à parte, como o carrossel.
const BlocoPorQue = lazy(() =>
  import('../components/porque/BlocoPorQue').then((m) => ({ default: m.BlocoPorQue })),
)

export function PorQue() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="porque porque-reserva" />}>
      <BlocoPorQue />
    </Suspense>
  )
}

import { lazy, Suspense } from 'react'

// O bloco usa a biblioteca de animação e as peças do chat: carrega à parte, como o carrossel.
const BlocoPorQue = lazy(() =>
  import('../components/porque/BlocoPorQue').then((m) => ({ default: m.BlocoPorQue })),
)

export function PorQue() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="porque-bloco mx-auto w-full max-w-porque" />}>
      <BlocoPorQue />
    </Suspense>
  )
}

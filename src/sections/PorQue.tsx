import { lazy, Suspense } from 'react'
import { classesBloco } from '../components/porque/layout'
import { cn } from '../lib/cn'

// A seção usa a biblioteca de animação: carrega à parte, como o carrossel.
const BlocoPorQue = lazy(() =>
  import('../components/porque/BlocoPorQue').then((m) => ({ default: m.BlocoPorQue })),
)

export function PorQue() {
  return (
    <Suspense fallback={<div aria-hidden="true" className={cn(classesBloco, 'porque-reserva')} />}>
      <BlocoPorQue />
    </Suspense>
  )
}

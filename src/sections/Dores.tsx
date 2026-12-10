import { lazy, Suspense } from 'react'

// A seção usa a biblioteca de animação: carrega à parte, como o carrossel.
const BlocoDores = lazy(() => import('../components/dores/BlocoDores').then((m) => ({ default: m.BlocoDores })))

export function Dores() {
  return (
    <Suspense fallback={<div aria-hidden="true" className="dores dores-reserva" />}>
      <BlocoDores />
    </Suspense>
  )
}

import { lazy, Suspense } from 'react'

// O carrossel traz as telas do app e a biblioteca de animação: carrega à parte.
const CarrosselProduto = lazy(() =>
  import('../components/carrossel/CarrosselProduto').then((m) => ({ default: m.CarrosselProduto })),
)

export function HowItWorks() {
  return (
    <Suspense fallback={<EspacoCarrossel />}>
      <CarrosselProduto />
    </Suspense>
  )
}

/** Reserva a altura do carrossel enquanto ele carrega, para a página não pular. */
function EspacoCarrossel() {
  return (
    <div aria-hidden="true" className="flex w-full flex-col items-center gap-48">
      <div className="h-120" />
      <div className="aspect-mockup w-full max-w-mockup rounded-2xl bg-neutral-50 md:w-4/5" />
    </div>
  )
}

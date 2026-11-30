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
    <div
      aria-hidden="true"
      className="palco-mesh palco-analisando mx-auto flex w-full max-w-palco flex-col items-center gap-24 rounded-2xl px-16 py-48 md:gap-32 md:rounded-3xl md:px-0"
    >
      <div className="h-120" />
      <div className="h-64 md:h-32" />
      <div className="flex w-full flex-col items-center gap-24 md:gap-32">
        <div className="moldura-carrossel aspect-app" />
        <div className="box-content h-36 py-4" />
      </div>
    </div>
  )
}

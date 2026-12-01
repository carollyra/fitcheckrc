import { lazy, Suspense } from 'react'
import { porque } from '../data/porque'

// Os cards animados usam a biblioteca de animação: carregam à parte, como o carrossel.
const BentoPorQue = lazy(() =>
  import('../components/porque/BentoPorQue').then((m) => ({ default: m.BentoPorQue })),
)

export function PorQue() {
  const [linha1, linha2] = porque.titulo

  return (
    <section aria-labelledby="porque-titulo" className="mx-auto flex w-full max-w-porque flex-col gap-32">
      <div className="flex flex-col gap-16 md:flex-row md:items-end md:justify-between md:gap-40">
        <div className="flex flex-col gap-8">
          <p className="text-caption text-primary-600">{porque.rotulo}</p>
          <h2 id="porque-titulo" className="font-display text-h2 text-neutral-900">
            {linha1} <br className="max-md:hidden" />
            {linha2}
          </h2>
        </div>
        <p className="text-body-md text-neutral-500 md:max-w-apoio">{porque.apoio}</p>
      </div>

      <Suspense fallback={<div aria-hidden="true" className="min-h-bento" />}>
        <BentoPorQue />
      </Suspense>
    </section>
  )
}

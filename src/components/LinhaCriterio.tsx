import type { Criterio } from '../data/analise'
import { seloDaNota } from '../lib/nota'
import { MiniAnel } from './MiniAnel'
import { Pill } from './ui/Pill'

/** Critério avaliado: anel e selo seguem a faixa da nota do critério. */
export function LinhaCriterio({ titulo, descricao, nota }: Criterio) {
  const { rotulo, tom } = seloDaNota(nota)

  return (
    <li className="flex items-center gap-12 rounded-16 border-b border-neutral-50 px-16 py-12 transition-colors duration-200 ease-apple last:border-b-0 hover:bg-neutral-50">
      <MiniAnel valor={nota} tom={tom} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="text-body-md font-medium text-neutral-900">
          {titulo}
          <span className="sr-only">, nota {nota} de 100</span>
        </span>
        <span className="text-body-sm text-neutral-500">{descricao}</span>
      </div>
      <Pill variant={tom} size="sm">
        {rotulo}
      </Pill>
    </li>
  )
}

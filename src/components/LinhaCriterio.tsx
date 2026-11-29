import { MiniAnel, type TomStatus } from './MiniAnel'
import { Pill } from './ui/Pill'

export type StatusCriterio = 'atende' | 'parcial' | 'nao-atende'

const status: Record<StatusCriterio, { rotulo: string; tom: TomStatus }> = {
  atende: { rotulo: 'Atende', tom: 'success' },
  parcial: { rotulo: 'Parcial', tom: 'warning' },
  'nao-atende': { rotulo: 'Não atende', tom: 'danger' },
}

export type Criterio = {
  titulo: string
  descricao: string
  nota: number
  status: StatusCriterio
}

export function LinhaCriterio({ titulo, descricao, nota, status: chave }: Criterio) {
  const { rotulo, tom } = status[chave]

  return (
    <li className="flex items-center gap-16 rounded-item border-b border-neutral-50 px-8 py-12 transition-colors duration-200 ease-apple last:border-b-0 hover:bg-neutral-50">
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

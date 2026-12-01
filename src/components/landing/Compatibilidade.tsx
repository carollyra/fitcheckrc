import { cn } from '../../lib/cn'

const corDaFaixa = {
  alta: 'bg-green-500',
  media: 'bg-primary-500',
  baixa: 'bg-yellow-500',
} as const

export type FaixaCriterio = keyof typeof corDaFaixa

/** Trilho de 8px com o preenchimento proporcional ao valor (0–100). */
function Trilho({ valor, cor, className }: { valor: number; cor: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('h-8 overflow-hidden rounded-full bg-neutral-100', className)}>
      <span className={cn('block h-full rounded-full', cor)} style={{ width: `${Math.min(100, Math.max(0, valor))}%` }} />
    </span>
  )
}

/** Cartão "Compatibilidade com a vaga" com a porcentagem e a barra. */
export function CartaoCompatibilidade({ valor, className }: { valor: number; className?: string }) {
  return (
    <div className={cn('flex w-full max-w-conta flex-col gap-16 rounded-lg border border-neutral-200 bg-neutral-0 p-24', className)}>
      <div className="flex items-center justify-between gap-16">
        <span className="text-body-sm text-neutral-500">Compatibilidade com a vaga</span>
        <span className="font-display text-title font-semibold text-primary-600">{valor}%</span>
      </div>
      <Trilho valor={valor} cor="bg-primary-500" className="block w-full" />
    </div>
  )
}

/** Barra de um critério com rótulo, trilho e valor; a cor segue a faixa. */
export function BarraCriterio({ rotulo, valor, faixa }: { rotulo: string; valor: number; faixa: FaixaCriterio }) {
  return (
    <div className="flex w-full items-center gap-16">
      <span className="w-96 shrink-0 text-body-sm text-neutral-700">{rotulo}</span>
      <Trilho valor={valor} cor={corDaFaixa[faixa]} className="flex-1" />
      <span className="text-body-sm text-neutral-900 tabular-nums">
        {valor}
        <span className="sr-only"> de 100</span>
      </span>
    </div>
  )
}

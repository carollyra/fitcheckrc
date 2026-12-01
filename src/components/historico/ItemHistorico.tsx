import { ArrowRight } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { LinkApp } from '../LinkApp'
import { MiniAnel, type TomStatus } from '../MiniAnel'
import { Icon } from '../ui/Icon'

type ItemHistoricoProps = {
  to: string
  cargo: string
  empresa: string
  quando: string
  nota: number
  tom: TomStatus
  className?: string
}

/** Linha do histórico em lista: anel da nota, vaga, quando e seta. */
export function ItemHistorico({ to, cargo, empresa, quando, nota, tom, className }: ItemHistoricoProps) {
  return (
    <LinkApp
      to={to}
      className={cn(
        'group flex w-full items-center gap-16 border-b border-neutral-100 px-20 py-16',
        'transition-colors duration-200 ease-apple hover:bg-neutral-50',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-400',
        className,
      )}
    >
      <MiniAnel valor={nota} tom={tom} variante="lista" />
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="truncate text-body-md font-medium text-neutral-900">{cargo}</span>
        <span className="truncate text-body-sm text-neutral-500">
          {empresa}
          <span className="sr-only">, nota {nota} de 100</span>
        </span>
      </span>
      <span className="shrink-0 text-body-sm text-neutral-400">{quando}</span>
      <Icon icon={ArrowRight} className="text-neutral-400 transition-colors duration-200 ease-apple group-hover:text-neutral-900" />
    </LinkApp>
  )
}

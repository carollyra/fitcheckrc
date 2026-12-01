import { cn } from '../../lib/cn'
import { LinkApp } from '../LinkApp'
import type { TomStatus } from '../MiniAnel'
import { PastaAnalise } from './PastaAnalise'

type CartaoAnaliseProps = {
  to: string
  state?: unknown
  titulo: string
  descricao: string
  nota?: number
  tom?: TomStatus
}

export function CartaoAnalise({ to, state, titulo, descricao, nota, tom }: CartaoAnaliseProps) {
  return (
    <LinkApp
      to={to}
      state={state}
      className={cn(
        'group flex flex-col gap-12 rounded-lg',
        'focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary-400',
      )}
    >
      <PastaAnalise nota={nota} tom={tom} />
      <span className="flex flex-col gap-4">
        <span className="text-label text-neutral-900">{titulo}</span>
        <span className="text-caption text-neutral-500">
          {descricao}
          {nota !== undefined && <span className="sr-only">, nota {nota} de 100</span>}
        </span>
      </span>
    </LinkApp>
  )
}

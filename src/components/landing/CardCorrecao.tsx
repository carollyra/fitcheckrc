import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Pill, type PillVariant } from '../ui/Pill'

type CardCorrecaoProps = {
  titulo: string
  selo: string
  tomSelo: PillVariant
  descricao: string
  trecho: string
  /** Ação opcional abaixo do trecho (ex.: "Aplicar sugestão"). */
  acao?: ReactNode
  className?: string
}

/** Card de correção: o que mudar, por quê e o trecho sugerido. */
export function CardCorrecao({ titulo, selo, tomSelo, descricao, trecho, acao, className }: CardCorrecaoProps) {
  return (
    <article className={cn('flex w-full flex-col gap-20 rounded-lg bg-neutral-50 p-32', className)}>
      <div className="flex items-center justify-between gap-16">
        <h3 className="text-body-md text-neutral-900">{titulo}</h3>
        <Pill variant={tomSelo} size="sm">
          {selo}
        </Pill>
      </div>
      <p className="text-body-sm text-neutral-500">{descricao}</p>
      <p className="rounded-lg bg-primary-50 p-16 text-body-sm text-neutral-700">{trecho}</p>
      {acao}
    </article>
  )
}

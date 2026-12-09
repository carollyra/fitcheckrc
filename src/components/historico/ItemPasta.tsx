import { Folder2 } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { tomDaNota } from '../../lib/nota'
import type { TomStatus } from '../MiniAnel'
import { Icon } from '../ui/Icon'
import { Pill } from '../ui/Pill'

const corDaPasta: Record<TomStatus, string> = {
  success: 'text-green-500',
  warning: 'text-yellow-500',
  danger: 'text-red-500',
}

type ItemPastaProps = {
  empresa: string
  cargo: string
  nota: number
  /** Pasta em evidência: contorno verde. */
  destaque?: boolean
  className?: string
}

/** Linha de uma pasta do Histórico: ícone na cor da nota, empresa, cargo e a nota num selo. */
export function ItemPasta({ empresa, cargo, nota, destaque = false, className }: ItemPastaProps) {
  const tom = tomDaNota(nota)

  return (
    <div
      className={cn(
        'flex items-center gap-12 rounded-16 border bg-neutral-0 px-16 py-16',
        destaque ? 'border-green-200' : 'border-transparent',
        className,
      )}
    >
      <Icon icon={Folder2} tamanho={24} className={corDaPasta[tom]} />
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="truncate text-label text-neutral-900">{empresa}</span>
        <span className="truncate text-caption text-neutral-500">{cargo}</span>
      </span>
      <Pill variant={tom} size="sm" className="tabular-nums">
        {nota}
      </Pill>
    </div>
  )
}

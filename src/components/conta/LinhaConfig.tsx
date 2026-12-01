import { ArrowRight, type Icon as IconsaxIcon } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'

type LinhaConfigProps = {
  rotulo: string
  valor?: ReactNode
  /** Com `onClick` a linha vira botão e mostra o ícone (seta por padrão). */
  onClick?: () => void
  icone?: IconsaxIcon
  /** `false` dentro de um cartão que já tem padding: a linha não recua nas laterais. */
  recuo?: boolean
  className?: string
}

/** Linha de ajustes: rótulo à esquerda, valor e seta à direita. */
export function LinhaConfig({ rotulo, valor, onClick, icone = ArrowRight, recuo = true, className }: LinhaConfigProps) {
  const conteudo = (
    <>
      <span className="text-body-sm text-neutral-900">{rotulo}</span>
      <span className="flex min-w-0 items-center gap-12">
        {valor !== undefined && <span className="truncate text-body-sm text-neutral-500">{valor}</span>}
        {onClick && <Icon icon={icone} className="text-neutral-400" />}
      </span>
    </>
  )

  const base = cn('flex w-full items-center justify-between gap-16 py-16 text-left', recuo && 'px-24', className)

  if (!onClick) return <div className={base}>{conteudo}</div>

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        base,
        'cursor-pointer transition-colors duration-200 ease-apple',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-400',
        recuo ? 'hover:bg-neutral-50' : 'hover:text-neutral-700',
      )}
    >
      {conteudo}
    </button>
  )
}

import { ArrowDown, ArrowUp } from 'iconsax-react'
import { useId } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'

type ItemPassoProps = {
  titulo: string
  descricao: string
  aberto: boolean
  onAlternar: () => void
  className?: string
}

/** Passo em sanfona: título com botão redondo; aberto mostra a explicação. */
export function ItemPasso({ titulo, descricao, aberto, onAlternar, className }: ItemPassoProps) {
  const corpoId = useId()
  return (
    <div className={cn('flex w-full flex-col gap-4 overflow-hidden rounded-2xl bg-neutral-50 px-24 py-10', className)}>
      <button
        type="button"
        aria-expanded={aberto}
        aria-controls={corpoId}
        onClick={onAlternar}
        className="flex w-full cursor-pointer items-center justify-between gap-16 rounded-xs text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
      >
        <span className="text-subtitle text-neutral-900">{titulo}</span>
        <span aria-hidden="true" className="flex size-36 shrink-0 items-center justify-center rounded-full bg-primary-500 text-neutral-0">
          <Icon icon={aberto ? ArrowUp : ArrowDown} />
        </span>
      </button>
      <p id={corpoId} hidden={!aberto} className="max-w-passo pb-2 text-body-sm text-neutral-500">
        {descricao}
      </p>
    </div>
  )
}

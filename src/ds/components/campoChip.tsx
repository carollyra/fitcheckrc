import { CloseCircle } from 'iconsax-react'
import type { KeyboardEvent, ReactNode, Ref } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

export type ChipDeCampoProps = {
  children: ReactNode
  /** Com `onRemove`, o chip ganha o botão de remover. */
  onRemove?: () => void
  /** Nome acessível do botão de remover, como "Remover Figma". */
  removeLabel?: string
  disabled?: boolean
  large?: boolean
  /** Fora da ordem do Tab quando o campo oferece outro caminho pelo teclado. */
  tabIndex?: number
  onKeyDown?: (evento: KeyboardEvent<HTMLButtonElement>) => void
  buttonRef?: Ref<HTMLButtonElement>
  className?: string
}

/** Chip que vive dentro de um campo (TagInput, Combobox múltiplo): o valor e, se couber, o botão de remover. */
export function ChipDeCampo({ children, onRemove, removeLabel, disabled = false, large = false, tabIndex, onKeyDown, buttonRef, className }: ChipDeCampoProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full min-w-0 items-center gap-2 rounded-ds-xs border border-ds-hairline bg-ds-recessed font-medium',
        large ? 'h-28 pl-10 text-ds-legenda' : 'h-24 pl-8 text-ds-pequeno',
        !onRemove && (large ? 'pr-10' : 'pr-8'),
        disabled ? 'text-ds-placeholder' : 'text-ds-strong',
        className,
      )}
    >
      <span className="truncate">{children}</span>
      {onRemove && (
        <button
          ref={buttonRef}
          type="button"
          aria-label={removeLabel}
          disabled={disabled}
          tabIndex={tabIndex}
          onKeyDown={onKeyDown}
          onClick={onRemove}
          className={cn(
            'ds-foco flex shrink-0 cursor-pointer items-center justify-center rounded-ds-xs text-ds-subtle transition-colors duration-200 ease-ds -outline-offset-2 hover:text-ds-strong disabled:cursor-not-allowed disabled:text-ds-placeholder',
            large ? 'size-28' : 'size-24',
          )}
        >
          <Icon icon={CloseCircle} size={14} />
        </button>
      )}
    </span>
  )
}

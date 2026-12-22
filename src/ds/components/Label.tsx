import { InfoCircle } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'
import { Tooltip, type TooltipPlacement } from './Tooltip'

export type LabelSize = 'sm' | 'md'

const tamanhos: Record<LabelSize, string> = {
  sm: 'text-ds-pequeno',
  md: 'text-ds-legenda',
}

export type LabelProps = {
  /** Id do controle que este rótulo nomeia. */
  htmlFor?: string
  /** Id do próprio rótulo, para quem o referencia com `aria-labelledby`. */
  id?: string
  /** Marca o campo como opcional. Com texto, troca a palavra mostrada. */
  optional?: boolean | string
  /** Explicação curta, aberta por um botão de informação ao lado do rótulo. */
  tooltip?: ReactNode
  /** Nome acessível do botão de informação. */
  tooltipLabel?: string
  tooltipPlacement?: TooltipPlacement
  size?: LabelSize
  /** Apaga o rótulo junto com o controle desabilitado. */
  disabled?: boolean
  /** `label` liga ao controle por `htmlFor`. `span` serve a grupos nomeados por `aria-labelledby`. */
  as?: 'label' | 'span'
  className?: string
  children: ReactNode
}

/**
 * Rótulo de um controle de formulário. O indicador de opcional faz parte do rótulo, e por isso do
 * nome acessível; o botão de informação fica fora dele, para não entrar no nome do campo.
 */
export function Label({
  htmlFor,
  id,
  optional = false,
  tooltip,
  tooltipLabel = 'Mais informações',
  tooltipPlacement = 'top',
  size = 'md',
  disabled = false,
  as = 'label',
  className,
  children,
}: LabelProps) {
  const classes = cn('min-w-0 font-medium', tamanhos[size], disabled ? 'text-ds-placeholder' : 'text-ds-strong')
  const conteudo = (
    <>
      {children}
      {optional && ' '}
      {optional && (
        <span className={cn('ml-2 font-normal', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
          {typeof optional === 'string' ? optional : 'opcional'}
        </span>
      )}
    </>
  )

  return (
    <span className={cn('inline-flex max-w-full items-center gap-6 font-ds-sans', className)}>
      {as === 'label' ? (
        <label id={id} htmlFor={htmlFor} className={classes}>
          {conteudo}
        </label>
      ) : (
        <span id={id} className={classes}>
          {conteudo}
        </span>
      )}
      {tooltip && (
        <Tooltip content={tooltip} placement={tooltipPlacement} delay={150}>
          <button
            type="button"
            aria-label={tooltipLabel}
            className="ds-foco -my-2 flex size-24 shrink-0 cursor-help items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:text-ds-strong"
          >
            <Icon icon={InfoCircle} size={16} />
          </button>
        </Tooltip>
      )}
    </span>
  )
}

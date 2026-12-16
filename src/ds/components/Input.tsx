import { useId, type InputHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import {
  Field,
  caixaBase,
  caixaDesabilitada,
  caixaErro,
  caixaNormal,
  caixaSomenteLeitura,
  type FieldSize,
} from './Field'
import { Icon, type Glifo } from './Icon'
import { Spinner } from './Spinner'

export type InputSize = FieldSize

const tamanhos: Record<InputSize, { caixa: string; icone: 14 | 16 | 20 }> = {
  sm: { caixa: 'h-32 gap-6 rounded-ds-sm px-10 text-ds-footnote', icone: 14 },
  md: { caixa: 'h-40 gap-8 rounded-ds-sm px-12 text-ds-subheadline', icone: 16 },
  lg: { caixa: 'h-48 gap-10 rounded-ds-md px-16 text-ds-callout', icone: 20 },
}

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  label?: ReactNode
  /** Texto de apoio embaixo do campo. */
  hint?: ReactNode
  /** Mensagem de erro. Com `true`, só marca o campo como inválido. */
  error?: ReactNode
  /** Ícone decorativo à esquerda. */
  leftIcon?: Glifo
  /** Texto curto (unidade, domínio) ou uma ação à direita. */
  suffix?: ReactNode
  /** Mostra o indicador à direita, por exemplo enquanto valida o valor. */
  loading?: boolean
  /** Classes da caixa que envolve o input (borda e fundo). `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Campo de texto de uma linha, com rótulo, dica e erro já ligados ao input. */
export function Input({
  size = 'md',
  label,
  hint,
  error,
  leftIcon,
  suffix,
  loading = false,
  disabled = false,
  readOnly = false,
  required,
  id: idExterno,
  className,
  boxClassName,
  'aria-describedby': descritoPor,
  ...resto
}: InputProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const medida = tamanhos[size]
  const invalido = Boolean(error)
  const mensagem = error && error !== true ? `${id}-erro` : hint ? `${id}-dica` : undefined

  // Clicar no ícone ou na folga da caixa leva o foco ao input, como se a caixa inteira fosse o campo.
  const focarCampo = (evento: MouseEvent<HTMLDivElement>) => {
    if ((evento.target as HTMLElement).closest('input, button, a')) return
    evento.preventDefault()
    evento.currentTarget.querySelector<HTMLInputElement>('[data-campo]')?.focus()
  }

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} disabled={disabled} size={size} className={className}>
      <div
        onMouseDown={disabled ? undefined : focarCampo}
        className={cn(
          caixaBase,
          'items-center',
          medida.caixa,
          disabled ? caixaDesabilitada : invalido ? caixaErro : readOnly ? caixaSomenteLeitura : caixaNormal,
          boxClassName,
        )}
      >
        {leftIcon && <Icon icon={leftIcon} size={medida.icone} className={disabled ? undefined : 'text-ds-fg-muted'} />}
        <input
          id={id}
          data-campo=""
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={invalido || undefined}
          aria-busy={loading || undefined}
          aria-describedby={cn(descritoPor, mensagem) || undefined}
          className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-ds-fg-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-fg-disabled"
          {...resto}
        />
        {loading && <Spinner size={medida.icone === 20 ? 16 : medida.icone} className="text-ds-fg-muted" />}
        {suffix && (
          <span className={cn('flex shrink-0 items-center', disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>{suffix}</span>
        )}
      </div>
    </Field>
  )
}

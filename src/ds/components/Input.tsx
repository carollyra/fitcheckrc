import type { InputHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react'
import { cn } from '../../lib/cn'
import {
  CampoDoControle,
  caixaBase,
  caixaDesabilitada,
  caixaErro,
  caixaNormal,
  caixaSomenteLeitura,
  medidasDoControle,
  useAvisoSemRotulo,
  useCampoDoControle,
  type ControlSize,
  type FieldControlProps,
} from './Field'
import { Icon, type Glifo } from './Icon'
import { Spinner } from './Spinner'

export type InputSize = ControlSize

type ControleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: InputSize
  /** Ícone decorativo à esquerda. */
  leftIcon?: Glifo
  /** Texto curto (unidade, domínio) à direita. Para botões e peças maiores, use InputGroup. */
  suffix?: ReactNode
  /** Mostra o indicador à direita, por exemplo enquanto valida o valor. */
  loading?: boolean
  /** Classes da caixa que envolve o input (borda e fundo). `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

export type InputProps = ControleProps & FieldControlProps

/** Clicar no ícone ou na folga da caixa leva o foco ao controle, como se a caixa inteira fosse o campo. */
export function focarCampo(evento: MouseEvent<HTMLElement>) {
  if ((evento.target as HTMLElement).closest('input, textarea, button, a')) return
  evento.preventDefault()
  evento.currentTarget.querySelector<HTMLElement>('[data-campo]')?.focus()
}

function Controle({
  size = 'base',
  leftIcon,
  suffix,
  loading = false,
  disabled: desabilitadoProprio = false,
  readOnly = false,
  required,
  id,
  boxClassName,
  'aria-describedby': descritoPor,
  ...resto
}: ControleProps) {
  const campo = useCampoDoControle()
  const medida = medidasDoControle[size]
  const disabled = desabilitadoProprio || campo.disabled
  useAvisoSemRotulo('Input', campo.comRotulo || Boolean(resto['aria-label'] || resto['aria-labelledby']))

  return (
    <div
      onMouseDown={disabled ? undefined : focarCampo}
      className={cn(
        caixaBase,
        'items-center',
        medida.caixa,
        disabled ? caixaDesabilitada : campo.invalido ? caixaErro : readOnly ? caixaSomenteLeitura : caixaNormal,
        boxClassName,
      )}
    >
      {leftIcon && <Icon icon={leftIcon} size={medida.icone} className={disabled ? undefined : 'text-ds-subtle'} />}
      <input
        id={id ?? campo.id}
        data-campo=""
        disabled={disabled}
        readOnly={readOnly}
        required={required ?? campo.required}
        aria-invalid={campo.invalido || undefined}
        aria-busy={loading || undefined}
        aria-describedby={cn(descritoPor, campo.descritoPor) || undefined}
        className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-ds-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-placeholder"
        {...resto}
      />
      {loading && <Spinner size={medida.icone === 20 ? 16 : medida.icone} className="text-ds-subtle" />}
      {suffix && <span className={cn('flex shrink-0 items-center', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>{suffix}</span>}
    </div>
  )
}

/**
 * Campo de texto de uma linha. Com `label`, já vem com o Field: rótulo, descrição e erro ligados ao input.
 * Sem `label`, vai dentro de um Field ou recebe `aria-label`.
 */
export function Input({ label, description, error, labelTooltip, optional, className, ...controle }: InputProps) {
  return (
    <CampoDoControle
      id={controle.id}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={controle.required}
      disabled={controle.disabled}
      className={className}
    >
      <Controle {...controle} />
    </CampoDoControle>
  )
}

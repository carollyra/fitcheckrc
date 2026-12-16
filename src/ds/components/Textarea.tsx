import { useId, useLayoutEffect, useRef, useState, type ChangeEvent, type ReactNode, type Ref, type TextareaHTMLAttributes } from 'react'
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
import { Spinner } from './Spinner'

export type TextareaSize = FieldSize

const tamanhos: Record<TextareaSize, { caixa: string; campo: string }> = {
  sm: { caixa: 'rounded-ds-sm text-ds-footnote', campo: 'px-10 py-6' },
  md: { caixa: 'rounded-ds-sm text-ds-subheadline', campo: 'px-12 py-10' },
  lg: { caixa: 'rounded-ds-md text-ds-callout', campo: 'px-16 py-12' },
}

export type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  size?: TextareaSize
  label?: ReactNode
  /** Texto de apoio embaixo do campo. */
  hint?: ReactNode
  /** Mensagem de erro. Com `true`, só marca o campo como inválido. */
  error?: ReactNode
  /** Mostra o contador de caracteres no rodapé. Com `maxLength`, vira "usados / limite". */
  showCount?: boolean
  /** Cresce com o texto, a partir de `rows`, em vez de rolar por dentro. */
  autoGrow?: boolean
  /** Teto do crescimento, em linhas. Passou disso, o campo rola. */
  maxRows?: number
  loading?: boolean
  /** Classes da caixa que envolve o textarea (borda e fundo). `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLTextAreaElement>
}

const numero = new Intl.NumberFormat('pt-BR')

/** Campo de texto de várias linhas, com contador e crescimento automático opcionais. */
export function Textarea({
  value,
  defaultValue = '',
  size = 'md',
  label,
  hint,
  error,
  showCount = false,
  autoGrow = false,
  maxRows,
  loading = false,
  disabled = false,
  readOnly = false,
  required,
  rows = 3,
  maxLength,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  ref,
  'aria-describedby': descritoPor,
  ...resto
}: TextareaProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const campo = useRef<HTMLTextAreaElement | null>(null)
  const [interno, setInterno] = useState(defaultValue)
  const texto = value ?? interno
  const medida = tamanhos[size]
  const invalido = Boolean(error)
  const mensagem = error && error !== true ? `${id}-erro` : hint ? `${id}-dica` : undefined

  useLayoutEffect(() => {
    const no = campo.current
    if (!no || !autoGrow) return
    const estilo = getComputedStyle(no)
    const folga = parseFloat(estilo.paddingTop) + parseFloat(estilo.paddingBottom)
    const teto = maxRows ? parseFloat(estilo.lineHeight) * maxRows + folga : Infinity
    no.style.height = 'auto'
    no.style.overflowY = no.scrollHeight > teto ? 'auto' : 'hidden'
    no.style.height = `${Math.min(no.scrollHeight, teto)}px`
  }, [texto, autoGrow, maxRows, size])

  const ligar = (no: HTMLTextAreaElement | null) => {
    campo.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  const aoMudar = (evento: ChangeEvent<HTMLTextAreaElement>) => {
    setInterno(evento.target.value)
    onChange?.(evento)
  }

  const contador = showCount && (
    <span aria-hidden="true">
      {numero.format(texto.length)}
      {maxLength !== undefined && ` / ${numero.format(maxLength)}`}
    </span>
  )

  return (
    <Field
      id={id}
      label={label}
      hint={hint}
      error={error}
      required={required}
      disabled={disabled}
      size={size}
      counter={contador}
      className={className}
    >
      <div
        className={cn(
          caixaBase,
          medida.caixa,
          disabled ? caixaDesabilitada : invalido ? caixaErro : readOnly ? caixaSomenteLeitura : caixaNormal,
          boxClassName,
        )}
      >
        <textarea
          ref={ligar}
          id={id}
          data-campo=""
          rows={rows}
          maxLength={maxLength}
          value={value}
          defaultValue={value === undefined ? defaultValue : undefined}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={invalido || undefined}
          aria-busy={loading || undefined}
          aria-describedby={cn(descritoPor, mensagem) || undefined}
          onChange={aoMudar}
          className={cn(
            'block w-full min-w-0 bg-transparent outline-none placeholder:text-ds-fg-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-fg-disabled',
            autoGrow ? 'resize-none' : 'resize-y',
            medida.campo,
            loading && 'pr-36',
          )}
          {...resto}
        />
        {loading && <Spinner size={16} className="absolute top-10 right-12 text-ds-fg-muted" />}
      </div>
    </Field>
  )
}

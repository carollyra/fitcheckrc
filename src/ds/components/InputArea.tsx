import { useLayoutEffect, useRef, useState, type ChangeEvent, type Ref, type TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'
import {
  CampoDoControle,
  caixaBase,
  caixaDesabilitada,
  caixaErro,
  caixaNormal,
  caixaSomenteLeitura,
  useAvisoSemRotulo,
  useCampoDoControle,
  type ControlSize,
  type FieldControlProps,
} from './Field'
import { Spinner } from './Spinner'

export type InputAreaSize = ControlSize

const tamanhos: Record<InputAreaSize, { caixa: string; campo: string }> = {
  xs: { caixa: 'rounded-ds-xs text-ds-pequeno', campo: 'px-8 py-6' },
  sm: { caixa: 'rounded-ds-sm text-ds-legenda', campo: 'px-10 py-6' },
  base: { caixa: 'rounded-ds-sm text-ds-legenda', campo: 'px-12 py-10' },
  lg: { caixa: 'rounded-ds-md text-ds-corpo', campo: 'px-16 py-12' },
}

type ControleProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  size?: InputAreaSize
  /** Mostra o contador de caracteres no rodapé. Com `maxLength`, vira "usados / limite". */
  showCount?: boolean
  /** Cresce com o texto, de `minRows` até `maxRows`, em vez de rolar por dentro. */
  autoResize?: boolean
  /** Altura mínima, em linhas, com `autoResize`. Sem ele, vale `rows`. */
  minRows?: number
  /** Teto do crescimento, em linhas. Passou disso, o campo rola. */
  maxRows?: number
  loading?: boolean
  /** Classes da caixa que envolve o textarea (borda e fundo). `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLTextAreaElement>
}

export type InputAreaProps = ControleProps & FieldControlProps

const numero = new Intl.NumberFormat('pt-BR')

function Controle({
  texto,
  aoDigitar,
  value,
  defaultValue,
  size = 'base',
  autoResize = false,
  minRows,
  maxRows,
  loading = false,
  disabled: desabilitadoProprio = false,
  readOnly = false,
  required,
  rows = 3,
  id,
  boxClassName,
  onChange,
  ref,
  'aria-describedby': descritoPor,
  ...resto
}: Omit<ControleProps, 'showCount'> & { texto: string; aoDigitar: (texto: string) => void }) {
  const campo = useCampoDoControle()
  const no = useRef<HTMLTextAreaElement | null>(null)
  const medida = tamanhos[size]
  const disabled = desabilitadoProprio || campo.disabled
  useAvisoSemRotulo('InputArea', campo.comRotulo || Boolean(resto['aria-label'] || resto['aria-labelledby']))

  // Mede o conteúdo e ajusta a altura entre o piso (as linhas iniciais) e o teto (`maxRows`).
  useLayoutEffect(() => {
    const area = no.current
    if (!area || !autoResize) return
    const estilo = getComputedStyle(area)
    const folga = parseFloat(estilo.paddingTop) + parseFloat(estilo.paddingBottom)
    const teto = maxRows ? parseFloat(estilo.lineHeight) * maxRows + folga : Infinity
    area.style.height = 'auto'
    area.style.overflowY = area.scrollHeight > teto ? 'auto' : 'hidden'
    area.style.height = `${Math.min(area.scrollHeight, teto)}px`
  }, [texto, autoResize, minRows, maxRows, rows, size])

  const ligar = (elemento: HTMLTextAreaElement | null) => {
    no.current = elemento
    if (typeof ref === 'function') ref(elemento)
    else if (ref) ref.current = elemento
  }

  const aoMudar = (evento: ChangeEvent<HTMLTextAreaElement>) => {
    aoDigitar(evento.target.value)
    onChange?.(evento)
  }

  return (
    <div
      className={cn(
        caixaBase,
        medida.caixa,
        disabled ? caixaDesabilitada : campo.invalido ? caixaErro : readOnly ? caixaSomenteLeitura : caixaNormal,
        boxClassName,
      )}
    >
      <textarea
        ref={ligar}
        id={id ?? campo.id}
        data-campo=""
        rows={autoResize ? (minRows ?? rows) : rows}
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        disabled={disabled}
        readOnly={readOnly}
        required={required ?? campo.required}
        aria-invalid={campo.invalido || undefined}
        aria-busy={loading || undefined}
        aria-describedby={cn(descritoPor, campo.descritoPor) || undefined}
        onChange={aoMudar}
        className={cn(
          'block w-full min-w-0 bg-transparent outline-none placeholder:text-ds-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-placeholder',
          autoResize ? 'resize-none' : 'resize-y',
          medida.campo,
          loading && 'pr-36',
        )}
        {...resto}
      />
      {loading && <Spinner size={16} className="absolute top-10 right-12 text-ds-subtle" />}
    </div>
  )
}

/**
 * Campo de texto de várias linhas, com contador e crescimento automático opcionais.
 * Com `label`, já vem com o Field. Sem `label`, vai dentro de um Field ou recebe `aria-label`.
 */
export function InputArea({ label, description, error, labelTooltip, optional, showCount = false, className, ...controle }: InputAreaProps) {
  const [interno, setInterno] = useState(controle.defaultValue ?? '')
  const texto = controle.value ?? interno

  const contador = showCount && (
    <span aria-hidden="true">
      {numero.format(texto.length)}
      {controle.maxLength !== undefined && ` / ${numero.format(controle.maxLength)}`}
    </span>
  )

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
      counter={contador}
      className={className}
    >
      <Controle {...controle} texto={texto} aoDigitar={setInterno} />
    </CampoDoControle>
  )
}

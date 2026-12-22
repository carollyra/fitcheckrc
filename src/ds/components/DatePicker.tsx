import { ArrowLeft2, ArrowRight2, Calendar } from 'iconsax-react'
import { motion } from 'framer-motion'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '../../lib/cn'
import { duracao, transicao } from '../tokens/motion'
import { CampoDoControle, useAvisoSemRotulo, useCampoDoControle, type ControlSize, type FieldControlProps } from './Field'
import { Flutuante, botaoDeCampo, medidasDaLista } from './flutuante'
import { Icon } from './Icon'
import { Select } from './Select'
import { focaveis, type Posicao } from './sobreposicao'

export type DatePickerMode = 'single' | 'multiple' | 'range'
/** Intervalo de datas. `to` fica `null` enquanto a pessoa só escolheu o começo. */
export type DateRange = { from: Date | null; to: Date | null }
export type DatePickerPreset<Valor> = { label: string; value: Valor }

type PropsComuns = {
  /** Primeiro dia que pode ser escolhido. */
  min?: Date
  /** Último dia que pode ser escolhido. */
  max?: Date
  /** Bloqueia dias avulsos, como fins de semana. */
  isDateDisabled?: (date: Date) => boolean
  /** Meses mostrados lado a lado. */
  numberOfMonths?: 1 | 2
  /** `label` mostra o mês por extenso; `dropdown` troca por seletores de mês e ano. */
  captionLayout?: 'label' | 'dropdown'
  /** Mês mostrado ao abrir. O padrão é o mês da data escolhida ou o mês atual. */
  defaultMonth?: Date
  /** Idioma dos nomes de mês e dia, no formato do Intl. */
  locale?: string
  /** Nome do calendário para leitores de tela. */
  'aria-label'?: string
  className?: string
}

type PropsUnico = {
  mode?: 'single'
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | null) => void
  /** Atalhos ao lado do calendário, como "Hoje". */
  presets?: DatePickerPreset<Date>[]
}

type PropsMultiplo = {
  mode: 'multiple'
  value?: Date[]
  defaultValue?: Date[]
  onValueChange?: (value: Date[]) => void
  presets?: DatePickerPreset<Date[]>[]
}

type PropsIntervalo = {
  mode: 'range'
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (value: DateRange) => void
  presets?: DatePickerPreset<DateRange>[]
}

export type DatePickerProps = PropsComuns & (PropsUnico | PropsMultiplo | PropsIntervalo)

type Valor = Date | null | Date[] | DateRange

const dia = (data: Date) => new Date(data.getFullYear(), data.getMonth(), data.getDate())
const mes = (data: Date) => new Date(data.getFullYear(), data.getMonth(), 1)
const somarDias = (data: Date, quantos: number) => new Date(data.getFullYear(), data.getMonth(), data.getDate() + quantos)
const diasNoMes = (ano: number, indice: number) => new Date(ano, indice + 1, 0).getDate()
/** Soma meses mantendo o dia; se o mês de destino for mais curto, fica no último dia dele. */
const somarMeses = (data: Date, quantos: number) => {
  const alvo = new Date(data.getFullYear(), data.getMonth() + quantos, 1)
  return new Date(alvo.getFullYear(), alvo.getMonth(), Math.min(data.getDate(), diasNoMes(alvo.getFullYear(), alvo.getMonth())))
}
const mesmoDia = (a: Date | null | undefined, b: Date | null | undefined) => Boolean(a && b && dia(a).getTime() === dia(b).getTime())
const chave = (data: Date) => `${data.getFullYear()}-${data.getMonth() + 1}-${data.getDate()}`
const ehIntervalo = (valor: Valor): valor is DateRange => valor !== null && !Array.isArray(valor) && !(valor instanceof Date)

function mesmoValor(a: Valor, b: Valor): boolean {
  if (a instanceof Date || b instanceof Date) return a instanceof Date && b instanceof Date && mesmoDia(a, b)
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((data, i) => mesmoDia(data, b[i]))
  if (ehIntervalo(a) && ehIntervalo(b)) return mesmoDia(a.from, b.from) && mesmoDia(a.to, b.to)
  return a === b
}

/** Guarda o valor quando o componente não é controlado e avisa quem usa a cada mudança. */
function useValor(props: DatePickerProps) {
  const modo: DatePickerMode = props.mode ?? 'single'
  const vazio: Valor = modo === 'multiple' ? [] : modo === 'range' ? { from: null, to: null } : null
  const [interno, setInterno] = useState<Valor>(props.defaultValue ?? vazio)
  const valor: Valor = props.value !== undefined ? props.value : interno
  const mudar = (novo: Valor) => {
    setInterno(novo)
    ;(props.onValueChange as ((valor: Valor) => void) | undefined)?.(novo)
  }
  return { modo, valor, mudar }
}

const primeiraData = (valor: Valor) => (valor instanceof Date ? valor : Array.isArray(valor) ? (valor[0] ?? null) : valor ? valor.from : null)

type CalendarioProps = Omit<PropsComuns, 'className'> & {
  modo: DatePickerMode
  valor: Valor
  aoMudar: (valor: Valor) => void
  presets?: DatePickerPreset<Valor>[]
}

const botaoDeNavegar =
  'ds-foco flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder aria-disabled:hover:bg-transparent'

/** O calendário em si, sem moldura: usado pelo DatePicker e pelo DatePickerField. */
function Calendario({
  modo,
  valor,
  aoMudar,
  min,
  max,
  isDateDisabled,
  numberOfMonths = 1,
  captionLayout = 'label',
  defaultMonth,
  presets,
  locale = 'pt-BR',
  'aria-label': rotuloAcessivel = 'Calendário',
}: CalendarioProps) {
  const id = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const pedirFoco = useRef(false)
  const [hoje] = useState(() => dia(new Date()))
  const minimo = useMemo(() => (min ? dia(min) : null), [min])
  const maximo = useMemo(() => (max ? dia(max) : null), [max])

  const limitar = (data: Date) => (minimo && data < minimo ? minimo : maximo && data > maximo ? maximo : data)
  const [foco, setFoco] = useState(() => limitar(dia(primeiraData(valor) ?? defaultMonth ?? hoje)))
  const [visivel, setVisivel] = useState(() => mes(defaultMonth ?? foco))
  const [passeio, setPasseio] = useState<Date | null>(null)

  const formatos = useMemo(
    () => ({
      titulo: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      mes: new Intl.DateTimeFormat(locale, { month: 'long' }),
      completo: new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
      curto: new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }),
      semanaCurta: new Intl.DateTimeFormat(locale, { weekday: 'narrow' }),
      semanaLonga: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
    }),
    [locale],
  )
  /* A semana começa no domingo: 4 de janeiro de 2026 é um domingo. */
  const diasDaSemana = useMemo(() => Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + i)), [])
  const maiuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1)

  const meses = Array.from({ length: numberOfMonths }, (_, i) => somarMeses(visivel, i))
  const ultimoVisivel = meses[meses.length - 1]
  const bloqueado = (data: Date) => Boolean((minimo && data < minimo) || (maximo && data > maximo) || isDateDisabled?.(data))
  const podeVoltar = !minimo || somarDias(visivel, -1) >= minimo
  const podeAvancar = !maximo || somarMeses(ultimoVisivel, 1) <= maximo

  const unico = valor instanceof Date ? valor : null
  const varios = Array.isArray(valor) ? valor : []
  const faixa = ehIntervalo(valor) ? valor : null
  /* Com só o começo escolhido, o dia sob o ponteiro ou o foco mostra como o intervalo vai ficar. */
  const pontas = faixa?.from ? [faixa.from, faixa.to ?? passeio ?? faixa.from].sort((a, b) => a.getTime() - b.getTime()) : null

  const selecionado = (data: Date) =>
    modo === 'single' ? mesmoDia(unico, data) : modo === 'multiple' ? varios.some((outra) => mesmoDia(outra, data)) : mesmoDia(faixa?.from, data) || mesmoDia(faixa?.to, data)
  const naFaixa = (data: Date) => Boolean(pontas && data >= dia(pontas[0]) && data <= dia(pontas[1]))

  const mostrar = (data: Date) => {
    if (data < visivel) setVisivel(mes(data))
    else if (data >= somarMeses(ultimoVisivel, 1)) setVisivel(somarMeses(mes(data), 1 - numberOfMonths))
  }

  const escolher = (data: Date) => {
    if (bloqueado(data)) return
    setFoco(data)
    if (modo === 'single') aoMudar(data)
    else if (modo === 'multiple') {
      const sem = varios.filter((outra) => !mesmoDia(outra, data))
      aoMudar(sem.length < varios.length ? sem : [...varios, data].sort((a, b) => a.getTime() - b.getTime()))
    } else if (!faixa?.from || faixa.to) aoMudar({ from: data, to: null })
    else aoMudar(data < dia(faixa.from) ? { from: data, to: faixa.from } : { from: faixa.from, to: data })
    setPasseio(null)
  }

  const moverFoco = (data: Date) => {
    const alvo = limitar(data)
    pedirFoco.current = true
    setFoco(alvo)
    mostrar(alvo)
  }

  const trocarMes = (novo: Date) => {
    setVisivel(novo)
    // O dia que recebe o Tab acompanha o mês mostrado.
    const fim = somarMeses(novo, numberOfMonths)
    if (foco < novo || foco >= fim) setFoco(limitar(new Date(novo.getFullYear(), novo.getMonth(), Math.min(foco.getDate(), diasNoMes(novo.getFullYear(), novo.getMonth())))))
  }

  useEffect(() => {
    if (!pedirFoco.current) return
    pedirFoco.current = false
    raiz.current?.querySelector<HTMLElement>(`[data-dia="${chave(foco)}"]`)?.focus()
  }, [foco, visivel])

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (!(evento.target as HTMLElement).hasAttribute('data-dia')) return
    const passos: Record<string, () => Date> = {
      ArrowLeft: () => somarDias(foco, -1),
      ArrowRight: () => somarDias(foco, 1),
      ArrowUp: () => somarDias(foco, -7),
      ArrowDown: () => somarDias(foco, 7),
      Home: () => somarDias(foco, -foco.getDay()),
      End: () => somarDias(foco, 6 - foco.getDay()),
      PageUp: () => somarMeses(foco, evento.shiftKey ? -12 : -1),
      PageDown: () => somarMeses(foco, evento.shiftKey ? 12 : 1),
    }
    const passo = passos[evento.key]
    if (!passo) return
    evento.preventDefault()
    const alvo = passo()
    moverFoco(alvo)
    if (modo === 'range' && faixa?.from && !faixa.to) setPasseio(limitar(alvo))
  }

  const anoInicial = Math.min(minimo?.getFullYear() ?? hoje.getFullYear() - 10, visivel.getFullYear())
  const anoFinal = Math.max(maximo?.getFullYear() ?? hoje.getFullYear() + 10, visivel.getFullYear())

  const resumo =
    modo === 'single'
      ? unico
        ? `Data escolhida: ${formatos.curto.format(unico)}`
        : ''
      : modo === 'multiple'
        ? varios.length > 0
          ? `${varios.length} ${varios.length === 1 ? 'data escolhida' : 'datas escolhidas'}`
          : ''
        : faixa?.from
          ? faixa.to
            ? `Intervalo escolhido: de ${formatos.curto.format(faixa.from)} até ${formatos.curto.format(faixa.to)}`
            : `Começo do intervalo: ${formatos.curto.format(faixa.from)}. Escolha o fim.`
          : ''

  return (
    <div ref={raiz} role="group" aria-label={rotuloAcessivel} className="flex max-w-full flex-col gap-12 sm:flex-row">
      {presets && presets.length > 0 && (
        <div role="group" aria-label="Atalhos" className="flex flex-row flex-wrap gap-4 sm:w-[148px] sm:shrink-0 sm:flex-col sm:flex-nowrap sm:border-r sm:border-ds-hairline sm:pr-12">
          {presets.map((preset) => {
            const atual = mesmoValor(preset.value, valor)
            return (
              <button
                key={preset.label}
                type="button"
                aria-pressed={atual}
                onClick={() => {
                  aoMudar(preset.value)
                  const inicio = primeiraData(preset.value)
                  if (!inicio) return
                  setFoco(limitar(dia(inicio)))
                  setVisivel(mes(inicio))
                }}
                className={cn(
                  'ds-foco flex h-32 cursor-pointer items-center rounded-ds-sm px-10 text-left text-ds-legenda whitespace-nowrap transition-colors duration-200 ease-ds',
                  atual ? 'bg-ds-brand-tint font-medium text-ds-strong' : 'text-ds-default hover:bg-ds-hover',
                )}
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      )}

      <div onKeyDown={aoTeclar} className="flex flex-wrap gap-x-24 gap-y-16">
        {meses.map((inicio, posicao) => {
          const ano = inicio.getFullYear()
          const indiceDoMes = inicio.getMonth()
          const titulo = maiuscula(formatos.titulo.format(inicio))
          const folga = inicio.getDay()
          const total = diasNoMes(ano, indiceDoMes)
          const comSeletores = captionLayout === 'dropdown' && posicao === 0
          return (
            <div key={chave(inicio)} className="flex flex-col gap-8">
              <div className="flex h-32 items-center justify-between gap-4">
                {posicao === 0 ? (
                  <button
                    type="button"
                    aria-label="Mês anterior"
                    aria-disabled={!podeVoltar || undefined}
                    onClick={() => podeVoltar && trocarMes(somarMeses(visivel, -1))}
                    className={botaoDeNavegar}
                  >
                    <Icon icon={ArrowLeft2} size={16} />
                  </button>
                ) : (
                  <span className="size-32" />
                )}
                {comSeletores ? (
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="w-[124px]">
                      <Select
                        size="sm"
                        aria-label="Mês"
                        value={String(indiceDoMes)}
                        onValueChange={(novo) => trocarMes(new Date(ano, Number(novo), 1))}
                        options={Array.from({ length: 12 }, (_, i) => ({
                          value: String(i),
                          label: maiuscula(formatos.mes.format(new Date(ano, i, 1))),
                          disabled: Boolean((minimo && new Date(ano, i + 1, 0) < minimo) || (maximo && new Date(ano, i, 1) > maximo)),
                        }))}
                      />
                    </div>
                    <div className="w-[84px]">
                      <Select
                        size="sm"
                        aria-label="Ano"
                        value={String(ano)}
                        onValueChange={(novo) => trocarMes(mes(limitar(new Date(Number(novo), indiceDoMes, 1))))}
                        options={Array.from({ length: anoFinal - anoInicial + 1 }, (_, i) => ({ value: String(anoInicial + i), label: String(anoInicial + i) }))}
                      />
                    </div>
                  </div>
                ) : (
                  <div id={`${id}-titulo-${posicao}`} aria-live="polite" className="text-ds-legenda font-semibold text-ds-strong">
                    {titulo}
                  </div>
                )}
                {posicao === meses.length - 1 ? (
                  <button
                    type="button"
                    aria-label="Próximo mês"
                    aria-disabled={!podeAvancar || undefined}
                    onClick={() => podeAvancar && trocarMes(somarMeses(visivel, 1))}
                    className={botaoDeNavegar}
                  >
                    <Icon icon={ArrowRight2} size={16} />
                  </button>
                ) : (
                  <span className="size-32" />
                )}
              </div>

              <motion.table
                key={chave(inicio)}
                role="grid"
                aria-label={comSeletores ? titulo : undefined}
                aria-labelledby={comSeletores ? undefined : `${id}-titulo-${posicao}`}
                aria-multiselectable={modo !== 'single' || undefined}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={transicao(duracao.rapida)}
                className="border-separate border-spacing-x-0 border-spacing-y-2 select-none"
              >
                <thead>
                  <tr>
                    {diasDaSemana.map((data) => (
                      <th key={data.getDay()} scope="col" abbr={formatos.semanaLonga.format(data)} className="size-36 text-ds-pequeno font-medium text-ds-subtle">
                        <span aria-hidden="true">{formatos.semanaCurta.format(data)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 6 }, (_, semana) => (
                    <tr key={semana}>
                      {Array.from({ length: 7 }, (_, coluna) => {
                        const numero = semana * 7 + coluna - folga + 1
                        if (numero < 1 || numero > total) return <td key={coluna} className="size-36 p-0" />
                        const data = new Date(ano, indiceDoMes, numero)
                        const marcado = selecionado(data)
                        const dentro = modo === 'range' && naFaixa(data)
                        const comeco = dentro && pontas !== null && mesmoDia(pontas[0], data)
                        const fim = dentro && pontas !== null && mesmoDia(pontas[1], data)
                        const parado = bloqueado(data)
                        return (
                          <td
                            key={coluna}
                            role="gridcell"
                            aria-selected={marcado}
                            className={cn(
                              'size-36 p-0',
                              dentro && 'bg-ds-brand-tint',
                              (comeco || (dentro && (coluna === 0 || numero === 1))) && 'rounded-l-ds-sm',
                              (fim || (dentro && (coluna === 6 || numero === total))) && 'rounded-r-ds-sm',
                            )}
                          >
                            <button
                              type="button"
                              data-dia={chave(data)}
                              tabIndex={mesmoDia(data, foco) ? 0 : -1}
                              aria-label={formatos.completo.format(data)}
                              aria-pressed={marcado}
                              aria-current={mesmoDia(data, hoje) ? 'date' : undefined}
                              aria-disabled={parado || undefined}
                              onClick={() => escolher(data)}
                              onFocus={() => setFoco(data)}
                              onPointerEnter={() => modo === 'range' && faixa?.from && !faixa.to && !parado && setPasseio(data)}
                              className={cn(
                                'ds-foco relative flex size-36 items-center justify-center rounded-ds-sm text-ds-legenda transition-colors duration-100 ease-ds',
                                parado ? 'cursor-not-allowed text-ds-placeholder' : 'cursor-pointer',
                                marcado ? 'bg-ds-brand font-semibold text-ds-on-brand' : !parado && 'text-ds-strong hover:bg-ds-hover',
                                mesmoDia(data, hoje) && 'font-semibold after:absolute after:bottom-4 after:size-4 after:rounded-ds-full after:bg-current',
                              )}
                            >
                              {numero}
                            </button>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </motion.table>
            </div>
          )
        })}
      </div>
      <span role="status" className="sr-only">
        {resumo}
      </span>
    </div>
  )
}

/** Calendário para escolher uma data, várias ou um intervalo. Fica sempre visível; para abrir de um campo, use DatePickerField. */
export function DatePicker(props: DatePickerProps) {
  const { modo, valor, mudar } = useValor(props)
  const { className, value: _valor, defaultValue: _padrao, onValueChange: _aoMudar, mode: _modo, presets, ...resto } = props
  return (
    <div className={cn('inline-flex max-w-full rounded-ds-md border border-ds-hairline bg-ds-elevated p-12', className)}>
      <Calendario {...resto} modo={modo} valor={valor} aoMudar={mudar} presets={presets as DatePickerPreset<Valor>[] | undefined} />
    </div>
  )
}

type CampoProps = DatePickerProps & {
  placeholder?: string
  size?: ControlSize
  disabled?: boolean
  required?: boolean
  id?: string
  /** Lado e alinhamento do calendário em relação ao campo. */
  placement?: Posicao
  /** Como a data aparece no campo. */
  format?: Intl.DateTimeFormatOptions
}

export type DatePickerFieldProps = CampoProps & FieldControlProps

const formatoPadrao: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }

function Campo(props: CampoProps) {
  const { modo, valor, mudar } = useValor(props)
  const {
    placeholder = 'Escolha uma data',
    size = 'base',
    disabled: desabilitadoProprio = false,
    required: _obrigatorio,
    id: idExterno,
    placement = 'bottom-start',
    format = formatoPadrao,
    className: _classes,
    value: _valor,
    defaultValue: _padrao,
    onValueChange: _aoMudar,
    mode: _modo,
    presets,
    ...calendario
  } = props
  const campo = useCampoDoControle()
  const id = idExterno ?? campo.id
  const idRotulo = campo.comRotulo ? `${campo.id}-rotulo` : undefined
  const disabled = desabilitadoProprio || campo.disabled
  useAvisoSemRotulo('DatePickerField', campo.comRotulo || Boolean(calendario['aria-label']))
  const [botao, setBotao] = useState<HTMLButtonElement | null>(null)
  const painel = useRef<HTMLDivElement>(null)
  const [aberto, setAberto] = useState(false)
  const medida = medidasDaLista[size]
  const invalido = campo.invalido

  const formato = useMemo(() => new Intl.DateTimeFormat(calendario.locale ?? 'pt-BR', format), [calendario.locale, format])
  const texto =
    valor instanceof Date
      ? formato.format(valor)
      : Array.isArray(valor)
        ? valor.length === 0
          ? ''
          : valor.length === 1
            ? formato.format(valor[0])
            : `${valor.length} datas`
        : valor?.from
          ? valor.to
            ? `${formato.format(valor.from)} até ${formato.format(valor.to)}`
            : `${formato.format(valor.from)} até…`
          : ''

  const fechar = (devolverFoco = true) => {
    setAberto(false)
    if (devolverFoco) botao?.focus({ preventScroll: true })
  }

  // Ao abrir, o foco vai para o dia que responde ao teclado.
  useEffect(() => {
    if (aberto) painel.current?.querySelector<HTMLElement>('[data-dia][tabindex="0"]')?.focus({ preventScroll: true })
  }, [aberto])

  const aoMudar = (novo: Valor) => {
    mudar(novo)
    if (modo === 'single' || (ehIntervalo(novo) && novo.from && novo.to)) fechar()
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key === 'Escape') {
      evento.preventDefault()
      evento.stopPropagation()
      fechar()
    } else if (evento.key === 'Tab') {
      // O painel mora no fim do body: ao sair dele com Tab, o foco retoma a ordem da página a partir do campo.
      const lista = focaveis(evento.currentTarget)
      const ativo = document.activeElement
      if (evento.shiftKey && ativo === lista[0]) {
        evento.preventDefault()
        fechar()
      } else if (!evento.shiftKey && ativo === lista[lista.length - 1]) fechar()
    }
  }

  return (
    <>
      <button
        ref={setBotao}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-controls={aberto ? `${id}-painel` : undefined}
        aria-labelledby={idRotulo ? `${idRotulo} ${id}-valor` : undefined}
        aria-label={idRotulo ? undefined : `${calendario['aria-label'] ?? placeholder}${texto ? `: ${texto}` : ''}`}
        aria-invalid={invalido || undefined}
        aria-describedby={campo.descritoPor}
        disabled={disabled}
        onClick={() => {
          botao?.focus()
          setAberto(!aberto)
        }}
        onKeyDown={(evento) => {
          if (evento.key !== 'ArrowDown') return
          evento.preventDefault()
          setAberto(true)
        }}
        className={cn(botaoDeCampo({ disabled, invalido, aberto }), medida.caixa, medida.altura)}
      >
        <Icon icon={Calendar} size={medida.icone} className={disabled ? undefined : 'text-ds-subtle'} />
        <span id={`${id}-valor`} className={cn('min-w-0 flex-1 truncate', !texto && (disabled ? 'text-ds-placeholder' : 'text-ds-subtle'))}>
          {texto || placeholder}
        </span>
      </button>

      <Flutuante
        ref={painel}
        open={aberto && !disabled}
        anchor={botao}
        placement={placement}
        onClickOutside={() => fechar(false)}
        id={`${id}-painel`}
        role="dialog"
        aria-labelledby={calendario['aria-label'] ? undefined : idRotulo}
        aria-label={calendario['aria-label'] ?? (idRotulo ? undefined : 'Escolher data')}
        onKeyDown={aoTeclar}
        className="overflow-y-auto p-12"
      >
        <Calendario {...calendario} modo={modo} valor={valor} aoMudar={aoMudar} presets={presets as DatePickerPreset<Valor>[] | undefined} />
      </Flutuante>
    </>
  )
}

/**
 * Campo que abre o calendário num painel flutuante. Fecha sozinho ao escolher a data
 * (ou o fim do intervalo) e devolve o foco ao campo.
 */
export function DatePickerField({ label, description, error, labelTooltip, optional, ...campo }: DatePickerFieldProps) {
  return (
    <CampoDoControle
      id={campo.id}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={campo.required}
      disabled={campo.disabled}
      className={campo.className}
    >
      <Campo {...campo} />
    </CampoDoControle>
  )
}

import { ArrowDown2, SearchNormal1 } from 'iconsax-react'
import {
  cloneElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import { cn } from '../../lib/cn'
import { ChipDeCampo } from './campoChip'
import { CampoDoControle, caixaBase, caixaDesabilitada, caixaErro, caixaNormal, useField, type ControlSize, type FieldControlProps } from './Field'
import { Flutuante, Visto, botaoDeCampo, medidasDaLista, rotuloDeGrupo, semAcento } from './flutuante'
import { Icon } from './Icon'

export type ComboboxSize = ControlSize
export type ComboboxOption = {
  value: string
  label: string
  /** Linha de apoio embaixo do rótulo, só na lista. */
  description?: string
  disabled?: boolean
}
/** Grupo de itens com um título que não é selecionável. */
export type ComboboxGroup = { label: string; items: Array<string | ComboboxOption> }
/** Um texto simples (valor e rótulo iguais), um objeto `{ value, label }` ou um grupo. */
export type ComboboxItem = string | ComboboxOption | ComboboxGroup

/** O que o trigger customizado recebe para se desenhar. */
export type ComboboxTriggerState = { open: boolean; selected: ComboboxOption[] }

type PropsDoGatilho = {
  ref?: Ref<HTMLElement>
  id?: string
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  onKeyDown?: (evento: KeyboardEvent<HTMLElement>) => void
  'aria-haspopup'?: 'dialog'
  'aria-expanded'?: boolean
  'aria-controls'?: string
}

type PropsComuns = {
  items: ComboboxItem[]
  placeholder?: string
  /** Troca o campo editável por um botão; a busca passa para dentro do dropdown. */
  searchInside?: boolean
  /** Texto de exemplo do campo de busca de dentro do dropdown. */
  searchPlaceholder?: string
  /** Desenha o próprio gatilho (um único elemento interativo). A busca fica dentro do dropdown. */
  trigger?: (estado: ComboboxTriggerState) => ReactElement<PropsDoGatilho>
  /** Decide se o item aparece para o texto digitado. O padrão procura o trecho no rótulo, sem acento nem caixa. */
  filter?: (item: ComboboxOption, query: string) => boolean
  /** Mensagem quando a busca não encontra nada. */
  emptyText?: ReactNode
  /** Altura máxima do dropdown em px. */
  listMaxHeight?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  size?: ComboboxSize
  disabled?: boolean
  required?: boolean
  /** Com `name`, cada valor escolhido entra no envio do formulário por um input escondido. */
  name?: string
  id?: string
  'aria-label'?: string
}

type PropsUnico = {
  multiple?: false
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
}

type PropsMultiplo = {
  /** Permite escolher vários itens, mostrados como chips. */
  multiple: true
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

type ControleProps = PropsComuns & (PropsUnico | PropsMultiplo)

export type ComboboxProps = ControleProps & FieldControlProps & { className?: string }

const ehGrupo = (item: ComboboxItem): item is ComboboxGroup => typeof item === 'object' && 'items' in item
const comoOpcao = (item: string | ComboboxOption): ComboboxOption => (typeof item === 'string' ? { value: item, label: item } : item)
const filtroPadrao = (item: ComboboxOption, consulta: string) => semAcento(item.label).includes(semAcento(consulta))
const paraLista = (valor: string | string[] | null | undefined) => (valor === undefined ? undefined : valor === null ? [] : Array.isArray(valor) ? valor : [valor])

type Bloco = { rotulo?: string; itens: { opcao: ComboboxOption; indice: number }[] }

function Controle(props: ControleProps) {
  const {
    items,
    placeholder = 'Selecione',
    searchInside = false,
    searchPlaceholder = 'Buscar',
    trigger,
    filter = filtroPadrao,
    emptyText = 'Nenhum resultado',
    listMaxHeight = 320,
    open: abertoExterno,
    onOpenChange,
    size = 'base',
    disabled: desabilitadoProprio = false,
    required: obrigatorioProprio,
    name,
    id: idExterno,
    'aria-label': rotuloAcessivel,
    multiple = false,
  } = props

  /* Com trigger customizado e sem rótulo, o Combobox vive fora de um Field. */
  const campo = useField()
  const idGerado = useId()
  const id = idExterno ?? campo?.id ?? idGerado
  const idRotulo = campo?.comRotulo ? `${campo.id}-rotulo` : undefined
  const disabled = desabilitadoProprio || (campo?.disabled ?? false)
  const required = obrigatorioProprio ?? campo?.required
  const idLista = `${id}-lista`
  const idCampo = `${id}-campo`
  const interna = searchInside || Boolean(trigger)
  const medida = medidasDaLista[size]
  const invalido = campo?.invalido ?? false
  const mensagem = campo?.descritoPor

  const [ancora, setAncora] = useState<HTMLElement | null>(null)
  const entrada = useRef<HTMLInputElement>(null)
  const [internos, setInternos] = useState<string[]>(() => paraLista(props.defaultValue) ?? [])
  const [abertoInterno, setAbertoInterno] = useState(false)
  const [texto, setTexto] = useState('')
  /* No modo de um valor só, o campo mostra o rótulo escolhido até a pessoa começar a digitar. */
  const [filtrando, setFiltrando] = useState(false)
  const [ativo, setAtivo] = useState<string | null>(null)

  const selecionados = paraLista(props.value) ?? internos
  const aberto = (abertoExterno ?? abertoInterno) && !disabled

  const todas = useMemo(() => items.flatMap((item) => (ehGrupo(item) ? item.items.map(comoOpcao) : [comoOpcao(item)])), [items])
  const escolhidas = selecionados.map((valor) => todas.find((opcao) => opcao.value === valor)).filter((opcao): opcao is ComboboxOption => Boolean(opcao))
  const consulta = (interna || multiple || filtrando ? texto : '').trim()

  const { blocos, plano } = useMemo(() => {
    const blocos: Bloco[] = []
    const plano: ComboboxOption[] = []
    const passa = (opcao: ComboboxOption) => consulta === '' || filter(opcao, consulta)
    for (const item of items) {
      if (ehGrupo(item)) {
        const itens = item.items.map(comoOpcao).filter(passa).map((opcao) => ({ opcao, indice: plano.push(opcao) - 1 }))
        if (itens.length > 0) blocos.push({ rotulo: item.label, itens })
      } else {
        const opcao = comoOpcao(item)
        if (!passa(opcao)) continue
        const ultimo = blocos[blocos.length - 1]
        const solto = ultimo && ultimo.rotulo === undefined ? ultimo : blocos[blocos.push({ itens: [] }) - 1]
        solto.itens.push({ opcao, indice: plano.push(opcao) - 1 })
      }
    }
    return { blocos, plano }
  }, [items, consulta, filter])

  /** Próxima opção habilitada a partir de `inicio`, andando em `passo`. */
  const habilitada = (inicio: number, passo: 1 | -1) => {
    for (let i = inicio; i >= 0 && i < plano.length; i += passo) if (!plano[i].disabled) return i
    return -1
  }
  const achado = plano.findIndex((opcao) => opcao.value === ativo && !opcao.disabled)
  const indiceAtivo = achado >= 0 ? achado : habilitada(0, 1)

  const emitir = (novos: string[]) => {
    setInternos(novos)
    if (props.multiple) props.onValueChange?.(novos)
    else props.onValueChange?.(novos[0] ?? null)
  }

  const definirAberto = (novo: boolean) => {
    setAbertoInterno(novo)
    onOpenChange?.(novo)
  }

  const abrir = () => {
    if (disabled || aberto) return
    setAtivo(selecionados[0] ?? null)
    definirAberto(true)
  }

  const fechar = (devolverFoco = false) => {
    // Apagar o texto de um valor único e sair do campo limpa a escolha.
    if (!multiple && !interna && filtrando && texto.trim() === '' && selecionados.length > 0) emitir([])
    setTexto('')
    setFiltrando(false)
    if (aberto) definirAberto(false)
    if (devolverFoco && interna) ancora?.focus({ preventScroll: true })
  }

  const escolher = (opcao: ComboboxOption | undefined) => {
    if (!opcao || opcao.disabled) return
    if (multiple) {
      emitir(selecionados.includes(opcao.value) ? selecionados.filter((valor) => valor !== opcao.value) : [...selecionados, opcao.value])
      setTexto('')
      setAtivo(opcao.value)
      return
    }
    emitir([opcao.value])
    setTexto('')
    setFiltrando(false)
    definirAberto(false)
    if (interna) ancora?.focus({ preventScroll: true })
  }

  useEffect(() => {
    if (aberto && interna) entrada.current?.focus({ preventScroll: true })
  }, [aberto, interna])

  useEffect(() => {
    if (aberto && indiceAtivo >= 0) document.getElementById(`${id}-opcao-${indiceAtivo}`)?.scrollIntoView({ block: 'nearest' })
  }, [aberto, indiceAtivo, id])

  const aoDigitar = (valor: string) => {
    setTexto(valor)
    setFiltrando(true)
    setAtivo(null)
    if (!aberto) definirAberto(true)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    const { key } = evento
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      evento.preventDefault()
      if (!aberto) return abrir()
      const proxima = habilitada(indiceAtivo + (key === 'ArrowDown' ? 1 : -1), key === 'ArrowDown' ? 1 : -1)
      if (proxima >= 0) setAtivo(plano[proxima].value)
    } else if (key === 'Enter') {
      if (!aberto || indiceAtivo < 0) return
      evento.preventDefault()
      escolher(plano[indiceAtivo])
    } else if (key === 'Escape') {
      if (!aberto) return
      evento.preventDefault()
      evento.stopPropagation()
      fechar(true)
    } else if (key === 'Tab') {
      // Na busca interna, o foco volta ao botão antes de o Tab seguir o caminho da página.
      if (aberto) fechar(true)
    } else if (key === 'Backspace' && multiple && texto === '' && selecionados.length > 0) {
      emitir(selecionados.slice(0, -1))
    }
  }

  const propsDaBusca = {
    role: 'combobox' as const,
    'aria-autocomplete': 'list' as const,
    'aria-expanded': aberto,
    'aria-controls': idLista,
    'aria-activedescendant': aberto && indiceAtivo >= 0 ? `${id}-opcao-${indiceAtivo}` : undefined,
    autoComplete: 'off',
    spellCheck: false,
    onKeyDown: aoTeclar,
  }

  const desenharOpcao = ({ opcao, indice }: Bloco['itens'][number]) => {
    const marcada = selecionados.includes(opcao.value)
    return (
      <div
        key={opcao.value}
        id={`${id}-opcao-${indice}`}
        role="option"
        aria-selected={marcada}
        aria-disabled={opcao.disabled || undefined}
        onPointerMove={() => !opcao.disabled && indiceAtivo !== indice && setAtivo(opcao.value)}
        onClick={() => escolher(opcao)}
        className={cn(
          'flex shrink-0 items-center rounded-ds-sm transition-colors duration-100 ease-ds',
          medida.opcao,
          opcao.disabled ? 'cursor-not-allowed text-ds-placeholder' : 'cursor-pointer',
          !opcao.disabled && indice === indiceAtivo && 'bg-ds-hover',
          marcada && 'font-medium',
        )}
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate">{opcao.label}</span>
          {opcao.description && (
            <span className={cn('text-ds-legenda font-normal', opcao.disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>{opcao.description}</span>
          )}
        </span>
        {marcada && <Visto />}
      </div>
    )
  }

  const seta = (
    <Icon
      icon={ArrowDown2}
      size={medida.icone === 20 ? 16 : medida.icone}
      className={cn('transition-transform duration-200 ease-ds motion-reduce:transition-none', aberto && 'rotate-180', !disabled && 'text-ds-subtle')}
    />
  )

  const classesDaCaixa = cn(caixaBase, 'items-center', medida.caixa, disabled ? caixaDesabilitada : invalido ? caixaErro : caixaNormal)

  let controle: ReactNode
  if (trigger) {
    const gatilho = trigger({ open: aberto, selected: escolhidas })
    controle = cloneElement(gatilho, {
      ref: setAncora,
      id,
      'aria-haspopup': 'dialog',
      'aria-expanded': aberto,
      'aria-controls': aberto ? `${id}-painel` : undefined,
      onClick: (evento: MouseEvent<HTMLElement>) => {
        gatilho.props.onClick?.(evento)
        if (aberto) fechar()
        else abrir()
      },
      onKeyDown: (evento: KeyboardEvent<HTMLElement>) => {
        gatilho.props.onKeyDown?.(evento)
        if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return
        evento.preventDefault()
        abrir()
      },
    })
  } else if (interna) {
    controle = (
      <button
        ref={setAncora}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-controls={aberto ? `${id}-painel` : undefined}
        aria-label={idRotulo ? undefined : rotuloAcessivel}
        aria-labelledby={idRotulo ? `${idRotulo} ${id}-valor` : undefined}
        aria-invalid={invalido || undefined}
        aria-describedby={mensagem}
        disabled={disabled}
        onClick={() => {
          ancora?.focus()
          if (aberto) fechar()
          else abrir()
        }}
        onKeyDown={(evento) => {
          if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return
          evento.preventDefault()
          abrir()
        }}
        className={cn(botaoDeCampo({ disabled, invalido, aberto }), medida.caixa, multiple && escolhidas.length > 0 ? medida.folga : medida.altura)}
      >
        <span id={`${id}-valor`} className={cn('flex min-w-0 flex-1 flex-wrap items-center gap-4', escolhidas.length === 0 && (disabled ? 'text-ds-placeholder' : 'text-ds-subtle'))}>
          {escolhidas.length === 0 ? (
            <span className="truncate">{placeholder}</span>
          ) : multiple ? (
            escolhidas.map((opcao) => (
              <ChipDeCampo key={opcao.value} large={size === 'lg'} disabled={disabled}>
                {opcao.label}
              </ChipDeCampo>
            ))
          ) : (
            <span className="truncate">{escolhidas[0].label}</span>
          )}
        </span>
        {seta}
      </button>
    )
  } else {
    controle = (
      <div
        ref={setAncora}
        // Clicar na folga da caixa leva o foco ao campo e abre a lista.
        onMouseDown={(evento) => {
          if (disabled || (evento.target as HTMLElement).closest('button')) return
          if (evento.target !== entrada.current) evento.preventDefault()
          entrada.current?.focus()
          abrir()
        }}
        className={cn(classesDaCaixa, multiple ? cn('flex-wrap', medida.folga) : medida.altura)}
      >
        {multiple &&
          escolhidas.map((opcao) => (
            <ChipDeCampo
              key={opcao.value}
              large={size === 'lg'}
              disabled={disabled}
              tabIndex={-1}
              removeLabel={`Remover ${opcao.label}`}
              onRemove={() => {
                emitir(selecionados.filter((valor) => valor !== opcao.value))
                entrada.current?.focus()
              }}
            >
              {opcao.label}
            </ChipDeCampo>
          ))}
        <input
          ref={entrada}
          id={id}
          data-campo=""
          type="text"
          {...propsDaBusca}
          value={multiple || filtrando ? texto : (escolhidas[0]?.label ?? '')}
          placeholder={escolhidas.length > 0 && multiple ? undefined : placeholder}
          disabled={disabled}
          aria-label={idRotulo ? undefined : rotuloAcessivel}
          aria-invalid={invalido || undefined}
          aria-required={required || undefined}
          aria-describedby={mensagem}
          onChange={(evento) => aoDigitar(evento.target.value)}
          onBlur={() => fechar()}
          className={cn(
            'min-w-64 flex-1 bg-transparent outline-none placeholder:text-ds-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-placeholder',
            multiple ? 'h-24' : 'h-full',
          )}
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={aberto ? 'Fechar a lista' : 'Abrir a lista'}
          disabled={disabled}
          onMouseDown={(evento) => evento.preventDefault()}
          onClick={() => {
            entrada.current?.focus()
            if (aberto) fechar()
            else abrir()
          }}
          className="flex shrink-0 cursor-pointer items-center justify-center disabled:cursor-not-allowed"
        >
          {seta}
        </button>
      </div>
    )
  }

  const nomeDaLista = idRotulo ? undefined : (rotuloAcessivel ?? placeholder)
  const semResultado = plano.length === 0

  return (
    <>
      {controle}

      {name && selecionados.map((valor) => <input key={valor} type="hidden" name={name} value={valor} />)}

      <span role="status" className="sr-only">
        {aberto && consulta !== '' ? (semResultado ? 'Nenhum resultado' : `${plano.length} ${plano.length === 1 ? 'resultado' : 'resultados'}`) : ''}
      </span>

      <Flutuante
        open={aberto}
        anchor={ancora}
        matchWidth={!trigger}
        maxHeight={listMaxHeight}
        onClickOutside={() => fechar()}
        id={`${id}-painel`}
        role={interna ? 'dialog' : undefined}
        aria-labelledby={interna ? idRotulo : undefined}
        aria-label={interna && !idRotulo ? (rotuloAcessivel ?? placeholder) : undefined}
        // Segurar o mousedown mantém o foco no campo de texto enquanto a pessoa clica na lista.
        onMouseDown={(evento) => {
          if (evento.target !== entrada.current) evento.preventDefault()
        }}
        className={cn('flex flex-col overflow-hidden', trigger && 'w-[288px] max-w-full')}
      >
        {interna && (
          <div className="flex shrink-0 items-center gap-8 border-b border-ds-hairline px-12">
            <Icon icon={SearchNormal1} size={16} className="text-ds-subtle" />
            <input
              ref={entrada}
              id={idCampo}
              type="text"
              {...propsDaBusca}
              value={texto}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              onChange={(evento) => aoDigitar(evento.target.value)}
              className="h-40 min-w-0 flex-1 bg-transparent text-ds-legenda outline-none placeholder:text-ds-subtle"
            />
          </div>
        )}
        {semResultado ? (
          <div id={idLista} className="px-12 py-16 text-center text-ds-legenda text-ds-subtle">
            {emptyText}
          </div>
        ) : (
          <div
            id={idLista}
            role="listbox"
            data-rolagem=""
            aria-multiselectable={multiple || undefined}
            aria-label={nomeDaLista}
            aria-labelledby={idRotulo}
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-4"
          >
            {blocos.map((bloco, posicao) =>
              bloco.rotulo === undefined ? (
                bloco.itens.map(desenharOpcao)
              ) : (
                <div key={bloco.rotulo} role="group" aria-labelledby={`${id}-grupo-${posicao}`} className="flex shrink-0 flex-col gap-2">
                  <div id={`${id}-grupo-${posicao}`} role="presentation" className={rotuloDeGrupo}>
                    {bloco.rotulo}
                  </div>
                  {bloco.itens.map(desenharOpcao)}
                </div>
              ),
            )}
          </div>
        )}
      </Flutuante>
    </>
  )
}

/**
 * Lista de opções com busca. Por padrão o próprio campo filtra enquanto a pessoa digita; com `searchInside`
 * ou `trigger`, um botão abre o dropdown e a busca fica lá dentro. O foco nunca sai do campo de texto:
 * a opção ativa é anunciada por `aria-activedescendant`.
 */
export function Combobox({ label, description, error, labelTooltip, optional, className, ...controle }: ComboboxProps) {
  // Com trigger customizado e sem rótulo não há moldura de campo: o gatilho fica do tamanho que quem usa desenhou.
  if (controle.trigger && !label) return <Controle {...controle} />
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

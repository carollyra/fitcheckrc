import { ArrowDown2 } from 'iconsax-react'
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { CampoDoControle, useAvisoSemRotulo, useCampoDoControle, type ControlSize, type FieldControlProps } from './Field'
import { Flutuante, Visto, botaoDeCampo, ligarRefs, medidasDaLista, rotuloDeGrupo, semAcento } from './flutuante'
import { Icon, type Glifo } from './Icon'

export type SelectSize = ControlSize
export type SelectOption = {
  value: string
  label: string
  /** Linha de apoio embaixo do rótulo, só na lista. */
  description?: string
  icon?: Glifo
  disabled?: boolean
}
/** Grupo de opções com um título que não é selecionável. */
export type SelectGroup = { label: string; options: SelectOption[] }

const ehGrupo = (entrada: SelectOption | SelectGroup): entrada is SelectGroup => 'options' in entrada

type Bloco = { rotulo?: string; itens: { opcao: SelectOption; indice: number }[] }

type ControleProps = {
  /** Opções soltas, grupos (`{ label, options }`) ou os dois misturados. */
  options: Array<SelectOption | SelectGroup>
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  size?: SelectSize
  disabled?: boolean
  required?: boolean
  /** Com `name`, o valor entra no envio do formulário por um input escondido. */
  name?: string
  id?: string
  /** Altura máxima da lista em px. */
  listMaxHeight?: number
  /** Classes do botão que abre a lista. `className` vai para o contêiner do campo. */
  boxClassName?: string
  'aria-label'?: string
  ref?: Ref<HTMLButtonElement>
}

export type SelectProps = ControleProps & FieldControlProps & { className?: string }

function Controle({
  options,
  value,
  defaultValue,
  onValueChange,
  open: abertoExterno,
  onOpenChange,
  placeholder = 'Selecione',
  size = 'base',
  disabled: desabilitadoProprio = false,
  required: obrigatorioProprio,
  name,
  id: idExterno,
  listMaxHeight = 288,
  boxClassName,
  'aria-label': rotuloAcessivel,
  ref,
}: ControleProps) {
  const campo = useCampoDoControle()
  const id = idExterno ?? campo.id
  const disabled = desabilitadoProprio || campo.disabled
  const required = obrigatorioProprio ?? campo.required
  useAvisoSemRotulo('Select', campo.comRotulo || Boolean(rotuloAcessivel))
  const idLista = `${id}-lista`
  const [botao, setBotao] = useState<HTMLButtonElement | null>(null)
  const busca = useRef({ texto: '', relogio: 0 })
  const ligar = useMemo(() => ligarRefs(setBotao, ref), [ref])

  const [interno, setInterno] = useState(defaultValue)
  const [abertoInterno, setAbertoInterno] = useState(false)
  const [ativo, setAtivo] = useState(-1)

  /* Os grupos viram blocos, e cada opção ganha a sua posição na ordem do teclado. */
  const { blocos, plano } = useMemo(() => {
    const blocos: Bloco[] = []
    const plano: SelectOption[] = []
    for (const entrada of options) {
      if (ehGrupo(entrada)) {
        blocos.push({ rotulo: entrada.label, itens: entrada.options.map((opcao) => ({ opcao, indice: plano.push(opcao) - 1 })) })
      } else {
        const ultimo = blocos[blocos.length - 1]
        const solto = ultimo && ultimo.rotulo === undefined ? ultimo : blocos[blocos.push({ itens: [] }) - 1]
        solto.itens.push({ opcao: entrada, indice: plano.push(entrada) - 1 })
      }
    }
    return { blocos, plano }
  }, [options])

  const atual = value ?? interno
  const aberto = (abertoExterno ?? abertoInterno) && !disabled
  const selecionado = plano.findIndex((opcao) => opcao.value === atual)
  const medida = medidasDaLista[size]
  const invalido = campo.invalido

  const definirAberto = (novo: boolean) => {
    setAbertoInterno(novo)
    onOpenChange?.(novo)
  }

  /** Próxima opção habilitada a partir de `inicio`, andando em `passo`. */
  const habilitada = (inicio: number, passo: 1 | -1) => {
    for (let i = inicio; i >= 0 && i < plano.length; i += passo) if (!plano[i].disabled) return i
    return -1
  }

  const abrir = (preferido?: number) => {
    setAtivo(preferido ?? (selecionado >= 0 ? selecionado : habilitada(0, 1)))
    definirAberto(true)
  }

  const escolher = (indice: number) => {
    const opcao = plano[indice]
    if (!opcao || opcao.disabled) return
    setInterno(opcao.value)
    onValueChange?.(opcao.value)
    definirAberto(false)
  }

  useEffect(() => {
    if (aberto && ativo >= 0) document.getElementById(`${id}-opcao-${ativo}`)?.scrollIntoView({ block: 'nearest' })
  }, [aberto, ativo, id])

  useEffect(() => {
    const estado = busca.current
    return () => window.clearTimeout(estado.relogio)
  }, [])

  /** Digitar procura pelo começo do rótulo; repetir a mesma letra passeia pelas opções que começam com ela. */
  const buscar = (letra: string) => {
    const estado = busca.current
    window.clearTimeout(estado.relogio)
    estado.texto += semAcento(letra)
    estado.relogio = window.setTimeout(() => (estado.texto = ''), 600)
    const repetida = [...estado.texto].every((caractere) => caractere === estado.texto[0])
    const termo = repetida ? estado.texto[0] : estado.texto
    const partida = repetida ? ativo + 1 : Math.max(ativo, 0)
    const ordem = plano.map((_, i) => (partida + i) % plano.length)
    const achada = ordem.find((i) => !plano[i].disabled && semAcento(plano[i].label).startsWith(termo))
    if (achada === undefined) return
    if (aberto) setAtivo(achada)
    else abrir(achada)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return
    const { key } = evento
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      evento.preventDefault()
      if (!aberto) return abrir()
      const proxima = habilitada(ativo + (key === 'ArrowDown' ? 1 : -1), key === 'ArrowDown' ? 1 : -1)
      if (proxima >= 0) setAtivo(proxima)
    } else if (key === 'Home' || key === 'End') {
      evento.preventDefault()
      const ponta = key === 'Home' ? habilitada(0, 1) : habilitada(plano.length - 1, -1)
      if (aberto) setAtivo(ponta)
      else abrir(ponta)
    } else if (key === 'Enter' || key === ' ') {
      evento.preventDefault()
      if (key === ' ' && busca.current.texto) return buscar(' ')
      if (aberto) escolher(ativo)
      else abrir()
    } else if (key === 'Escape') {
      if (!aberto) return
      evento.preventDefault()
      evento.stopPropagation()
      definirAberto(false)
    } else if (key === 'Tab') {
      if (aberto) definirAberto(false)
    } else if (key.length === 1 && !evento.metaKey && !evento.ctrlKey && !evento.altKey) {
      evento.preventDefault()
      buscar(key)
    }
  }

  const escolhida = plano[selecionado]

  const desenharOpcao = ({ opcao, indice }: Bloco['itens'][number]) => {
    const marcada = indice === selecionado
    return (
      <div
        key={opcao.value}
        id={`${id}-opcao-${indice}`}
        role="option"
        aria-selected={marcada}
        aria-disabled={opcao.disabled || undefined}
        onPointerMove={() => !opcao.disabled && ativo !== indice && setAtivo(indice)}
        onClick={() => escolher(indice)}
        className={cn(
          'flex shrink-0 items-center rounded-ds-sm transition-colors duration-100 ease-ds',
          medida.opcao,
          opcao.disabled ? 'cursor-not-allowed text-ds-placeholder' : 'cursor-pointer',
          !opcao.disabled && indice === ativo && 'bg-ds-hover',
          marcada && 'font-medium',
        )}
      >
        {opcao.icon && <Icon icon={opcao.icon} size={medida.icone} className={opcao.disabled ? undefined : 'text-ds-subtle'} />}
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

  return (
    <>
      <button
        ref={ligar}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={aberto}
        aria-controls={idLista}
        aria-activedescendant={aberto && ativo >= 0 ? `${id}-opcao-${ativo}` : undefined}
        aria-label={rotuloAcessivel}
        aria-invalid={invalido || undefined}
        aria-required={required || undefined}
        aria-describedby={campo.descritoPor}
        disabled={disabled}
        onClick={() => {
          // O Safari não foca botões no clique, e sem foco o teclado não chega aqui.
          botao?.focus()
          if (aberto) definirAberto(false)
          else abrir()
        }}
        onKeyDown={aoTeclar}
        className={cn(botaoDeCampo({ disabled, invalido, aberto }), medida.caixa, medida.altura, boxClassName)}
      >
        {escolhida?.icon && <Icon icon={escolhida.icon} size={medida.icone} className={disabled ? undefined : 'text-ds-subtle'} />}
        <span className={cn('min-w-0 flex-1 truncate', !escolhida && (disabled ? 'text-ds-placeholder' : 'text-ds-subtle'))}>
          {escolhida?.label ?? placeholder}
        </span>
        <Icon
          icon={ArrowDown2}
          size={medida.icone === 20 ? 16 : medida.icone}
          className={cn('transition-transform duration-200 ease-ds motion-reduce:transition-none', aberto && 'rotate-180', !disabled && 'text-ds-subtle')}
        />
      </button>

      {name && <input type="hidden" name={name} value={atual ?? ''} />}

      <Flutuante
        open={aberto}
        anchor={botao}
        matchWidth
        maxHeight={listMaxHeight}
        onClickOutside={() => definirAberto(false)}
        id={idLista}
        role="listbox"
        aria-labelledby={campo.comRotulo ? `${campo.id}-rotulo` : undefined}
        aria-label={campo.comRotulo ? undefined : (rotuloAcessivel ?? placeholder)}
        // Segurar o mousedown mantém o foco no botão enquanto a pessoa clica na lista.
        onMouseDown={(evento) => evento.preventDefault()}
        className="flex flex-col gap-2 overflow-y-auto overscroll-contain p-4"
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
      </Flutuante>
    </>
  )
}

/**
 * Select com lista própria. O foco fica sempre no botão e a opção ativa é anunciada por
 * `aria-activedescendant`, então setas, Home, End, digitação e Esc funcionam sem tirar o foco do lugar.
 * Com `label`, já vem com o Field; sem ele, vai dentro de um Field ou recebe `aria-label`.
 */
export function Select({ label, description, error, labelTooltip, optional, className, ...controle }: SelectProps) {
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

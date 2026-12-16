import { ArrowDown2 } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type Ref } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { duracao, molaSuave, transicao } from '../tokens/motion'
import { Field, type FieldSize } from './Field'
import { Icon, type Glifo } from './Icon'

export type SelectSize = FieldSize
export type SelectOption = {
  value: string
  label: string
  /** Linha de apoio embaixo do rótulo, só na lista. */
  description?: string
  icon?: Glifo
  disabled?: boolean
}

const tamanhos: Record<SelectSize, { botao: string; opcao: string; icone: 14 | 16 | 20 }> = {
  sm: { botao: 'h-32 gap-6 rounded-ds-sm px-10 text-ds-footnote', opcao: 'min-h-32 gap-8 px-8 py-6 text-ds-footnote', icone: 14 },
  md: { botao: 'h-40 gap-8 rounded-ds-sm px-12 text-ds-subheadline', opcao: 'min-h-36 gap-8 px-10 py-8 text-ds-subheadline', icone: 16 },
  lg: { botao: 'h-48 gap-10 rounded-ds-md px-16 text-ds-callout', opcao: 'min-h-44 gap-10 px-12 py-10 text-ds-callout', icone: 20 },
}

const FOLGA = 6
const ALTURA_MAXIMA = 288

const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

export type SelectProps = {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  placeholder?: string
  size?: SelectSize
  label?: ReactNode
  hint?: ReactNode
  /** Mensagem de erro. Com `true`, só marca o campo como inválido. */
  error?: ReactNode
  disabled?: boolean
  required?: boolean
  /** Com `name`, o valor entra no envio do formulário por um input escondido. */
  name?: string
  id?: string
  className?: string
  /** Classes do botão que abre a lista. */
  boxClassName?: string
  'aria-label'?: string
  ref?: Ref<HTMLButtonElement>
}

/**
 * Select com lista própria. O foco fica sempre no botão e a opção ativa é anunciada por
 * `aria-activedescendant`, então setas, Home, End, digitação e Esc funcionam sem tirar o foco do lugar.
 */
export function Select({
  options,
  value,
  defaultValue,
  onValueChange,
  open: abertoExterno,
  onOpenChange,
  placeholder = 'Selecione',
  size = 'md',
  label,
  hint,
  error,
  disabled = false,
  required,
  name,
  id: idExterno,
  className,
  boxClassName,
  'aria-label': rotuloAcessivel,
  ref,
}: SelectProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const idLista = `${id}-lista`
  const botao = useRef<HTMLButtonElement | null>(null)
  const lista = useRef<HTMLDivElement>(null)
  const busca = useRef({ texto: '', relogio: 0 })

  const [interno, setInterno] = useState(defaultValue)
  const [abertoInterno, setAbertoInterno] = useState(false)
  const [ativo, setAtivo] = useState(-1)
  const [lugar, setLugar] = useState<CSSProperties | null>(null)

  const atual = value ?? interno
  const aberto = (abertoExterno ?? abertoInterno) && !disabled
  const selecionado = options.findIndex((opcao) => opcao.value === atual)
  const medida = tamanhos[size]
  const invalido = Boolean(error)
  const mensagem = error && error !== true ? `${id}-erro` : hint ? `${id}-dica` : undefined

  const definirAberto = (novo: boolean) => {
    setAbertoInterno(novo)
    onOpenChange?.(novo)
  }

  /** Próxima opção habilitada a partir de `inicio`, andando em `passo`. */
  const habilitada = (inicio: number, passo: 1 | -1) => {
    for (let i = inicio; i >= 0 && i < options.length; i += passo) if (!options[i].disabled) return i
    return -1
  }

  const abrir = (preferido?: number) => {
    setAtivo(preferido ?? (selecionado >= 0 ? selecionado : habilitada(0, 1)))
    definirAberto(true)
  }

  const escolher = (indice: number) => {
    const opcao = options[indice]
    if (!opcao || opcao.disabled) return
    setInterno(opcao.value)
    onValueChange?.(opcao.value)
    definirAberto(false)
  }

  // A lista vive num portal: acompanha o botão e sobe quando não cabe embaixo.
  useLayoutEffect(() => {
    if (!aberto) return
    const posicionar = () => {
      const caixa = botao.current?.getBoundingClientRect()
      if (!caixa) return
      const embaixo = window.innerHeight - caixa.bottom - FOLGA * 2
      const emCima = caixa.top - FOLGA * 2
      const altura = Math.min(lista.current?.scrollHeight ?? ALTURA_MAXIMA, ALTURA_MAXIMA)
      const sobe = embaixo < altura && emCima > embaixo
      setLugar({
        left: caixa.left,
        width: caixa.width,
        maxHeight: Math.max(120, Math.min(ALTURA_MAXIMA, sobe ? emCima : embaixo)),
        ...(sobe ? { bottom: window.innerHeight - caixa.top + FOLGA, transformOrigin: 'bottom' } : { top: caixa.bottom + FOLGA, transformOrigin: 'top' }),
      })
    }
    posicionar()
    window.addEventListener('resize', posicionar)
    window.addEventListener('scroll', posicionar, true)
    return () => {
      window.removeEventListener('resize', posicionar)
      window.removeEventListener('scroll', posicionar, true)
    }
  }, [aberto, options.length])

  useEffect(() => {
    if (!aberto) return
    const fora = (evento: PointerEvent) => {
      const alvo = evento.target as Node
      if (botao.current?.contains(alvo) || lista.current?.contains(alvo)) return
      setAbertoInterno(false)
      onOpenChange?.(false)
    }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto, onOpenChange])

  useEffect(() => {
    if (aberto && ativo >= 0) document.getElementById(`${id}-opcao-${ativo}`)?.scrollIntoView({ block: 'nearest' })
  }, [aberto, ativo, id, lugar])

  useEffect(() => () => window.clearTimeout(busca.current.relogio), [])

  /** Digitar procura pelo começo do rótulo; repetir a mesma letra passeia pelas opções que começam com ela. */
  const buscar = (letra: string) => {
    const estado = busca.current
    window.clearTimeout(estado.relogio)
    estado.texto += semAcento(letra)
    estado.relogio = window.setTimeout(() => (estado.texto = ''), 600)
    const repetida = [...estado.texto].every((caractere) => caractere === estado.texto[0])
    const termo = repetida ? estado.texto[0] : estado.texto
    const partida = repetida ? ativo + 1 : Math.max(ativo, 0)
    const ordem = options.map((_, i) => (partida + i) % options.length)
    const achada = ordem.find((i) => !options[i].disabled && semAcento(options[i].label).startsWith(termo))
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
      const ponta = key === 'Home' ? habilitada(0, 1) : habilitada(options.length - 1, -1)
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

  const ligar = (no: HTMLButtonElement | null) => {
    botao.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  const escolhida = options[selecionado]

  return (
    <Field id={id} label={label} hint={hint} error={error} required={required} disabled={disabled} size={size} className={className}>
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
        aria-describedby={mensagem}
        disabled={disabled}
        onClick={() => {
          // O Safari não foca botões no clique, e sem foco o teclado não chega aqui.
          botao.current?.focus()
          if (aberto) definirAberto(false)
          else abrir()
        }}
        onKeyDown={aoTeclar}
        className={cn(
          'flex w-full cursor-pointer items-center border text-left outline-4 outline-transparent transition-colors duration-200 ease-ds',
          medida.botao,
          disabled
            ? 'cursor-not-allowed border-ds-border bg-ds-bg-muted text-ds-fg-disabled'
            : invalido
              ? 'border-ds-danger-solid bg-ds-surface focus-visible:outline-ds-danger-solid/20'
              : 'border-ds-border-strong bg-ds-surface hover:border-ds-fg-subtle focus-visible:border-ds-focus focus-visible:outline-ds-focus/20',
          aberto && (invalido ? 'outline-ds-danger-solid/20' : 'border-ds-focus! outline-ds-focus/20'),
          boxClassName,
        )}
      >
        {escolhida?.icon && <Icon icon={escolhida.icon} size={medida.icone} className={disabled ? undefined : 'text-ds-fg-muted'} />}
        <span className={cn('min-w-0 flex-1 truncate', !escolhida && (disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-subtle'))}>
          {escolhida?.label ?? placeholder}
        </span>
        <Icon
          icon={ArrowDown2}
          size={medida.icone === 20 ? 16 : medida.icone}
          className={cn('transition-transform duration-200 ease-ds motion-reduce:transition-none', aberto && 'rotate-180', !disabled && 'text-ds-fg-muted')}
        />
      </button>

      {name && <input type="hidden" name={name} value={atual ?? ''} />}

      {createPortal(
        <AnimatePresence>
          {aberto && (
            <motion.div
              ref={lista}
              id={idLista}
              role="listbox"
              aria-labelledby={label ? `${id}-rotulo` : undefined}
              aria-label={label ? undefined : (rotuloAcessivel ?? placeholder)}
              initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: transicao(duracao.instante) }}
              transition={reduzir ? { duration: 0 } : molaSuave}
              // Segurar o mousedown mantém o foco no botão enquanto a pessoa clica na lista.
              onMouseDown={(evento) => evento.preventDefault()}
              style={{ ...lugar, visibility: lugar ? undefined : 'hidden' }}
              // Mesma camada do modal: aberto de dentro de um, o portal entra depois no DOM e fica por cima.
              className="fixed z-(--ds-z-modal) flex flex-col gap-2 overflow-y-auto overscroll-contain rounded-ds-md border border-ds-border bg-ds-surface-raised p-4 font-ds-sans text-ds-fg shadow-ds-3"
            >
              {options.map((opcao, indice) => {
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
                      opcao.disabled ? 'cursor-not-allowed text-ds-fg-disabled' : 'cursor-pointer',
                      !opcao.disabled && indice === ativo && 'bg-ds-hover',
                      marcada && 'font-medium',
                    )}
                  >
                    {opcao.icon && <Icon icon={opcao.icon} size={medida.icone} className={opcao.disabled ? undefined : 'text-ds-fg-muted'} />}
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate">{opcao.label}</span>
                      {opcao.description && (
                        <span className={cn('text-ds-footnote font-normal', opcao.disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
                          {opcao.description}
                        </span>
                      )}
                    </span>
                    {marcada && (
                      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 text-ds-brand-fg">
                        <motion.path
                          d="M3.5 8.5l3 3 6-7"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduzir ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={transicao(duracao.media)}
                        />
                      </svg>
                    )}
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </Field>
  )
}

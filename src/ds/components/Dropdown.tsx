import {
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import { cn } from '../../lib/cn'
import { Flutuante, Visto, rotuloDeGrupo, semAcento } from './flutuante'
import { Icon, type Glifo } from './Icon'
import type { Posicao } from './sobreposicao'

export type DropdownPlacement = Posicao

type Entrada = 'primeiro' | 'ultimo'

type ContextoDoMenu = {
  id: string
  aberto: boolean
  placement: DropdownPlacement
  gatilho: HTMLElement | null
  setGatilho: (no: HTMLElement | null) => void
  /** Abre com o foco no primeiro ou no último item. */
  abrir: (entrada?: Entrada) => void
  /** Fecha; com `devolverFoco`, o foco volta ao gatilho. */
  fechar: (devolverFoco?: boolean) => void
  entrada: { current: Entrada }
}

const Contexto = createContext<ContextoDoMenu | null>(null)
const ContextoDoGrupo = createContext<string | null>(null)

function useMenu(parte: string) {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error(`Dropdown.${parte} precisa estar dentro de Dropdown.Root.`)
  return contexto
}

const SELETOR_DE_ITEM = '[role^="menuitem"]:not([aria-disabled="true"])'

export type DropdownRootProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Lado e alinhamento do menu em relação ao gatilho. Vira para o lado oposto se faltar espaço. */
  placement?: DropdownPlacement
  children: ReactNode
}

/** Guarda o estado do menu e o liga ao gatilho. Não desenha nada. */
function Root({ open, defaultOpen = false, onOpenChange, placement = 'bottom-start', children }: DropdownRootProps) {
  const id = useId()
  const [interno, setInterno] = useState(defaultOpen)
  const [gatilho, setGatilho] = useState<HTMLElement | null>(null)
  const entrada = useRef<Entrada>('primeiro')
  const aberto = open ?? interno

  const contexto = useMemo<ContextoDoMenu>(() => {
    const definir = (novo: boolean) => {
      if (open === undefined) setInterno(novo)
      onOpenChange?.(novo)
    }
    return {
      id,
      aberto,
      placement,
      gatilho,
      setGatilho,
      entrada,
      abrir: (onde = 'primeiro') => {
        entrada.current = onde
        definir(true)
      },
      fechar: (devolverFoco = false) => {
        definir(false)
        if (devolverFoco) gatilho?.focus({ preventScroll: true })
      },
    }
  }, [id, aberto, placement, gatilho, open, onOpenChange])

  return <Contexto value={contexto}>{children}</Contexto>
}

type PropsDoGatilho = {
  ref?: Ref<HTMLElement>
  id?: string
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  onKeyDown?: (evento: KeyboardEvent<HTMLElement>) => void
  'aria-haspopup'?: 'menu'
  'aria-expanded'?: boolean
  'aria-controls'?: string
}

export type DropdownTriggerProps = {
  /** O gatilho: um único elemento interativo, de preferência um `Button`. */
  children: ReactElement<PropsDoGatilho>
}

/** Liga o elemento filho ao menu: clique, setas e os atributos ARIA entram sozinhos. */
function Trigger({ children }: DropdownTriggerProps) {
  const menu = useMenu('Trigger')
  return cloneElement(children, {
    ref: menu.setGatilho,
    id: children.props.id ?? `${menu.id}-gatilho`,
    'aria-haspopup': 'menu',
    'aria-expanded': menu.aberto,
    'aria-controls': menu.aberto ? `${menu.id}-menu` : undefined,
    onClick: (evento: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(evento)
      if (menu.aberto) menu.fechar()
      else menu.abrir()
    },
    onKeyDown: (evento: KeyboardEvent<HTMLElement>) => {
      children.props.onKeyDown?.(evento)
      if (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp') return
      evento.preventDefault()
      menu.abrir(evento.key === 'ArrowUp' ? 'ultimo' : 'primeiro')
    },
  })
}

export type DropdownContentProps = Omit<HTMLAttributes<HTMLDivElement>, 'role'> & {
  /** Nome do menu para leitores de tela. Sem ele, o menu usa o texto do gatilho. */
  'aria-label'?: string
  /** Altura máxima em px; passando disso, o menu rola. */
  maxHeight?: number
}

/** O menu flutuante. O foco entra no primeiro item e anda pelos itens com as setas. */
function Content({ className, children, maxHeight = 360, 'aria-label': rotuloAcessivel, onKeyDown, ...resto }: DropdownContentProps) {
  const menu = useMenu('Content')
  const { aberto, entrada } = menu
  const painel = useRef<HTMLDivElement>(null)
  const busca = useRef({ texto: '', relogio: 0 })

  const itens = () => Array.from(painel.current?.querySelectorAll<HTMLElement>(SELETOR_DE_ITEM) ?? [])

  useEffect(() => {
    if (!aberto) return
    const lista = Array.from(painel.current?.querySelectorAll<HTMLElement>(SELETOR_DE_ITEM) ?? [])
    const alvo = entrada.current === 'ultimo' ? lista[lista.length - 1] : lista[0]
    ;(alvo ?? painel.current)?.focus({ preventScroll: true })
  }, [aberto, entrada])

  useEffect(() => {
    const estado = busca.current
    return () => window.clearTimeout(estado.relogio)
  }, [])

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(evento)
    const lista = itens()
    const atual = lista.indexOf(document.activeElement as HTMLElement)
    const { key } = evento
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      evento.preventDefault()
      if (lista.length === 0) return
      const passo = key === 'ArrowDown' ? 1 : -1
      lista[atual < 0 ? (passo === 1 ? 0 : lista.length - 1) : (atual + passo + lista.length) % lista.length].focus()
    } else if (key === 'Home' || key === 'End') {
      evento.preventDefault()
      lista[key === 'Home' ? 0 : lista.length - 1]?.focus()
    } else if (key === 'Escape') {
      evento.preventDefault()
      evento.stopPropagation()
      menu.fechar(true)
    } else if (key === 'Tab') {
      // O menu mora no fim do body: o foco volta ao gatilho antes de o Tab seguir o caminho da página.
      menu.fechar(true)
    } else if (key.length === 1 && key !== ' ' && !evento.metaKey && !evento.ctrlKey && !evento.altKey) {
      // Digitar leva ao próximo item que começa com o texto; repetir a letra passeia pelos que começam com ela.
      const estado = busca.current
      window.clearTimeout(estado.relogio)
      estado.texto += semAcento(key)
      estado.relogio = window.setTimeout(() => (estado.texto = ''), 600)
      const repetida = [...estado.texto].every((letra) => letra === estado.texto[0])
      const termo = repetida ? estado.texto[0] : estado.texto
      const partida = repetida ? atual + 1 : Math.max(atual, 0)
      const ordem = lista.map((_, i) => lista[(partida + i) % lista.length])
      ordem.find((item) => semAcento(item.querySelector('[data-rotulo]')?.textContent ?? '').startsWith(termo))?.focus()
    }
  }

  return (
    <Flutuante
      ref={painel}
      open={aberto}
      anchor={menu.gatilho}
      placement={menu.placement}
      maxHeight={maxHeight}
      onClickOutside={() => {
        const tinhaFoco = painel.current?.contains(document.activeElement)
        menu.fechar()
        // Se o clique não levou o foco para outro controle, ele volta ao gatilho em vez de se perder.
        window.setTimeout(() => {
          const ativo = document.activeElement
          if (tinhaFoco && (!ativo || ativo === document.body || !ativo.isConnected)) menu.gatilho?.focus({ preventScroll: true })
        })
      }}
      id={`${menu.id}-menu`}
      role="menu"
      tabIndex={-1}
      aria-orientation="vertical"
      aria-label={rotuloAcessivel}
      aria-labelledby={rotuloAcessivel ? undefined : (menu.gatilho?.id ?? `${menu.id}-gatilho`)}
      onKeyDown={aoTeclar}
      className={cn('flex min-w-[208px] flex-col gap-2 overflow-y-auto overscroll-contain p-4 text-ds-legenda', className)}
      {...(resto as object)}
    >
      {children}
    </Flutuante>
  )
}

const classesDoItem =
  'ds-foco flex min-h-36 w-full shrink-0 items-center gap-10 rounded-ds-sm px-10 py-6 text-left -outline-offset-2 transition-colors duration-100 ease-ds'

type PropsDeItem = {
  /** Ícone iconsax antes do texto. */
  icon?: Glifo
  /** Atalho de teclado mostrado à direita, uma tecla por item: `['⌘', 'D']`. Só informa; quem registra o atalho é a tela. */
  shortcut?: string[]
  disabled?: boolean
  /** Fecha o menu depois de ativar o item. */
  closeOnSelect?: boolean
  className?: string
  children: ReactNode
}

function Atalho({ teclas, apagado }: { teclas: string[]; apagado: boolean }) {
  return (
    <kbd className={cn('ml-auto flex shrink-0 items-center gap-2 pl-16 font-ds-sans text-ds-pequeno', apagado ? 'text-ds-placeholder' : 'text-ds-subtle')}>
      {teclas.map((tecla, indice) => (
        <kbd key={`${tecla}-${indice}`} className="font-ds-sans">
          {tecla}
        </kbd>
      ))}
    </kbd>
  )
}

export type DropdownItemProps = PropsDeItem & {
  /** `destructive` pinta o item de vinho, para ações que apagam algo. */
  variant?: 'default' | 'destructive'
  /** Chamado ao ativar o item com clique, Enter ou Espaço. */
  onSelect?: () => void
}

/** Uma ação do menu. */
function Item({ icon, shortcut, variant = 'default', disabled = false, closeOnSelect = true, onSelect, className, children }: DropdownItemProps) {
  const menu = useMenu('Item')
  const destrutivo = variant === 'destructive'
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      aria-keyshortcuts={undefined}
      onPointerMove={(evento) => !disabled && document.activeElement !== evento.currentTarget && evento.currentTarget.focus({ preventScroll: true })}
      onClick={() => {
        if (disabled) return
        onSelect?.()
        if (closeOnSelect) menu.fechar(true)
      }}
      className={cn(
        classesDoItem,
        disabled
          ? 'cursor-not-allowed text-ds-placeholder'
          : destrutivo
            ? 'cursor-pointer text-ds-erro-texto focus:bg-ds-erro-tint'
            : 'cursor-pointer text-ds-strong focus:bg-ds-hover',
        className,
      )}
    >
      {icon && <Icon icon={icon} size={16} className={disabled || destrutivo ? undefined : 'text-ds-subtle'} />}
      <span data-rotulo="" className="min-w-0 flex-1 truncate">
        {children}
      </span>
      {shortcut && shortcut.length > 0 && <Atalho teclas={shortcut} apagado={disabled} />}
    </button>
  )
}

export type DropdownCheckboxItemProps = Omit<PropsDeItem, 'icon'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
}

/** Item que liga e desliga uma opção. O menu continua aberto, para marcar várias de uma vez. */
function CheckboxItem({
  checked,
  defaultChecked = false,
  onCheckedChange,
  shortcut,
  disabled = false,
  closeOnSelect = false,
  className,
  children,
}: DropdownCheckboxItemProps) {
  const menu = useMenu('CheckboxItem')
  const [interno, setInterno] = useState(defaultChecked)
  const marcado = checked ?? interno
  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={marcado}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      onPointerMove={(evento) => !disabled && document.activeElement !== evento.currentTarget && evento.currentTarget.focus({ preventScroll: true })}
      onClick={() => {
        if (disabled) return
        setInterno(!marcado)
        onCheckedChange?.(!marcado)
        if (closeOnSelect) menu.fechar(true)
      }}
      className={cn(classesDoItem, disabled ? 'cursor-not-allowed text-ds-placeholder' : 'cursor-pointer text-ds-strong focus:bg-ds-hover', className)}
    >
      <span className="flex size-16 shrink-0 items-center justify-center">{marcado && <Visto className={disabled ? 'text-ds-placeholder' : undefined} />}</span>
      <span data-rotulo="" className="min-w-0 flex-1 truncate">
        {children}
      </span>
      {shortcut && shortcut.length > 0 && <Atalho teclas={shortcut} apagado={disabled} />}
    </button>
  )
}

/** Linha fina entre blocos de itens. */
function Separator({ className }: { className?: string }) {
  return <div role="separator" aria-orientation="horizontal" className={cn('mx-[-4px] my-2 h-px shrink-0 bg-ds-hairline', className)} />
}

/** Título de um bloco de itens. Dentro de um `Dropdown.Group`, dá nome ao grupo. */
function Label({ className, children }: { className?: string; children: ReactNode }) {
  const idDoGrupo = useContext(ContextoDoGrupo)
  return (
    <div id={idDoGrupo ?? undefined} className={cn(rotuloDeGrupo, 'shrink-0', className)}>
      {children}
    </div>
  )
}

/** Agrupa itens para leitores de tela. O `Dropdown.Label` de dentro vira o nome do grupo. */
function Group({ className, children, 'aria-label': rotuloAcessivel }: { className?: string; children: ReactNode; 'aria-label'?: string }) {
  const id = useId()
  return (
    <ContextoDoGrupo value={id}>
      <div role="group" aria-label={rotuloAcessivel} aria-labelledby={rotuloAcessivel ? undefined : id} className={cn('flex shrink-0 flex-col gap-2', className)}>
        {children}
      </div>
    </ContextoDoGrupo>
  )
}

/**
 * Menu de ações preso a um gatilho. Segue o padrão de menu do WAI-ARIA: setas, Home, End,
 * digitação para achar o item, Esc fecha e devolve o foco ao gatilho.
 */
export const Dropdown = { Root, Trigger, Content, Item, CheckboxItem, Separator, Label, Group }

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type FocusEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cn } from '../../lib/cn'
import { Icon, type Glifo } from './Icon'

export type ToolbarOrientation = 'horizontal' | 'vertical'
export type ToolbarVariant = 'surface' | 'plain'

const ContextoToolbar = createContext<ToolbarOrientation>('horizontal')

/* Tudo o que pode receber foco dentro da barra, inclusive o que ela mesma tirou do caminho do Tab. */
const CONTROLES = 'a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]'

function controles(raiz: HTMLElement): HTMLElement[] {
  return Array.from(raiz.querySelectorAll<HTMLElement>(CONTROLES)).filter(
    (elemento) =>
      !(elemento as HTMLButtonElement).disabled &&
      !elemento.closest('[inert]') &&
      !elemento.hasAttribute('data-toolbar-ignorar') &&
      elemento.getClientRects().length > 0,
  )
}

/** Campo em que as setas movem o cursor do texto. */
const campoDeTexto = (elemento: HTMLElement): elemento is HTMLInputElement | HTMLTextAreaElement =>
  elemento instanceof HTMLTextAreaElement || (elemento instanceof HTMLInputElement && elemento.selectionStart !== null)

export type ToolbarRootProps = HTMLAttributes<HTMLDivElement> & {
  orientation?: ToolbarOrientation
  /** `surface` desenha a barra com borda e fundo; `plain` só alinha os controles. */
  variant?: ToolbarVariant
  /** Da última posição, a seta volta para a primeira, e vice-versa. */
  loop?: boolean
  ref?: Ref<HTMLDivElement>
}

/**
 * Barra de ferramentas com foco itinerante: a barra inteira ocupa uma parada do Tab e as setas
 * andam entre os controles. Funciona com qualquer controle focável colocado dentro dela
 * (Button, Input, Select, links), sem que eles precisem saber da barra.
 */
function Root({ orientation = 'horizontal', variant = 'surface', loop = true, className, children, onKeyDown, onFocus, ref, ...resto }: ToolbarRootProps) {
  const raiz = useRef<HTMLDivElement | null>(null)
  const ativo = useRef<HTMLElement | null>(null)

  /** Deixa só um controle no caminho do Tab: o último focado ou, na falta dele, o primeiro. */
  const sincronizar = useCallback(() => {
    const barra = raiz.current
    if (!barra) return
    const lista = controles(barra)
    if (!ativo.current || !lista.includes(ativo.current)) ativo.current = lista[0] ?? null
    for (const elemento of lista) {
      const indice = elemento === ativo.current ? 0 : -1
      if (elemento.tabIndex !== indice) elemento.tabIndex = indice
    }
  }, [])

  useEffect(() => {
    const barra = raiz.current
    if (!barra) return
    sincronizar()
    /* Controles entram e saem (um botão "Limpar", um filtro a mais): a barra refaz as contas. */
    const observador = new MutationObserver(sincronizar)
    observador.observe(barra, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled', 'hidden'] })
    return () => observador.disconnect()
  }, [sincronizar])

  const aoFocar = (evento: FocusEvent<HTMLDivElement>) => {
    onFocus?.(evento)
    const barra = raiz.current
    const alvo = evento.target as HTMLElement
    if (!barra || !barra.contains(alvo) || alvo === ativo.current) return
    if (!controles(barra).includes(alvo)) return
    ativo.current = alvo
    sincronizar()
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(evento)
    /* Quem já tratou a tecla (um Select abrindo a lista, por exemplo) fica com ela. */
    if (evento.defaultPrevented || evento.altKey || evento.ctrlKey || evento.metaKey) return
    const barra = raiz.current
    const alvo = evento.target as HTMLElement
    /* Teclas vindas de um portal (lista do Select, menu) sobem pela árvore do React, mas não são da barra. */
    if (!barra || !barra.contains(alvo)) return

    const horizontal = orientation === 'horizontal'
    const proxima = evento.key === (horizontal ? 'ArrowRight' : 'ArrowDown')
    const anterior = evento.key === (horizontal ? 'ArrowLeft' : 'ArrowUp')
    const ponta = evento.key === 'Home' || evento.key === 'End'
    if (!proxima && !anterior && !ponta) return

    if (campoDeTexto(alvo)) {
      /* No campo de texto, as setas são do cursor. A barra só assume quando ele já está na borda. */
      if (ponta || !horizontal) return
      const inicio = alvo.selectionStart ?? 0
      const fim = alvo.selectionEnd ?? 0
      if (inicio !== fim) return
      if (proxima && fim < alvo.value.length) return
      if (anterior && inicio > 0) return
    } else if (alvo.getAttribute('aria-expanded') === 'true') {
      /* Com uma lista ou menu aberto, as teclas pertencem a ele. */
      return
    }

    const lista = controles(barra)
    const posicao = lista.indexOf(alvo.closest<HTMLElement>(CONTROLES) ?? alvo)
    if (posicao < 0 || lista.length === 0) return
    let destino: number
    if (evento.key === 'Home') destino = 0
    else if (evento.key === 'End') destino = lista.length - 1
    else {
      destino = posicao + (proxima ? 1 : -1)
      if (loop) destino = (destino + lista.length) % lista.length
      else if (destino < 0 || destino >= lista.length) return
    }
    evento.preventDefault()
    ativo.current = lista[destino]
    sincronizar()
    lista[destino].focus()
  }

  const ligar = (no: HTMLDivElement | null) => {
    raiz.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  return (
    <ContextoToolbar.Provider value={orientation}>
      <div
        ref={ligar}
        role="toolbar"
        aria-orientation={orientation}
        onKeyDown={aoTeclar}
        onFocus={aoFocar}
        className={cn(
          'flex max-w-full gap-4 font-ds-sans text-ds-legenda text-ds-strong',
          orientation === 'horizontal' ? 'flex-wrap items-center' : 'w-fit flex-col items-stretch',
          variant === 'surface' && 'rounded-ds-md border border-ds-hairline bg-ds-base p-6',
          className,
        )}
        {...resto}
      >
        {children}
      </div>
    </ContextoToolbar.Provider>
  )
}

const classeControle =
  'ds-foco inline-flex h-32 shrink-0 cursor-pointer items-center justify-center gap-6 rounded-ds-sm font-medium whitespace-nowrap select-none ' +
  'transition-colors duration-200 ease-ds aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder aria-disabled:hover:bg-transparent'

export type ToolbarButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Ícone antes do texto. */
  icon?: Glifo
  /** Só o ícone, em botão quadrado. Exige `aria-label`. */
  iconOnly?: Glifo
  /** Botão de alternar: marca `aria-pressed` e mantém o fundo quando ligado. */
  pressed?: boolean
  children?: ReactNode
  ref?: Ref<HTMLButtonElement>
}

/** Botão da barra. Desabilitado usa `aria-disabled`: continua alcançável pelas setas. */
function Botao({ icon, iconOnly, pressed, disabled = false, className, children, onClick, type = 'button', ref, ...resto }: ToolbarButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      aria-pressed={pressed}
      aria-disabled={disabled || undefined}
      onClick={(evento: MouseEvent<HTMLButtonElement>) => {
        if (disabled) return evento.preventDefault()
        onClick?.(evento)
      }}
      className={cn(
        classeControle,
        iconOnly ? 'w-32' : 'px-10',
        pressed ? 'bg-ds-pressed text-ds-strong' : 'text-ds-default hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
        className,
      )}
      {...resto}
    >
      {iconOnly ? (
        <Icon icon={iconOnly} size={16} />
      ) : (
        <>
          {icon && <Icon icon={icon} size={16} />}
          {children}
        </>
      )}
    </button>
  )
}

export type ToolbarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  /** Link da página atual: marca `aria-current="page"`. */
  current?: boolean
  icon?: Glifo
  ref?: Ref<HTMLAnchorElement>
}

/** Link dentro da barra, com a mesma altura dos botões. */
function LinkDaBarra({ current = false, icon, className, children, target, rel, ref, ...resto }: ToolbarLinkProps) {
  return (
    <a
      ref={ref}
      target={target}
      rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
      aria-current={current ? 'page' : undefined}
      className={cn(
        classeControle,
        'px-10 underline-offset-4',
        current ? 'bg-ds-pressed text-ds-strong' : 'text-ds-link hover:bg-ds-hover hover:underline active:bg-ds-pressed',
        className,
      )}
      {...resto}
    >
      {icon && <Icon icon={icon} size={16} />}
      {children}
    </a>
  )
}

export type ToolbarGroupProps = HTMLAttributes<HTMLDivElement> & {
  /** Nome do grupo para leitores de tela: "Filtrar por nota". */
  'aria-label'?: string
}

/** Junta controles que tratam do mesmo assunto, com um nome anunciado ao entrar no grupo. */
function Group({ className, children, ...resto }: ToolbarGroupProps) {
  const orientacao = useContext(ContextoToolbar)
  return (
    <div role="group" className={cn('flex gap-2', orientacao === 'horizontal' ? 'flex-wrap items-center' : 'flex-col items-stretch', className)} {...resto}>
      {children}
    </div>
  )
}

/** Linha fina entre grupos. Não recebe foco. */
function Separator({ className, ...resto }: HTMLAttributes<HTMLDivElement>) {
  const orientacao = useContext(ContextoToolbar)
  return (
    <div
      role="separator"
      aria-orientation={orientacao === 'horizontal' ? 'vertical' : 'horizontal'}
      className={cn('shrink-0 bg-ds-hairline', orientacao === 'horizontal' ? 'mx-4 h-20 w-px' : 'my-4 h-px w-full', className)}
      {...resto}
    />
  )
}

/** Barra de ferramentas: uma parada do Tab, setas entre os controles. */
export const Toolbar = { Root, Button: Botao, Link: LinkDaBarra, Group, Separator }

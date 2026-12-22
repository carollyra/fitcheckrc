import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { CAMADA, posicionar, useEsc, type Posicao } from './sobreposicao'

/** Um item do menu: ação (`onSelect`), link comum (`href`) ou rota interna (`to`). */
export type ItemDeMenu = {
  label: string
  icon?: Glifo
  href?: string
  to?: string
  target?: string
  onSelect?: () => void
  disabled?: boolean
}

/** O que o gatilho precisa receber para o menu funcionar com mouse, teclado e leitor de tela. */
export type PropsDoGatilhoDeMenu = {
  ref: (elemento: HTMLElement | null) => void
  id: string
  'aria-haspopup': 'menu'
  'aria-expanded': boolean
  'aria-controls': string | undefined
  onClick: (evento: MouseEvent<HTMLElement>) => void
  onKeyDown: (evento: KeyboardEvent<HTMLElement>) => void
}

type MenuSuspensoProps = {
  /** Desenha o gatilho. Repasse todas as props recebidas para um único botão. */
  gatilho: (props: PropsDoGatilhoDeMenu, aberto: boolean) => ReactElement
  itens: ItemDeMenu[]
  /** Nome do menu para leitores de tela. Sem ele, o menu leva o nome do gatilho. */
  label?: string
  placement?: Posicao
  disabled?: boolean
  onOpenChange?: (aberto: boolean) => void
  className?: string
}

const classeItem =
  'ds-foco flex w-full cursor-pointer items-center gap-8 rounded-ds-xs px-10 py-8 outline-offset-[-2px] text-left text-ds-legenda text-ds-strong transition-colors duration-200 ease-ds ' +
  'hover:bg-ds-hover focus:bg-ds-hover active:bg-ds-pressed aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-ds-placeholder'

/**
 * Menu de ações ancorado a um gatilho, no padrão de "menu button" do W3C: setas, Home, End,
 * letra inicial, Esc e Tab. Peça interna, usada pelo ButtonGroup e pelo Breadcrumbs.
 */
export function MenuSuspenso({ gatilho, itens, label, placement = 'bottom-start', disabled = false, onOpenChange, className }: MenuSuspensoProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const [ancora, setAncora] = useState<HTMLElement | null>(null)
  const lista = useRef<HTMLDivElement>(null)
  const [aberto, setAberto] = useState(false)
  const [lugar, setLugar] = useState<ReturnType<typeof posicionar> | null>(null)
  const [sobreModal, setSobreModal] = useState(false)
  /* Qual item recebe o foco quando o menu abre: o primeiro ou o último (seta para cima). */
  const [focoInicial, setFocoInicial] = useState<'primeiro' | 'ultimo'>('primeiro')

  const definir = useCallback(
    (novo: boolean) => {
      setAberto(novo)
      if (!novo) setLugar(null)
      onOpenChange?.(novo)
    },
    [onOpenChange],
  )

  const fecharDevolvendo = useCallback(() => {
    definir(false)
    ancora?.focus({ preventScroll: true })
  }, [definir, ancora])

  useEsc(aberto, fecharDevolvendo)

  const itensDoMenu = () => Array.from(lista.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])

  useLayoutEffect(() => {
    if (!aberto) return
    const medir = () => {
      const caixa = lista.current
      if (!ancora || !caixa) return
      setSobreModal(ancora.closest('[aria-modal="true"]') !== null)
      setLugar(posicionar(ancora.getBoundingClientRect(), { width: caixa.offsetWidth, height: caixa.offsetHeight }, placement, { distancia: 6 }))
    }
    medir()
    window.addEventListener('resize', medir)
    window.addEventListener('scroll', medir, { capture: true, passive: true })
    return () => {
      window.removeEventListener('resize', medir)
      window.removeEventListener('scroll', medir, { capture: true })
    }
  }, [aberto, placement, ancora])

  /* O foco só entra depois de o menu estar no lugar: antes disso ele está invisível e não aceita foco. */
  const posicionado = lugar !== null
  useEffect(() => {
    if (!aberto || !posicionado) return
    const todos = itensDoMenu()
    const alvo = focoInicial === 'ultimo' ? todos[todos.length - 1] : todos[0]
    alvo?.focus({ preventScroll: true })
  }, [aberto, posicionado, focoInicial])

  useEffect(() => {
    if (!aberto) return
    const fora = (evento: PointerEvent) => {
      const alvoDoClique = evento.target as Node
      if (lista.current?.contains(alvoDoClique) || ancora?.contains(alvoDoClique)) return
      definir(false)
    }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto, definir, ancora])

  const abrir = (foco: 'primeiro' | 'ultimo') => {
    if (disabled) return
    setFocoInicial(foco)
    definir(true)
  }

  const teclaNoGatilho = (evento: KeyboardEvent<HTMLElement>) => {
    if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      evento.preventDefault()
      abrir(evento.key === 'ArrowUp' ? 'ultimo' : 'primeiro')
    }
  }

  const teclaNoMenu = (evento: KeyboardEvent<HTMLDivElement>) => {
    const todos = itensDoMenu()
    const atual = todos.indexOf(document.activeElement as HTMLElement)
    const ir = (posicao: number) => {
      evento.preventDefault()
      todos[(posicao + todos.length) % todos.length]?.focus()
    }

    if (evento.key === 'ArrowDown') ir(atual + 1)
    else if (evento.key === 'ArrowUp') ir(atual - 1)
    else if (evento.key === 'Home') ir(0)
    else if (evento.key === 'End') ir(todos.length - 1)
    else if (evento.key === 'Tab') {
      /* Tab sai do menu: ele fecha e o foco segue a ordem da página a partir do gatilho. */
      definir(false)
      ancora?.focus({ preventScroll: true })
    } else if (evento.key === ' ' && document.activeElement instanceof HTMLAnchorElement) {
      evento.preventDefault()
      document.activeElement.click()
    } else if (evento.key.length === 1 && !evento.ctrlKey && !evento.metaKey && !evento.altKey) {
      /* Letra inicial: pula para o próximo item que começa com ela. */
      const letra = evento.key.toLowerCase()
      const ordem = [...todos.slice(atual + 1), ...todos.slice(0, atual + 1)]
      ordem.find((item) => item.textContent?.trim().toLowerCase().startsWith(letra))?.focus()
    }
  }

  const escolher = (item: ItemDeMenu, evento: MouseEvent<HTMLElement>) => {
    if (item.disabled) {
      evento.preventDefault()
      return
    }
    item.onSelect?.()
    fecharDevolvendo()
  }

  return (
    <>
      {gatilho(
        {
          ref: setAncora,
          id: `${id}-gatilho`,
          'aria-haspopup': 'menu',
          'aria-expanded': aberto,
          'aria-controls': aberto ? id : undefined,
          onClick: () => (aberto ? definir(false) : abrir('primeiro')),
          onKeyDown: teclaNoGatilho,
        },
        aberto,
      )}
      {createPortal(
        <div className="ds contents">
          <AnimatePresence>
            {aberto && (
              <motion.div
                ref={lista}
                id={id}
                role="menu"
                aria-label={label}
                aria-labelledby={label ? undefined : `${id}-gatilho`}
                aria-orientation="vertical"
                tabIndex={-1}
                {...{ [CAMADA]: '' }}
                onKeyDown={teclaNoMenu}
                initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: transicao(0.12) }}
                transition={reduzir ? transicao(0.12) : molaSuave}
                style={{
                  top: lugar?.top ?? 0,
                  left: lugar?.left ?? 0,
                  visibility: lugar ? 'visible' : 'hidden',
                  transformOrigin: lugar?.lado === 'top' ? 'bottom left' : 'top left',
                  maxWidth: 'calc(100vw - 16px)',
                }}
                className={cn(
                  'fixed flex min-w-[176px] flex-col gap-2 rounded-ds-md border border-ds-hairline bg-ds-elevated p-4 font-ds-sans shadow-ds-3 outline-none',
                  sobreModal ? 'z-(--ds-z-modal)' : 'z-(--ds-z-dropdown)',
                  className,
                )}
              >
                {itens.map((item, posicao) => {
                  const conteudo: ReactNode = (
                    <>
                      {item.icon && <Icon icon={item.icon} size={16} className="text-ds-subtle" />}
                      <span className="min-w-0 truncate">{item.label}</span>
                    </>
                  )
                  const comuns = {
                    role: 'menuitem',
                    tabIndex: -1,
                    'aria-disabled': item.disabled || undefined,
                    className: classeItem,
                    onClick: (evento: MouseEvent<HTMLElement>) => escolher(item, evento),
                  } as const
                  const chave = `${item.label}-${posicao}`

                  if (item.to !== undefined && !item.disabled) {
                    return (
                      <LinkDeRota key={chave} to={item.to} {...comuns}>
                        {conteudo}
                      </LinkDeRota>
                    )
                  }
                  if (item.href !== undefined && !item.disabled) {
                    return (
                      <a key={chave} href={item.href} target={item.target} rel={item.target === '_blank' ? 'noopener noreferrer' : undefined} {...comuns}>
                        {conteudo}
                      </a>
                    )
                  }
                  return (
                    <button key={chave} type="button" {...comuns}>
                      {conteudo}
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>,
        document.body,
      )}
    </>
  )
}

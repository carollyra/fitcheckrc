import { Add, ArrowDown2, ArrowLeft2, ArrowRight2, SidebarLeft, SidebarRight } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { Skeleton } from './Skeleton'
import { useEsc, usePrenderFoco, useTravarRolagem } from './sobreposicao'

export type SidebarItem = {
  label: string
  icon: Glifo
  href?: string
  /** Rota interna (react-router). */
  to?: string
  onClick?: () => void
  /** Página atual: recebe `aria-current="page"`. */
  active?: boolean
  disabled?: boolean
  /** Contador (número) ou selo curto (texto). */
  badge?: number | string
  /** Submenu: o item vira um botão que desliza para uma tela com estes itens e um "Voltar". */
  items?: SidebarItem[]
}

export type SidebarGroup = {
  /** Título do grupo. Sem título, os itens ficam soltos. */
  title?: string
  items: SidebarItem[]
  /** O título vira um botão que abre e fecha o grupo. */
  collapsible?: boolean
  defaultOpen?: boolean
}

export type SidebarSide = 'left' | 'right'
export type SidebarMode = 'inline' | 'drawer' | 'fullscreen'

export type SidebarProps = {
  groups: SidebarGroup[]
  /** Só os ícones, com o nome numa dica ao passar o mouse ou focar. */
  collapsed?: boolean
  /** Com esta prop, a barra mostra o botão de recolher. */
  onCollapsedChange?: (collapsed: boolean) => void
  /** Recolhida, a barra abre por cima do conteúdo enquanto o mouse ou o foco estiver nela. */
  peek?: boolean
  /** Lado em que a barra fica: define a borda, a alça de redimensionar e a direção da gaveta. */
  side?: SidebarSide
  /** Mostra a alça que muda a largura por arrasto ou pelas setas. */
  resizable?: boolean
  /** Largura em px (controlada). */
  width?: number
  defaultWidth?: number
  onWidthChange?: (width: number) => void
  minWidth?: number
  maxWidth?: number
  /** Troca os itens por linhas de esqueleto e marca a navegação como ocupada. */
  loading?: boolean
  /** Rola a lista até o item ativo quando ele muda ou quando a barra aparece. */
  scrollToActive?: boolean
  /** `drawer` abre como gaveta sobre o conteúdo; `fullscreen` ocupa a área toda. Os dois dependem de `open`. */
  mode?: SidebarMode
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Gaveta presa ao ancestral posicionado mais próximo, em vez da janela inteira. */
  contained?: boolean
  /** Topo da barra: marca ou seletor de conta. */
  header?: ReactNode
  /** Rodapé fixo no fim da barra. */
  footer?: ReactNode
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

type Dica = { texto: string; topo: number; esquerda?: number; direita?: number }
/* A pilha guarda só os rótulos: os itens são relidos de `groups` a cada render, para o estado ativo não envelhecer. */
type Navegacao = { pilha: string[]; direcao: 1 | -1 }

const LARGURA_ESTREITA = 64
const PASSO = 16
/* Larguras variadas para o esqueleto parecer uma lista de nomes. */
const LINHAS_DE_ESPERA = [62, 78, 54, 70, 46, 66]

const classeItem =
  'ds-foco group/item relative flex h-36 w-full cursor-pointer items-center gap-10 rounded-ds-sm text-left text-ds-legenda transition-colors duration-200 ease-ds select-none ' +
  'aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder aria-disabled:hover:bg-transparent'

const classeBotaoDoTopo =
  'ds-foco flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed'

const temAtivo = (itens: SidebarItem[]): string | undefined => {
  for (const item of itens) {
    if (item.active) return item.label
    const dentro = item.items && temAtivo(item.items)
    if (dentro) return `${item.label}/${dentro}`
  }
  return undefined
}

/**
 * Navegação lateral agrupada. Recolhe para só ícones, espia no hover, muda de largura pela alça,
 * desliza para submenus e, em telas pequenas, abre como gaveta ou em tela cheia.
 */
export function Sidebar({
  groups,
  collapsed = false,
  onCollapsedChange,
  peek = false,
  side = 'left',
  resizable = false,
  width,
  defaultWidth = 240,
  onWidthChange,
  minWidth = 200,
  maxWidth = 400,
  loading = false,
  scrollToActive = true,
  mode = 'inline',
  open = false,
  onOpenChange,
  contained = false,
  header,
  footer,
  label = 'Seções',
  className,
}: SidebarProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const nav = useRef<HTMLElement>(null)
  const painelDaGaveta = useRef<HTMLDivElement>(null)
  const arrasto = useRef<{ x: number; largura: number } | null>(null)
  /* Quem recebe o foco depois de trocar de tela: o "Voltar" ao entrar, o item de origem ao sair. */
  const focoPendente = useRef<string | null>(null)

  const [dica, setDica] = useState<Dica | null>(null)
  const [larguraInterna, setLarguraInterna] = useState(defaultWidth)
  const [arrastando, setArrastando] = useState(false)
  const [espiando, setEspiando] = useState(false)
  const [navegacao, setNavegacao] = useState<Navegacao>({ pilha: [], direcao: 1 })

  const direita = side === 'right'
  const gaveta = mode !== 'inline'
  const aberta = gaveta && open
  const flutuando = !gaveta && collapsed && peek && espiando
  /* Estreita de fato: recolhida e sem espiar. É o que decide rótulos, dicas e alinhamento. */
  const estreita = !gaveta && collapsed && !flutuando
  const largura = Math.round(Math.min(maxWidth, Math.max(minWidth, width ?? larguraInterna)))
  /* Se um rótulo da pilha sumir de `groups`, a barra volta até a última tela que ainda existe. */
  const caminho: SidebarItem[] = []
  let nivel = groups.flatMap((grupo) => grupo.items)
  for (const rotulo of navegacao.pilha) {
    const achado = nivel.find((item) => item.label === rotulo && item.items !== undefined)
    if (!achado) break
    caminho.push(achado)
    nivel = achado.items ?? []
  }
  const tela = caminho[caminho.length - 1]
  const chaveDaTela = caminho.map((item) => item.label).join('/')
  const chaveAtiva = temAtivo(tela ? (tela.items ?? []) : groups.flatMap((grupo) => grupo.items))

  const fechar = () => onOpenChange?.(false)
  useEsc(aberta, fechar)
  usePrenderFoco(painelDaGaveta, aberta)
  useTravarRolagem(aberta && !contained)

  const definirLargura = (nova: number) => {
    const limitada = Math.round(Math.min(maxWidth, Math.max(minWidth, nova)))
    if (limitada === largura) return
    if (width === undefined) setLarguraInterna(limitada)
    onWidthChange?.(limitada)
  }

  const mostrarDica = (texto: string) => (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
    if (!estreita || peek) return
    const caixa = evento.currentTarget.getBoundingClientRect()
    const topo = caixa.top + caixa.height / 2
    setDica(direita ? { texto, topo, direita: window.innerWidth - caixa.left + 10 } : { texto, topo, esquerda: caixa.right + 10 })
  }
  const esconderDica = () => setDica(null)

  const entrar = (item: SidebarItem) => {
    esconderDica()
    focoPendente.current = '[data-voltar]'
    setNavegacao({ pilha: [...caminho.map((anterior) => anterior.label), item.label], direcao: 1 })
  }
  const voltar = () => {
    if (!tela) return
    focoPendente.current = `[data-rotulo="${CSS.escape(tela.label)}"]`
    setNavegacao({ pilha: caminho.slice(0, -1).map((anterior) => anterior.label), direcao: -1 })
  }

  useEffect(() => {
    const seletor = focoPendente.current
    focoPendente.current = null
    if (seletor) nav.current?.querySelector<HTMLElement>(seletor)?.focus({ preventScroll: true })
  }, [chaveDaTela])

  /* Só a lista rola: a página fica onde está, ao contrário do scrollIntoView. */
  useEffect(() => {
    if (!scrollToActive || loading || (gaveta && !aberta)) return
    const lista = nav.current
    const alvo = lista?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!lista || !alvo) return
    const area = lista.getBoundingClientRect()
    const caixa = alvo.getBoundingClientRect()
    if (caixa.top >= area.top + 8 && caixa.bottom <= area.bottom - 8) return
    const destino = lista.scrollTop + (caixa.top - area.top) - (area.height - caixa.height) / 2
    lista.scrollTo({ top: destino, behavior: reduzir ? 'auto' : 'smooth' })
  }, [chaveAtiva, chaveDaTela, scrollToActive, loading, gaveta, aberta, reduzir])

  const aoArrastar = {
    onPointerDown: (evento: PointerEvent<HTMLDivElement>) => {
      evento.preventDefault()
      evento.currentTarget.setPointerCapture(evento.pointerId)
      evento.currentTarget.focus()
      arrasto.current = { x: evento.clientX, largura }
      setArrastando(true)
    },
    onPointerMove: (evento: PointerEvent<HTMLDivElement>) => {
      if (!arrasto.current) return
      const andou = (evento.clientX - arrasto.current.x) * (direita ? -1 : 1)
      definirLargura(arrasto.current.largura + andou)
    },
    onPointerUp: () => {
      arrasto.current = null
      setArrastando(false)
    },
    onPointerCancel: () => {
      arrasto.current = null
      setArrastando(false)
    },
  }

  const aoTeclarNaAlca = (evento: KeyboardEvent<HTMLDivElement>) => {
    const sentido = direita ? -1 : 1
    const destino: Record<string, number> = {
      ArrowRight: largura + PASSO * sentido,
      ArrowLeft: largura - PASSO * sentido,
      Home: minWidth,
      End: maxWidth,
    }
    if (!(evento.key in destino)) return
    evento.preventDefault()
    definirLargura(destino[evento.key])
  }

  const aoEscolher = (item: SidebarItem) => {
    item.onClick?.()
    if (gaveta) fechar()
  }

  const comunsDoItem = { recolhida: estreita, aoSair: esconderDica, aoAbrir: entrar, aoEscolher }

  const topo = (header || onCollapsedChange || gaveta) && (
    <div className={cn('flex h-56 shrink-0 items-center gap-8 px-12', estreita ? 'justify-center' : 'justify-between')}>
      {!estreita && <div className="min-w-0 flex-1 truncate pl-8">{header}</div>}
      {onCollapsedChange && !gaveta && (
        <button
          type="button"
          aria-label={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
          aria-expanded={!collapsed}
          aria-controls={id}
          onClick={() => {
            esconderDica()
            setEspiando(false)
            onCollapsedChange(!collapsed)
          }}
          className={classeBotaoDoTopo}
        >
          <Icon icon={collapsed !== direita ? SidebarRight : SidebarLeft} size={16} />
        </button>
      )}
      {gaveta && (
        <button type="button" aria-label="Fechar menu" onClick={fechar} className={classeBotaoDoTopo}>
          <Icon icon={Add} size={20} className="rotate-45" />
        </button>
      )}
    </div>
  )

  const lista = (
    <nav
      ref={nav}
      id={id}
      aria-label={label}
      aria-busy={loading || undefined}
      className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto px-12 py-8"
    >
      {loading ? (
        <>
          <span role="status" className="sr-only">
            Carregando navegação
          </span>
          <div aria-hidden="true" className="flex flex-col gap-2">
            {LINHAS_DE_ESPERA.map((tamanho) => (
              <div key={tamanho} className={cn('flex h-36 items-center gap-10', estreita ? 'justify-center' : 'px-10')}>
                <Skeleton variant="circle" width={16} />
                {!estreita && <Skeleton width={`${tamanho}%`} />}
              </div>
            ))}
          </div>
        </>
      ) : (
        <motion.div
          key={chaveDaTela || 'raiz'}
          initial={reduzir ? { opacity: 0 } : { opacity: 0, x: 24 * navegacao.direcao }}
          animate={{ opacity: 1, x: 0 }}
          transition={reduzir ? transicao(0.12) : molaSuave}
          className="flex flex-col gap-16"
        >
          {tela ? (
            <div className="flex flex-col gap-4">
              <button
                type="button"
                data-voltar
                aria-label={`Voltar de ${tela.label}`}
                onClick={voltar}
                className={cn(classeItem, 'text-ds-subtle hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed', estreita ? 'justify-center px-0' : 'px-10')}
              >
                <Icon icon={ArrowLeft2} size={16} />
                <span className={cn('min-w-0 flex-1 truncate', estreita && 'sr-only')}>Voltar</span>
              </button>
              {estreita ? (
                <div aria-hidden="true" className="ds-line mx-4 my-4" />
              ) : (
                <p className="ds-rotulo flex h-28 items-center truncate px-10">{tela.label}</p>
              )}
              <ul role="list" aria-label={tela.label} className="flex flex-col gap-2">
                {(tela.items ?? []).map((item) => (
                  <li key={item.label}>
                    <Item item={item} aoEntrar={mostrarDica(item.label)} {...comunsDoItem} />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            groups.map((grupo, posicao) => (
              <Grupo key={grupo.title ?? posicao} grupo={grupo} primeiro={posicao === 0} mostrarDica={mostrarDica} {...comunsDoItem} />
            ))
          )}
        </motion.div>
      )}
    </nav>
  )

  const rodape = footer && (
    <div className="shrink-0">
      <div aria-hidden="true" className="ds-line mx-12" />
      <div className={cn('overflow-hidden p-12', estreita && 'flex justify-center')}>{footer}</div>
    </div>
  )

  if (gaveta) {
    const cheia = mode === 'fullscreen'
    const fora = direita ? '100%' : '-100%'
    const camada = (
      <AnimatePresence>
        {aberta && (
          <div key="gaveta" className={cn('ds inset-0 overflow-hidden bg-transparent', contained ? 'absolute z-10' : 'fixed z-(--ds-z-modal)')}>
            {!cheia && (
              <motion.div
                aria-hidden="true"
                onClick={fechar}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={transicao()}
                className="absolute inset-0 bg-ds-overlay"
              />
            )}
            <motion.div
              ref={painelDaGaveta}
              role="dialog"
              aria-modal="true"
              aria-label={label}
              tabIndex={-1}
              initial={reduzir ? { opacity: 0 } : { x: fora }}
              animate={reduzir ? { opacity: 1 } : { x: 0 }}
              exit={reduzir ? { opacity: 0 } : { x: fora, transition: transicao() }}
              transition={reduzir ? transicao(0.12) : molaSuave}
              className={cn(
                'absolute inset-y-0 flex flex-col bg-ds-tint font-ds-sans text-ds-strong outline-none',
                direita ? 'right-0' : 'left-0',
                cheia ? 'w-full' : cn('w-[280px] max-w-[85%] shadow-ds-4', direita ? 'border-l border-ds-hairline' : 'border-r border-ds-hairline'),
                className,
              )}
            >
              {topo}
              {lista}
              {rodape}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    )
    return contained ? camada : createPortal(camada, document.body)
  }

  const larguraNoLayout = collapsed ? LARGURA_ESTREITA : largura
  const larguraDoPainel = estreita ? LARGURA_ESTREITA : largura
  const comAlca = resizable && !collapsed

  return (
    <aside
      style={{ width: larguraNoLayout }}
      onMouseEnter={peek && collapsed ? () => setEspiando(true) : undefined}
      onMouseLeave={peek ? () => setEspiando(false) : undefined}
      onFocus={peek && collapsed ? () => setEspiando(true) : undefined}
      onBlur={peek ? (evento) => !evento.currentTarget.contains(evento.relatedTarget) && setEspiando(false) : undefined}
      className={cn(
        'relative h-full shrink-0 font-ds-sans text-ds-strong',
        !arrastando && 'transition-[width] duration-300 ease-ds motion-reduce:transition-none',
        className,
      )}
    >
      <div
        style={{ width: larguraDoPainel }}
        className={cn(
          'absolute inset-y-0 flex flex-col bg-ds-tint',
          direita ? 'right-0 border-l border-ds-hairline' : 'left-0 border-r border-ds-hairline',
          !arrastando && 'transition-[width] duration-300 ease-ds motion-reduce:transition-none',
          flutuando && 'z-10 shadow-ds-4',
        )}
      >
        {topo}
        {lista}
        {rodape}
      </div>

      {comAlca && (
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Largura da barra lateral"
          aria-controls={id}
          aria-valuenow={largura}
          aria-valuemin={minWidth}
          aria-valuemax={maxWidth}
          aria-valuetext={`${largura} pixels`}
          onKeyDown={aoTeclarNaAlca}
          onDoubleClick={() => definirLargura(defaultWidth)}
          {...aoArrastar}
          className={cn('ds-foco group/alca absolute inset-y-0 z-10 w-8 cursor-col-resize touch-none rounded-ds-xs', direita ? '-left-4' : '-right-4')}
        >
          <span
            aria-hidden="true"
            className={cn(
              'absolute inset-y-0 left-1/2 w-2 -translate-x-1/2 rounded-ds-full bg-ds-brand transition-opacity duration-200 ease-ds group-hover/alca:opacity-100',
              arrastando ? 'opacity-100' : 'opacity-0',
            )}
          />
        </div>
      )}

      {dica &&
        createPortal(
          <div
            aria-hidden="true"
            style={{ top: dica.topo, left: dica.esquerda, right: dica.direita }}
            className="pointer-events-none fixed z-(--ds-z-tooltip) -translate-y-1/2 rounded-ds-xs bg-ds-contrast px-8 py-4 font-ds-sans text-ds-pequeno font-medium whitespace-nowrap text-ds-inverse shadow-ds-2"
          >
            {dica.texto}
          </div>,
          document.body,
        )}
    </aside>
  )
}

type AcoesDoItem = {
  recolhida: boolean
  aoSair: () => void
  aoAbrir: (item: SidebarItem) => void
  aoEscolher: (item: SidebarItem) => void
}

type GrupoProps = AcoesDoItem & {
  grupo: SidebarGroup
  primeiro: boolean
  mostrarDica: (texto: string) => (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => void
}

function Grupo({ grupo, primeiro, mostrarDica, ...acoes }: GrupoProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const [aberto, setAberto] = useState(grupo.defaultOpen ?? true)
  const { recolhida } = acoes
  /* No modo estreito não há título para clicar, então o grupo fica sempre aberto. */
  const visivel = recolhida || !grupo.collapsible || aberto

  const lista = (
    <ul role="list" className="flex flex-col gap-2">
      {grupo.items.map((item) => (
        <li key={item.label}>
          <Item item={item} aoEntrar={mostrarDica(item.label)} {...acoes} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="flex flex-col gap-4">
      {grupo.title &&
        (recolhida ? (
          !primeiro && <div aria-hidden="true" className="ds-line mx-4 mb-8" />
        ) : grupo.collapsible ? (
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls={id}
            onClick={() => setAberto((valor) => !valor)}
            className="ds-foco ds-rotulo flex h-28 w-full cursor-pointer items-center justify-between rounded-ds-xs px-10 transition-colors duration-200 ease-ds hover:text-ds-strong"
          >
            <span className="truncate">{grupo.title}</span>
            <Icon
              icon={ArrowDown2}
              size={14}
              className={cn('transition-transform duration-200 ease-ds motion-reduce:transition-none', !aberto && '-rotate-90')}
            />
          </button>
        ) : (
          <p className="ds-rotulo flex h-28 items-center truncate px-10">{grupo.title}</p>
        ))}

      {grupo.collapsible ? (
        <motion.div
          id={id}
          initial={false}
          animate={{ height: visivel ? 'auto' : 0, opacity: visivel ? 1 : 0 }}
          transition={reduzir ? { duration: 0 } : molaSuave}
          inert={!visivel}
          /* A folga negativa deixa o anel de foco dos itens inteiro mesmo com o corte da animação. */
          className="-m-4 overflow-hidden p-4"
        >
          {lista}
        </motion.div>
      ) : (
        lista
      )}
    </div>
  )
}

type ItemProps = AcoesDoItem & { item: SidebarItem; aoEntrar: (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => void }

function Item({ item, recolhida, aoEntrar, aoSair, aoAbrir, aoEscolher }: ItemProps) {
  const numero = typeof item.badge === 'number'
  const submenu = item.items !== undefined && item.items.length > 0
  const classes = cn(
    classeItem,
    recolhida ? 'justify-center px-0' : 'px-10',
    item.active ? 'bg-ds-pressed font-medium text-ds-strong' : 'text-ds-default hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
  )

  const conteudo = (
    <>
      <span className="relative flex">
        <Icon icon={item.icon} size={16} variant={item.active ? 'Bold' : 'Linear'} />
        {recolhida && item.badge !== undefined && (
          <span aria-hidden="true" className="absolute -top-2 -right-2 size-6 rounded-ds-full bg-ds-brand ring-2 ring-ds-tint" />
        )}
      </span>
      <span className={cn('min-w-0 flex-1 truncate', recolhida && 'sr-only')}>{item.label}</span>
      {item.badge !== undefined && (
        <span
          className={cn(
            'shrink-0 rounded-ds-xs text-ds-pequeno font-medium',
            recolhida && 'sr-only',
            numero ? 'min-w-20 bg-ds-hairline px-6 py-2 text-center text-ds-default' : 'bg-ds-brand-tint px-6 py-2 text-ds-link',
            item.disabled && 'bg-ds-recessed text-ds-placeholder',
          )}
        >
          {item.badge}
        </span>
      )}
      {submenu && !recolhida && <Icon icon={ArrowRight2} size={14} className="text-ds-subtle" />}
    </>
  )

  const comuns = {
    className: classes,
    'data-rotulo': item.label,
    'aria-current': item.active ? ('page' as const) : undefined,
    onMouseEnter: aoEntrar,
    onMouseLeave: aoSair,
    onFocus: aoEntrar,
    onBlur: aoSair,
  }

  if (item.disabled) {
    return (
      <span role="link" aria-disabled="true" tabIndex={0} {...comuns}>
        {conteudo}
      </span>
    )
  }
  if (submenu) {
    return (
      <button
        type="button"
        aria-description="Abre um submenu"
        onClick={() => {
          item.onClick?.()
          aoAbrir(item)
        }}
        {...comuns}
      >
        {conteudo}
      </button>
    )
  }
  if (item.to !== undefined) {
    return (
      <LinkDeRota to={item.to} onClick={() => aoEscolher(item)} {...comuns}>
        {conteudo}
      </LinkDeRota>
    )
  }
  if (item.href !== undefined) {
    return (
      <a href={item.href} onClick={() => aoEscolher(item)} {...comuns}>
        {conteudo}
      </a>
    )
  }
  return (
    <button type="button" onClick={() => aoEscolher(item)} {...comuns}>
      {conteudo}
    </button>
  )
}

import { Add } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { CAMADA, focaveis, posicionar, useAberto, useEsc, type Lado, type Posicao } from './sobreposicao'

export type PopoverPlacement = Posicao

/** Qualquer coisa que saiba dizer onde está na janela: um elemento, uma seleção de texto, um ponto. */
export type PopoverAnchor = { getBoundingClientRect: () => DOMRect }

type PropsDoGatilho = {
  ref?: Ref<HTMLElement>
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  onMouseEnter?: (evento: MouseEvent<HTMLElement>) => void
  onMouseLeave?: (evento: MouseEvent<HTMLElement>) => void
  'aria-haspopup'?: 'dialog'
  'aria-expanded'?: boolean
  'aria-controls'?: string
}

type ContextoPopover = {
  aberto: boolean
  id: string
  /** Onde o conteúdo se prende: a âncora virtual, se houver, ou o gatilho. */
  ancora: PopoverAnchor | null
  hover: boolean
  /** O que abriu por último. Aberto pelo ponteiro, o conteúdo não puxa o foco. */
  porHover: () => boolean
  alternar: () => void
  fechar: () => void
  fecharDevolvendo: () => void
  agendar: (abrir: boolean) => void
  setGatilho: (elemento: HTMLElement | null) => void
  temTitulo: boolean
  temDescricao: boolean
  registrar: (parte: 'titulo' | 'descricao', presente: boolean) => void
}

const Contexto = createContext<ContextoPopover | null>(null)

function usePopover(parte: string) {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error(`${parte} precisa estar dentro de Popover.Root.`)
  return contexto
}

export type PopoverRootProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Abre também ao passar o ponteiro pelo gatilho. O clique e o teclado continuam valendo. */
  openOnHover?: boolean
  /** Espera, em ms, antes de abrir no hover. */
  delay?: number
  /** Espera, em ms, antes de fechar quando o ponteiro sai. */
  closeDelay?: number
  /** Âncora virtual: prende o conteúdo a outro lugar que não o gatilho. Guarde o objeto em estado ou memo. */
  anchor?: PopoverAnchor | null
  children: ReactNode
}

/** Guarda o estado do popover e o entrega às subpartes. Não desenha nada. */
function Root({ open, defaultOpen = false, onOpenChange, openOnHover = false, delay = 150, closeDelay = 150, anchor, children }: PopoverRootProps) {
  const id = useId()
  const [aberto, definir] = useAberto(open, defaultOpen, onOpenChange)
  /* O gatilho fica em estado, não em ref, porque o posicionamento precisa reagir quando ele monta. */
  const [gatilho, setGatilho] = useState<HTMLElement | null>(null)
  const [partes, setPartes] = useState({ titulo: false, descricao: false })
  const espera = useRef(0)
  const origem = useRef<'clique' | 'hover'>('clique')
  const ancora = anchor ?? gatilho

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const alternar = useCallback(() => {
    window.clearTimeout(espera.current)
    /* Aberto pelo hover, o clique fixa em vez de fechar. */
    if (aberto && origem.current === 'hover') {
      origem.current = 'clique'
      return
    }
    origem.current = 'clique'
    definir(!aberto)
  }, [aberto, definir])

  const fechar = useCallback(() => {
    window.clearTimeout(espera.current)
    definir(false)
  }, [definir])

  const fecharDevolvendo = useCallback(() => {
    fechar()
    const alvo = gatilho ?? ancora
    if (alvo instanceof HTMLElement) alvo.focus()
  }, [fechar, gatilho, ancora])

  const agendar = useCallback(
    (abrir: boolean) => {
      window.clearTimeout(espera.current)
      if (abrir === aberto) return
      /* Fixado por clique, o popover não fecha só porque o ponteiro saiu. */
      if (!abrir && origem.current === 'clique') return
      espera.current = window.setTimeout(
        () => {
          if (abrir) origem.current = 'hover'
          definir(abrir)
        },
        abrir ? delay : closeDelay,
      )
    },
    [aberto, definir, delay, closeDelay],
  )

  const registrar = useCallback((parte: 'titulo' | 'descricao', presente: boolean) => {
    setPartes((atual) => (atual[parte] === presente ? atual : { ...atual, [parte]: presente }))
  }, [])

  const valor = useMemo<ContextoPopover>(
    () => ({
      aberto,
      id,
      ancora,
      hover: openOnHover,
      porHover: () => origem.current === 'hover',
      alternar,
      fechar,
      fecharDevolvendo,
      agendar,
      setGatilho,
      temTitulo: partes.titulo,
      temDescricao: partes.descricao,
      registrar,
    }),
    [aberto, id, ancora, openOnHover, alternar, fechar, fecharDevolvendo, agendar, partes, registrar],
  )

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export type PopoverTriggerProps = {
  /** Um único elemento interativo, de preferência um `Button`. */
  children: ReactElement<PropsDoGatilho>
}

/** Liga o elemento filho à abertura do popover e serve de âncora para o conteúdo. */
function Trigger({ children }: PopoverTriggerProps) {
  const { aberto, id, hover, alternar, agendar, setGatilho } = usePopover('Popover.Trigger')
  return cloneElement(children, {
    ref: setGatilho,
    'aria-haspopup': 'dialog',
    'aria-expanded': aberto,
    'aria-controls': aberto ? id : undefined,
    onClick: (evento: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(evento)
      if (!evento.defaultPrevented) alternar()
    },
    onMouseEnter: (evento: MouseEvent<HTMLElement>) => {
      children.props.onMouseEnter?.(evento)
      if (hover) agendar(true)
    },
    onMouseLeave: (evento: MouseEvent<HTMLElement>) => {
      children.props.onMouseLeave?.(evento)
      if (hover) agendar(false)
    },
  })
}

const origemDaEscala: Record<Lado, string> = { top: 'bottom center', bottom: 'top center', left: 'center right', right: 'center left' }

/* A seta é um quadrado girado: só as duas bordas viradas para o gatilho aparecem. */
const bordaDaSeta: Record<Lado, string> = {
  bottom: 'border-t border-l',
  top: 'border-r border-b',
  right: 'border-b border-l',
  left: 'border-t border-r',
}

type Lugar = ReturnType<typeof posicionar>

export type PopoverContentProps = {
  /** Lado e alinhamento em relação à âncora. Vira para o lado oposto se faltar espaço. */
  placement?: PopoverPlacement
  /** Setinha apontando para a âncora. */
  arrow?: boolean
  /** Nome para leitores de tela. Dispensável quando há `Popover.Title`. */
  label?: string
  className?: string
  children?: ReactNode
}

/** O conteúdo flutuante, desenhado num portal. Não é modal: a página continua utilizável em volta. */
function Content({ placement = 'bottom', arrow = false, label, className, children }: PopoverContentProps) {
  const reduzir = useReducedMotion()
  const { aberto, id, ancora, hover, porHover, fechar, fecharDevolvendo, agendar, temTitulo, temDescricao } = usePopover('Popover.Content')
  const flutuante = useRef<HTMLDivElement>(null)
  const [lugar, setLugar] = useState<Lugar | null>(null)
  const [sobreModal, setSobreModal] = useState(false)

  useEsc(aberto, fecharDevolvendo)

  useLayoutEffect(() => {
    if (!aberto) return
    const medir = () => {
      const caixa = flutuante.current
      if (!ancora || !caixa) return
      setSobreModal(ancora instanceof Element && ancora.closest('[aria-modal="true"]') !== null)
      const novo = posicionar(ancora.getBoundingClientRect(), { width: caixa.offsetWidth, height: caixa.offsetHeight }, placement, { distancia: arrow ? 12 : 8 })
      setLugar((atual) =>
        atual && atual.top === novo.top && atual.left === novo.left && atual.lado === novo.lado && atual.seta === novo.seta ? atual : novo,
      )
    }
    medir()
    window.addEventListener('resize', medir)
    window.addEventListener('scroll', medir, { capture: true, passive: true })
    return () => {
      window.removeEventListener('resize', medir)
      window.removeEventListener('scroll', medir, { capture: true })
    }
  }, [aberto, placement, arrow, ancora])

  useEffect(() => {
    if (!aberto) return
    const caixa = flutuante.current
    if (!porHover()) {
      const inicial = caixa?.querySelector<HTMLElement>('[data-autofocus]') ?? caixa
      inicial?.focus({ preventScroll: true })
    }

    const fora = (evento: PointerEvent) => {
      const alvo = evento.target as Node
      if (flutuante.current?.contains(alvo) || (ancora instanceof Node && ancora.contains(alvo))) return
      const tinhaFoco = flutuante.current?.contains(document.activeElement)
      fechar()
      /* Se o clique não levou o foco para outro controle, ele volta à âncora em vez de se perder. */
      window.setTimeout(() => {
        const ativo = document.activeElement
        if (tinhaFoco && (!ativo || ativo === document.body || !ativo.isConnected) && ancora instanceof HTMLElement) ancora.focus({ preventScroll: true })
      })
    }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto, fechar, ancora, porHover])

  /* O conteúdo mora no fim do body: ao sair dele com Tab, o foco retoma a ordem da página a partir do gatilho. */
  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key !== 'Tab') return
    const caixa = evento.currentTarget
    const lista = focaveis(caixa)
    const ativo = document.activeElement
    if (evento.shiftKey && (ativo === caixa || ativo === lista[0])) {
      evento.preventDefault()
      fecharDevolvendo()
    } else if (!evento.shiftKey && (lista.length === 0 || ativo === lista[lista.length - 1])) {
      fecharDevolvendo()
    }
  }

  const lado = lugar?.lado ?? 'bottom'
  const vertical = lado === 'top' || lado === 'bottom'

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <motion.div
          ref={flutuante}
          id={id}
          role="dialog"
          aria-label={label}
          aria-labelledby={!label && temTitulo ? `${id}-titulo` : undefined}
          aria-describedby={temDescricao ? `${id}-descricao` : undefined}
          tabIndex={-1}
          {...{ [CAMADA]: '' }}
          onKeyDown={aoTeclar}
          onMouseEnter={hover ? () => agendar(true) : undefined}
          onMouseLeave={hover ? () => agendar(false) : undefined}
          initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.97, transition: transicao(0.12) }}
          transition={reduzir ? transicao(0.12) : molaSuave}
          style={{
            top: lugar?.top ?? 0,
            left: lugar?.left ?? 0,
            transformOrigin: origemDaEscala[lado],
            maxWidth: 'calc(100vw - 16px)',
          }}
          className={cn(
            'ds fixed rounded-ds-md border border-ds-hairline bg-ds-elevated text-ds-legenda text-ds-strong shadow-ds-3 outline-none',
            /* Largura e padding próprios em className entram no lugar dos padrões. */
            !/(^|\s)w-/.test(className ?? '') && 'w-max',
            !/(^|\s)p[xy]?-/.test(className ?? '') && 'p-16',
            /* Aberto de dentro de um modal, precisa ficar na camada dele. */
            sobreModal ? 'z-(--ds-z-modal)' : 'z-(--ds-z-dropdown)',
            className,
          )}
        >
          {arrow && lugar && (
            <span
              aria-hidden="true"
              style={{
                [vertical ? 'left' : 'top']: lugar.seta - 5,
                [lado === 'bottom' ? 'top' : lado === 'top' ? 'bottom' : lado === 'right' ? 'left' : 'right']: -6,
              }}
              className={cn('absolute size-10 rotate-45 border-ds-hairline bg-ds-elevated', bordaDaSeta[lado])}
            />
          )}
          {children}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export type PopoverTitleProps = HTMLAttributes<HTMLHeadingElement>

/** Título do conteúdo. Dá o nome acessível ao popover. */
function Title({ className, children, ...resto }: PopoverTitleProps) {
  const { id, registrar } = usePopover('Popover.Title')
  useEffect(() => {
    registrar('titulo', true)
    return () => registrar('titulo', false)
  }, [registrar])
  return (
    <h3 {...resto} id={`${id}-titulo`} className={cn('pr-24 text-ds-legenda font-semibold text-ds-strong', className)}>
      {children}
    </h3>
  )
}

export type PopoverDescriptionProps = HTMLAttributes<HTMLParagraphElement>

/** Texto de apoio, lido junto com o título. */
function Description({ className, children, ...resto }: PopoverDescriptionProps) {
  const { id, registrar } = usePopover('Popover.Description')
  useEffect(() => {
    registrar('descricao', true)
    return () => registrar('descricao', false)
  }, [registrar])
  return (
    <p {...resto} id={`${id}-descricao`} className={cn('mt-4 text-ds-legenda text-ds-subtle', className)}>
      {children}
    </p>
  )
}

export type PopoverCloseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Um elemento interativo que passa a fechar o popover. Sem filho, desenha o X no canto. */
  children?: ReactElement<{ onClick?: (evento: MouseEvent<HTMLElement>) => void }>
}

/** Fecha o popover e devolve o foco ao gatilho. */
function Close({ children, className, 'aria-label': rotulo = 'Fechar', onClick, ...resto }: PopoverCloseProps) {
  const { fecharDevolvendo } = usePopover('Popover.Close')
  if (children) {
    return cloneElement(children, {
      onClick: (evento: MouseEvent<HTMLElement>) => {
        children.props.onClick?.(evento)
        if (!evento.defaultPrevented) fecharDevolvendo()
      },
    })
  }
  return (
    <button
      {...resto}
      type="button"
      aria-label={rotulo}
      onClick={(evento) => {
        onClick?.(evento)
        if (!evento.defaultPrevented) fecharDevolvendo()
      }}
      className={cn(
        'ds-foco absolute top-8 right-8 flex size-28 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
        className,
      )}
    >
      <Icon icon={Add} size={20} className="rotate-45" />
    </button>
  )
}

export type PopoverProps = {
  /** O gatilho: um único elemento interativo, de preferência um `Button`. */
  children: ReactElement<PropsDoGatilho>
  /** Conteúdo flutuante. Como função, recebe `close` para fechar por dentro. */
  content: ReactNode | ((close: () => void) => ReactNode)
  /** Lado e alinhamento em relação ao gatilho. Vira para o lado oposto se faltar espaço. */
  placement?: PopoverPlacement
  /** Setinha apontando para o gatilho. */
  arrow?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Nome do conteúdo para leitores de tela. */
  label: string
  className?: string
}

function ConteudoComFechar({ desenhar }: { desenhar: (fechar: () => void) => ReactNode }) {
  const { fecharDevolvendo } = usePopover('Popover')
  return <>{desenhar(fecharDevolvendo)}</>
}

/** Forma curta, em uma peça só: o filho é o gatilho e `content` é o que flutua. */
function PopoverSimples({ children, content, placement = 'bottom', arrow = false, open, defaultOpen = false, onOpenChange, label, className }: PopoverProps) {
  return (
    <Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <Trigger>{children}</Trigger>
      <Content placement={placement} arrow={arrow} label={label} className={className}>
        {typeof content === 'function' ? <ConteudoComFechar desenhar={content} /> : content}
      </Content>
    </Root>
  )
}

/**
 * Conteúdo flutuante ancorado a um gatilho. Composto: `Popover.Root`, `Popover.Trigger`, `Popover.Content`,
 * `Popover.Title`, `Popover.Description` e `Popover.Close`. `<Popover content={…}>` segue valendo como forma curta.
 */
export const Popover = Object.assign(PopoverSimples, { Root, Trigger, Content, Title, Description, Close })

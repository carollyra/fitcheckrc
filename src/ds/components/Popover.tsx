import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  cloneElement,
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
  type Ref,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { CAMADA, focaveis, posicionar, useEsc, type Lado, type Posicao } from './sobreposicao'

export type PopoverPlacement = Posicao

type PropsDoGatilho = {
  ref?: Ref<HTMLElement>
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  'aria-haspopup'?: 'dialog'
  'aria-expanded'?: boolean
  'aria-controls'?: string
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

const origem: Record<Lado, string> = { top: 'bottom center', bottom: 'top center', left: 'center right', right: 'center left' }

/* A seta é um quadrado girado: só as duas bordas viradas para o gatilho aparecem. */
const bordaDaSeta: Record<Lado, string> = {
  bottom: 'border-t border-l',
  top: 'border-r border-b',
  right: 'border-b border-l',
  left: 'border-t border-r',
}

/** Conteúdo flutuante ancorado a um gatilho. Não é modal: a página continua utilizável em volta. */
export function Popover({ children, content, placement = 'bottom', arrow = false, open, defaultOpen = false, onOpenChange, label, className }: PopoverProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  /* O gatilho fica em estado, não em ref, porque a função de fechar que o usa é entregue ao conteúdo durante a renderização. */
  const [gatilho, setGatilho] = useState<HTMLElement | null>(null)
  const flutuante = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState(defaultOpen)
  const [lugar, setLugar] = useState<ReturnType<typeof posicionar> | null>(null)
  const [sobreModal, setSobreModal] = useState(false)
  const aberto = open ?? interno

  const definir = useCallback(
    (novo: boolean) => {
      if (open === undefined) setInterno(novo)
      onOpenChange?.(novo)
    },
    [open, onOpenChange],
  )

  const fecharDevolvendo = useCallback(() => {
    definir(false)
    gatilho?.focus()
  }, [definir, gatilho])

  useEsc(aberto, fecharDevolvendo)

  useLayoutEffect(() => {
    if (!aberto) return
    const medir = () => {
      const ancora = gatilho
      const caixa = flutuante.current
      if (!ancora || !caixa) return
      setSobreModal(ancora.closest('[aria-modal="true"]') !== null)
      setLugar(posicionar(ancora.getBoundingClientRect(), { width: caixa.offsetWidth, height: caixa.offsetHeight }, placement, { distancia: arrow ? 12 : 8 }))
    }
    medir()
    window.addEventListener('resize', medir)
    window.addEventListener('scroll', medir, { capture: true, passive: true })
    return () => {
      window.removeEventListener('resize', medir)
      window.removeEventListener('scroll', medir, { capture: true })
    }
  }, [aberto, placement, arrow, gatilho])

  useEffect(() => {
    if (!aberto) return
    const caixa = flutuante.current
    const inicial = caixa?.querySelector<HTMLElement>('[data-autofocus]') ?? caixa
    inicial?.focus({ preventScroll: true })

    const fora = (evento: PointerEvent) => {
      const alvo = evento.target as Node
      if (flutuante.current?.contains(alvo) || gatilho?.contains(alvo)) return
      const tinhaFoco = flutuante.current?.contains(document.activeElement)
      definir(false)
      /* Se o clique não levou o foco para outro controle, ele volta ao gatilho em vez de se perder. */
      window.setTimeout(() => {
        const ativo = document.activeElement
        if (tinhaFoco && (!ativo || ativo === document.body || !ativo.isConnected)) gatilho?.focus({ preventScroll: true })
      })
    }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [aberto, definir, gatilho])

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

  return (
    <>
      {cloneElement(children, {
        ref: setGatilho,
        'aria-haspopup': 'dialog',
        'aria-expanded': aberto,
        'aria-controls': aberto ? id : undefined,
        onClick: (evento: MouseEvent<HTMLElement>) => {
          children.props.onClick?.(evento)
          definir(!aberto)
        },
      })}
      {createPortal(
        <AnimatePresence>
          {aberto && (
            <motion.div
              ref={flutuante}
              id={id}
              role="dialog"
              aria-label={label}
              tabIndex={-1}
              {...{ [CAMADA]: '' }}
              onKeyDown={aoTeclar}
              initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.97, transition: transicao(0.12) }}
              transition={reduzir ? transicao(0.12) : molaSuave}
              style={{ top: lugar?.top ?? 0, left: lugar?.left ?? 0, transformOrigin: origem[lado], maxWidth: 'calc(100vw - 16px)' }}
              className={cn(
                'fixed w-max rounded-ds-md border border-ds-border bg-ds-surface-raised p-16 font-ds-sans text-ds-subheadline text-ds-fg shadow-ds-3 outline-none',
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
                  className={cn('absolute size-10 rotate-45 border-ds-border bg-ds-surface-raised', bordaDaSeta[lado])}
                />
              )}
              {typeof content === 'function' ? content(fecharDevolvendo) : content}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

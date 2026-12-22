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
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export type TooltipProps = {
  /** Texto da dica. Curto: uma frase. */
  content: ReactNode
  /** Atalho de teclado mostrado depois do texto: `['⌘', 'K']`. */
  shortcut?: string[]
  placement?: TooltipPlacement
  /** Espera, em ms, antes de abrir no hover. No foco abre na hora. Sem valor, usa o do `TooltipProvider` ou 400. */
  delay?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Não abre a dica. */
  disabled?: boolean
  className?: string
  /** O elemento que recebe a dica. Precisa aceitar `aria-describedby`. */
  children: ReactElement<{ 'aria-describedby'?: string }>
}

type GrupoDeDicas = {
  delay: number | undefined
  /** Diz se a próxima dica pode abrir sem esperar: há outra aberta ou uma acabou de fechar. */
  aquecido: () => boolean
  avisar: (aberta: boolean) => void
}

const Grupo = createContext<GrupoDeDicas | null>(null)

export type TooltipProviderProps = {
  /** Espera padrão, em ms, das dicas do grupo. Cada `Tooltip` pode trocar a sua com `delay`. */
  delay?: number
  /** Janela, em ms, depois de uma dica fechar em que a vizinha abre sem atraso. */
  timeout?: number
  children: ReactNode
}

/**
 * Agrupa dicas vizinhas, como as de uma barra de ferramentas: a primeira espera o atraso normal
 * e, enquanto o ponteiro passeia pelo grupo, as seguintes abrem na hora.
 */
export function TooltipProvider({ delay, timeout = 400, children }: TooltipProviderProps) {
  const abertas = useRef(0)
  const fechouEm = useRef(0)
  const valor = useMemo<GrupoDeDicas>(
    () => ({
      delay,
      aquecido: () => abertas.current > 0 || Date.now() - fechouEm.current < timeout,
      avisar: (aberta) => {
        abertas.current = Math.max(0, abertas.current + (aberta ? 1 : -1))
        if (!aberta) fechouEm.current = Date.now()
      },
    }),
    [delay, timeout],
  )
  return <Grupo.Provider value={valor}>{children}</Grupo.Provider>
}

const DISTANCIA = 8
const MARGEM = 8
const oposto: Record<TooltipPlacement, TooltipPlacement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
const entrada: Record<TooltipPlacement, { x?: number; y?: number }> = {
  top: { y: 4 },
  bottom: { y: -4 },
  left: { x: 4 },
  right: { x: -4 },
}

type Posicao = { lado: TooltipPlacement; left: number; top: number; seta: number }

/** Calcula onde a dica cabe: tenta o lado pedido, vira para o oposto se faltar espaço e prende nas margens da janela. */
function posicionar(ancora: DOMRect, largura: number, altura: number, pedido: TooltipPlacement): Posicao {
  const espaco: Record<TooltipPlacement, number> = {
    top: ancora.top,
    bottom: window.innerHeight - ancora.bottom,
    left: ancora.left,
    right: window.innerWidth - ancora.right,
  }
  const precisa = (pedido === 'top' || pedido === 'bottom' ? altura : largura) + DISTANCIA + MARGEM
  const lado = espaco[pedido] < precisa && espaco[oposto[pedido]] > espaco[pedido] ? oposto[pedido] : pedido
  const prender = (valor: number, minimo: number, maximo: number) => Math.min(Math.max(valor, minimo), Math.max(minimo, maximo))

  if (lado === 'top' || lado === 'bottom') {
    const centro = ancora.left + ancora.width / 2
    const left = prender(centro - largura / 2, MARGEM, window.innerWidth - largura - MARGEM)
    const top = lado === 'top' ? ancora.top - altura - DISTANCIA : ancora.bottom + DISTANCIA
    return { lado, left, top, seta: prender(centro - left, 12, largura - 12) }
  }
  const centro = ancora.top + ancora.height / 2
  const top = prender(centro - altura / 2, MARGEM, window.innerHeight - altura - MARGEM)
  const left = lado === 'left' ? ancora.left - largura - DISTANCIA : ancora.right + DISTANCIA
  return { lado, left, top, seta: prender(centro - top, 10, altura - 10) }
}

/** Dica curta sobre um controle. Abre no hover e no foco, fecha com Esc e nunca sai da tela. */
export function Tooltip({
  content,
  shortcut,
  placement = 'top',
  delay: atrasoProprio,
  open: controlado,
  defaultOpen = false,
  onOpenChange,
  disabled = false,
  className,
  children,
}: TooltipProps) {
  const id = useId()
  const reduzir = useReducedMotion()
  const [interno, setInterno] = useState(defaultOpen)
  const [posicao, setPosicao] = useState<Posicao | null>(null)
  const ancora = useRef<HTMLSpanElement>(null)
  const dica = useRef<HTMLDivElement>(null)
  const espera = useRef(0)
  const grupo = useContext(Grupo)
  const delay = atrasoProprio ?? grupo?.delay ?? 400
  const aberto = !disabled && (controlado ?? interno)

  useEffect(() => {
    if (!aberto || !grupo) return
    grupo.avisar(true)
    return () => grupo.avisar(false)
  }, [aberto, grupo])

  const mudar = useCallback(
    (valor: boolean, atraso = 0) => {
      window.clearTimeout(espera.current)
      const aplicar = () => {
        setInterno(valor)
        onOpenChange?.(valor)
      }
      if (atraso > 0) espera.current = window.setTimeout(aplicar, atraso)
      else aplicar()
    },
    [onOpenChange],
  )

  useEffect(() => () => window.clearTimeout(espera.current), [])

  useLayoutEffect(() => {
    if (!aberto) return
    const medir = () => {
      if (!ancora.current || !dica.current) return
      // O primeiro filho é o controle de verdade; o span em volta só escuta os eventos.
      const alvo = ancora.current.firstElementChild ?? ancora.current
      const caixa = alvo.getBoundingClientRect()
      // Controle rolado para fora da janela: a dica some junto, em vez de ficar presa na borda.
      const fora = caixa.bottom < 0 || caixa.top > window.innerHeight || caixa.right < 0 || caixa.left > window.innerWidth
      setPosicao(fora ? null : posicionar(caixa, dica.current.offsetWidth, dica.current.offsetHeight, placement))
    }
    medir()
    window.addEventListener('scroll', medir, true)
    window.addEventListener('resize', medir)
    return () => {
      window.removeEventListener('scroll', medir, true)
      window.removeEventListener('resize', medir)
    }
  }, [aberto, placement, content, shortcut])

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') mudar(false)
    }
    document.addEventListener('keydown', aoTeclar)
    return () => document.removeEventListener('keydown', aoTeclar)
  }, [aberto, mudar])

  const lado = posicao?.lado ?? placement
  const seta: CSSProperties =
    lado === 'top' || lado === 'bottom'
      ? { left: posicao?.seta, [lado === 'top' ? 'bottom' : 'top']: -4, marginLeft: -4, borderRadius: 1 }
      : { top: posicao?.seta, [lado === 'left' ? 'right' : 'left']: -4, marginTop: -4, borderRadius: 1 }

  return (
    <>
      <span
        ref={ancora}
        className="inline-flex"
        onMouseEnter={() => mudar(true, grupo?.aquecido() ? 0 : delay)}
        onMouseLeave={() => mudar(false, 80)}
        onFocus={() => mudar(true)}
        onBlur={() => mudar(false)}
      >
        {cloneElement(children, { 'aria-describedby': aberto ? id : undefined })}
      </span>
      {createPortal(
        <AnimatePresence>
          {aberto && (
            <div
              ref={dica}
              style={{ left: posicao?.left ?? 0, top: posicao?.top ?? 0, visibility: posicao ? 'visible' : 'hidden' }}
              className="ds fixed z-(--ds-z-tooltip) w-max bg-transparent"
              // A dica continua aberta com o ponteiro sobre ela.
              onMouseEnter={() => mudar(true)}
              onMouseLeave={() => mudar(false, 80)}
            >
              <motion.div
                id={id}
                role="tooltip"
                initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94, ...entrada[lado] }}
                animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, transition: transicao(0.12) }}
                transition={reduzir ? { duration: 0 } : molaSuave}
                className={cn(
                  'relative flex max-w-240 items-center gap-8 rounded-ds-xs bg-ds-contrast px-8 py-4 text-ds-pequeno font-medium text-ds-inverse shadow-ds-2',
                  className,
                )}
              >
                <span className="min-w-0">{content}</span>
                {shortcut && shortcut.length > 0 && (
                  <kbd className="inline-flex shrink-0 items-center gap-2 text-ds-pequeno">
                    {shortcut.map((tecla, indice) => (
                      <kbd key={`${tecla}-${indice}`} className="inline-flex h-16 min-w-16 items-center justify-center border border-ds-inverse/25 px-4 text-ds-inverse/80" style={{ borderRadius: 4 }}>
                        {tecla}
                      </kbd>
                    ))}
                  </kbd>
                )}
                <span aria-hidden="true" style={seta} className="absolute size-8 rotate-45 bg-ds-contrast" />
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  )
}

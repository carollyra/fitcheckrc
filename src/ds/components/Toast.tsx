import { Add, CloseCircle, Danger, InfoCircle, TickCircle } from 'iconsax-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from 'framer-motion'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaBrincalhona, molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { CAMADA } from './sobreposicao'

export type ToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type ToastPosition = 'bottom-right' | 'bottom-center' | 'top-right' | 'top-center'

export type ToastOptions = {
  title: ReactNode
  description?: ReactNode
  tone?: ToastTone
  /** Uma ação curta, como "Desfazer". Clicar nela fecha o toast. */
  action?: { label: string; onClick: () => void }
  /** Tempo na tela em ms. Zero ou `Infinity` mantém até a pessoa fechar. */
  duration?: number
}

const tons: Record<ToastTone, { cor: string; glifo: Glifo | null }> = {
  neutral: { cor: '', glifo: null },
  info: { cor: 'text-ds-info-fg', glifo: InfoCircle },
  success: { cor: 'text-ds-success-fg', glifo: TickCircle },
  warning: { cor: 'text-ds-warning-fg', glifo: Danger },
  danger: { cor: 'text-ds-danger-fg', glifo: CloseCircle },
}

export type ToastProps = Omit<ToastOptions, 'duration'> & {
  /** Com esta prop, aparece o botão de fechar. */
  onClose?: () => void
  className?: string
}

/** A peça visual do toast. No dia a dia, quem a desenha é o `ToastProvider`, a partir de `useToast()`. */
export function Toast({ title, description, tone = 'neutral', action, onClose, className }: ToastProps) {
  const tom = tons[tone]
  return (
    <div
      className={cn(
        'flex w-full items-start gap-12 rounded-ds-lg border border-ds-border bg-ds-surface-raised py-12 pr-12 pl-16 font-ds-sans text-ds-fg shadow-ds-3',
        className,
      )}
    >
      {tom.glifo && (
        <span className={cn('flex h-20 items-center', tom.cor)}>
          <Icon icon={tom.glifo} size={20} variant="Bold" />
        </span>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2 py-px">
        <p className="text-ds-footnote font-semibold text-ds-fg">{title}</p>
        {description && <p className="text-ds-footnote text-ds-fg-muted">{description}</p>}
      </div>
      {action && (
        <button
          type="button"
          onClick={action.onClick}
          className="ds-foco -my-4 flex h-28 shrink-0 cursor-pointer items-center rounded-ds-full px-10 text-ds-footnote font-medium text-ds-brand-fg transition-colors duration-200 ease-ds hover:bg-ds-brand-subtle active:bg-ds-brand-subtle-hover"
        >
          {action.label}
        </button>
      )}
      {onClose && (
        <button
          type="button"
          aria-label="Fechar notificação"
          onClick={onClose}
          className="ds-foco -my-4 flex size-28 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-fg-muted transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed"
        >
          <Icon icon={Add} size={24} className="rotate-45" />
        </button>
      )}
    </div>
  )
}

type Registro = ToastOptions & { id: number }
type ContextoToast = { toast: (opcoes: ToastOptions) => number; dismiss: (id?: number) => void }

const Contexto = createContext<ContextoToast | null>(null)

const posicoes: Record<ToastPosition, string> = {
  'bottom-right': 'right-0 bottom-0 flex-col',
  'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2 flex-col',
  'top-right': 'top-0 right-0 flex-col-reverse',
  'top-center': 'top-0 left-1/2 -translate-x-1/2 flex-col-reverse',
}

export type ToastProviderProps = {
  children: ReactNode
  position?: ToastPosition
  /** Quantos toasts ficam na pilha; os mais antigos saem primeiro. */
  limit?: number
  /** Duração padrão em ms, quando o toast não informa a sua. */
  duration?: number
  /** Nome da região para leitores de tela. */
  label?: string
}

/** Dono da pilha de toasts. Fica uma vez, perto da raiz do app. */
export function ToastProvider({ children, position = 'bottom-right', limit = 4, duration = 5000, label = 'Notificações' }: ToastProviderProps) {
  const [pilha, setPilha] = useState<Registro[]>([])
  const [pausado, setPausado] = useState(false)
  const proximo = useRef(0)

  const dismiss = useCallback((id?: number) => {
    setPilha((atual) => (id === undefined ? [] : atual.filter((item) => item.id !== id)))
  }, [])

  const toast = useCallback(
    (opcoes: ToastOptions) => {
      proximo.current += 1
      const id = proximo.current
      setPilha((atual) => [...atual, { ...opcoes, id }].slice(-limit))
      return id
    },
    [limit],
  )

  const valor = useMemo(() => ({ toast, dismiss }), [toast, dismiss])
  const emCima = position.startsWith('top')

  return (
    <Contexto.Provider value={valor}>
      {children}
      {createPortal(
        <div
          role="region"
          aria-label={label}
          aria-live="polite"
          aria-relevant="additions text"
          {...{ [CAMADA]: '' }}
          onMouseEnter={() => setPausado(true)}
          onMouseLeave={() => setPausado(false)}
          onFocus={() => setPausado(true)}
          onBlur={(evento) => {
            if (!evento.currentTarget.contains(evento.relatedTarget)) setPausado(false)
          }}
          style={{ maxWidth: 420 }}
          className={cn('pointer-events-none fixed z-(--ds-z-toast) flex w-full gap-8 p-16 font-ds-sans', posicoes[position])}
        >
          <AnimatePresence initial={false}>
            {pilha.map((item) => (
              <ItemDaPilha key={item.id} item={item} duracaoPadrao={duration} pausado={pausado} emCima={emCima} aoFechar={dismiss} />
            ))}
          </AnimatePresence>
        </div>,
        document.body,
      )}
    </Contexto.Provider>
  )
}

/** Quanto arrastar para o lado (px) ou com que velocidade (px/s) para o toast ir embora. */
const ARRASTE = { distancia: 96, velocidade: 500 }

type ItemProps = { item: Registro; duracaoPadrao: number; pausado: boolean; emCima: boolean; aoFechar: (id: number) => void }

function ItemDaPilha({ item, duracaoPadrao, pausado, emCima, aoFechar }: ItemProps) {
  const reduzir = useReducedMotion()
  const { id, duration = duracaoPadrao, action, ...visual } = item
  const restante = useRef(duration)
  const x = useMotionValue(0)
  const opacidade = useTransform(x, [-160, 0, 160], [0.2, 1, 0.2])

  useEffect(() => {
    if (pausado || !Number.isFinite(duration) || duration <= 0) return
    const inicio = Date.now()
    const espera = window.setTimeout(() => aoFechar(id), restante.current)
    return () => {
      window.clearTimeout(espera)
      restante.current = Math.max(restante.current - (Date.now() - inicio), 800)
    }
  }, [pausado, duration, id, aoFechar])

  const aoSoltar = (_: unknown, info: PanInfo) => {
    const passou = Math.abs(info.offset.x) > ARRASTE.distancia || Math.abs(info.velocity.x) > ARRASTE.velocidade
    if (!passou) {
      animate(x, 0, reduzir ? { duration: 0 } : molaBrincalhona)
      return
    }
    const sentido = info.offset.x >= 0 ? 1 : -1
    animate(x, sentido * 360, transicao(0.16)).then(() => aoFechar(id))
  }

  const deslocamento = emCima ? -24 : 24

  return (
    <motion.div
      layout={reduzir ? false : 'position'}
      role={item.tone === 'danger' ? 'alert' : undefined}
      initial={reduzir ? { opacity: 0 } : { opacity: 0, y: deslocamento, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: transicao(0.16) }}
      transition={reduzir ? transicao(0.12) : molaSuave}
      className="pointer-events-auto w-full"
    >
      <motion.div
        drag="x"
        dragMomentum={false}
        onDragEnd={aoSoltar}
        style={{ x, opacity: opacidade }}
        className="w-full cursor-grab touch-pan-y active:cursor-grabbing"
      >
        <Toast
          {...visual}
          action={
            action && {
              label: action.label,
              onClick: () => {
                action.onClick()
                aoFechar(id)
              },
            }
          }
          onClose={() => aoFechar(id)}
        />
      </motion.div>
    </motion.div>
  )
}

/** `toast()` empilha uma notificação e devolve o id; `dismiss(id)` fecha uma, `dismiss()` fecha todas. */
export function useToast() {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error('useToast precisa de um ToastProvider acima na árvore.')
  return contexto
}

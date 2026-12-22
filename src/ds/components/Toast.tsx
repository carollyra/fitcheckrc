import { Add, CloseCircle, Danger, InfoCircle, TickCircle } from 'iconsax-react'
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform, type PanInfo } from 'framer-motion'
import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { Spinner } from './Spinner'
import { CAMADA } from './sobreposicao'

export type ToastTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type ToastPosition = 'bottom-right' | 'bottom-center' | 'top-right' | 'top-center'
export type ToastId = string | number
export type ToastAction = { label: string; onClick: () => void }

export type ToastOptions = {
  /** Com um id que já está na tela, o toast é atualizado em vez de duplicado. */
  id?: ToastId
  title?: ReactNode
  description?: ReactNode
  tone?: ToastTone
  /** Troca o ícone do tom por um indicador de carregamento. */
  loading?: boolean
  /** Conteúdo livre, no lugar de título e descrição. */
  content?: ReactNode
  /** Uma ação curta, como "Desfazer". Clicar nela fecha o toast. */
  action?: ToastAction
  /** Mais de uma ação. A primeira é a de destaque. */
  actions?: ToastAction[]
  /** Tempo na tela em ms. Zero ou `Infinity` mantém até a pessoa fechar. */
  duration?: number
}

const tons: Record<ToastTone, { cor: string; glifo: Glifo | null }> = {
  neutral: { cor: '', glifo: null },
  info: { cor: 'text-ds-info-texto', glifo: InfoCircle },
  success: { cor: 'text-ds-sucesso-texto', glifo: TickCircle },
  warning: { cor: 'text-ds-alerta-texto', glifo: Danger },
  danger: { cor: 'text-ds-erro-texto', glifo: CloseCircle },
}

export type ToastProps = Omit<ToastOptions, 'duration' | 'id'> & {
  /** Com esta prop, aparece o botão de fechar. */
  onClose?: () => void
  className?: string
}

const botaoDeAcao =
  'ds-foco flex h-28 shrink-0 cursor-pointer items-center rounded-ds-full px-10 text-ds-legenda font-medium transition-colors duration-200 ease-ds'

/** A peça visual do toast. No dia a dia, quem a desenha é o `Toaster`, a partir de `toast()`. */
export function Toast({ title, description, tone = 'neutral', loading = false, content, action, actions, onClose, className }: ToastProps) {
  const tom = tons[tone]
  const lista = actions ?? (action ? [action] : [])
  const emLinha = lista.length === 1
  const botoes = lista.map((item, indice) => (
    <button
      key={item.label}
      type="button"
      onClick={item.onClick}
      className={cn(botaoDeAcao, indice === 0 ? 'text-ds-link hover:bg-ds-brand-tint active:bg-ds-brand-tint' : 'text-ds-subtle hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed')}
    >
      {item.label}
    </button>
  ))

  return (
    <div
      className={cn(
        'flex w-full items-start gap-12 rounded-ds-lg border border-ds-hairline bg-ds-elevated py-12 pr-12 pl-16 font-ds-sans text-ds-strong shadow-ds-3',
        className,
      )}
    >
      {loading ? (
        <span className="flex h-20 items-center text-ds-subtle">
          <Spinner size={16} />
        </span>
      ) : (
        tom.glifo && (
          <span className={cn('flex h-20 items-center', tom.cor)}>
            <Icon icon={tom.glifo} size={20} variant="Bold" />
          </span>
        )
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2 py-px">
        {content ?? (
          <>
            {title && <p className="text-ds-legenda font-semibold text-ds-strong">{title}</p>}
            {description && <p className={cn('text-ds-legenda', title ? 'text-ds-subtle' : 'text-ds-default')}>{description}</p>}
          </>
        )}
        {!emLinha && lista.length > 0 && <div className="-ml-10 flex flex-wrap gap-4 pt-6">{botoes}</div>}
      </div>
      {emLinha && <div className="-my-4 flex">{botoes}</div>}
      {onClose && (
        <button
          type="button"
          aria-label="Fechar notificação"
          onClick={onClose}
          className="ds-foco -my-4 flex size-28 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed"
        >
          <Icon icon={Add} size={24} className="rotate-45" />
        </button>
      )}
    </div>
  )
}

/* ---------- Pilha global: `toast()` funciona de qualquer lugar, sem hook nem contexto ---------- */

type Registro = ToastOptions & { id: ToastId; versao: number }

let pilha: Registro[] = []
let donos: symbol[] = []
let proximo = 0
const ouvintes = new Set<() => void>()

const avisar = () => ouvintes.forEach((ouvinte) => ouvinte())
const assinar = (ouvinte: () => void) => {
  ouvintes.add(ouvinte)
  return () => {
    ouvintes.delete(ouvinte)
  }
}

function empilhar(opcoes: ToastOptions): ToastId {
  proximo += 1
  const id = opcoes.id ?? `toast-${proximo}`
  const existente = pilha.find((item) => item.id === id)
  pilha = existente
    ? pilha.map((item) => (item.id === id ? { ...item, ...opcoes, id, versao: item.versao + 1 } : item))
    : [...pilha, { ...opcoes, id, versao: 0 }]
  avisar()
  return id
}

type Entrada = ReactNode | ToastOptions

const eOpcoes = (entrada: Entrada): entrada is ToastOptions =>
  typeof entrada === 'object' && entrada !== null && !Array.isArray(entrada) && !('$$typeof' in entrada) && !(Symbol.iterator in entrada)

const normalizar = (entrada: Entrada, extras?: ToastOptions): ToastOptions => (eOpcoes(entrada) ? { ...entrada, ...extras } : { title: entrada, ...extras })

const comTom = (tone: ToastTone) => (entrada: Entrada, extras?: ToastOptions) => empilhar({ ...normalizar(entrada, extras), tone })

type Etapa<Valor> = Entrada | ((valor: Valor) => Entrada)

export type ToastPromiseOptions<Dado> = {
  loading: Entrada
  success: Etapa<Dado>
  error: Etapa<unknown>
  id?: ToastId
}

function dismiss(id?: ToastId) {
  pilha = id === undefined ? [] : pilha.filter((item) => item.id !== id)
  avisar()
}

/** Troca partes de um toast que está na tela. Como função, recebe as opções atuais. */
function update(id: ToastId, mudanca: ToastOptions | ((atual: ToastOptions) => ToastOptions)) {
  const atual = pilha.find((item) => item.id === id)
  if (!atual) return
  empilhar({ ...(typeof mudanca === 'function' ? mudanca(atual) : mudanca), id })
}

/** Acompanha uma Promise: mostra o carregamento e troca o mesmo toast pelo resultado. Devolve a própria Promise. */
function promise<Dado>(tarefa: Promise<Dado> | (() => Promise<Dado>), etapas: ToastPromiseOptions<Dado>): Promise<Dado> {
  const emCurso = typeof tarefa === 'function' ? tarefa() : tarefa
  const id = empilhar({ ...normalizar(etapas.loading), id: etapas.id, loading: true, tone: 'neutral', duration: Infinity })
  const trocar = <Valor,>(etapa: Etapa<Valor>, valor: Valor, tone: ToastTone) => {
    const entrada = typeof etapa === 'function' ? etapa(valor) : etapa
    /* Se a pessoa já fechou o carregamento, o resultado volta a aparecer: ela precisa saber como terminou. */
    empilhar({ description: undefined, duration: undefined, ...normalizar(entrada), id, loading: false, tone })
  }
  emCurso.then(
    (dado) => trocar(etapas.success, dado, 'success'),
    (erro: unknown) => trocar(etapas.error, erro, 'danger'),
  )
  return emCurso
}

/**
 * Empilha uma notificação e devolve o id. Aceita só o título ou o objeto de opções.
 * Atalhos por tom: `toast.success`, `toast.error`, `toast.warning`, `toast.info`.
 */
export const toast = Object.assign((entrada: Entrada, extras?: ToastOptions) => empilhar(normalizar(entrada, extras)), {
  success: comTom('success'),
  error: comTom('danger'),
  warning: comTom('warning'),
  info: comTom('info'),
  promise,
  update,
  dismiss,
})

const posicoes: Record<ToastPosition, string> = {
  'bottom-right': 'right-0 bottom-0 flex-col',
  'bottom-center': 'bottom-0 left-1/2 -translate-x-1/2 flex-col',
  'top-right': 'top-0 right-0 flex-col-reverse',
  'top-center': 'top-0 left-1/2 -translate-x-1/2 flex-col-reverse',
}

export type ToasterProps = {
  position?: ToastPosition
  /** Quantos toasts ficam na pilha; os mais antigos saem primeiro. */
  limit?: number
  /** Duração padrão em ms, quando o toast não informa a sua. */
  duration?: number
  /** Nome da região para leitores de tela. */
  label?: string
}

const lerPilha = () => pilha
const lerDonos = () => donos

/** Desenha a pilha de toasts. Fica uma vez, perto da raiz do app; se houver mais de um montado, só o primeiro desenha. */
export function Toaster({ position = 'bottom-right', limit = 4, duration = 5000, label = 'Notificações' }: ToasterProps) {
  const [chave] = useState(() => Symbol('toaster'))
  const itens = useSyncExternalStore(assinar, lerPilha, lerPilha)
  const dono = useSyncExternalStore(assinar, lerDonos, lerDonos)[0] === chave
  const [pausado, setPausado] = useState(false)
  const regiao = useRef<HTMLDivElement>(null)
  /* Quem tinha o foco antes de ele entrar na pilha, para devolver quando o último toast focado fechar. */
  const anterior = useRef<HTMLElement | null>(null)

  useEffect(() => {
    donos = [...donos, chave]
    avisar()
    return () => {
      donos = donos.filter((item) => item !== chave)
      avisar()
    }
  }, [chave])

  const visiveis = itens.slice(-limit)
  const vazio = visiveis.length === 0
  /* Sem toasts, não há sobre o que pausar: o último pode ter saído de baixo do ponteiro sem avisar. */
  const [eraVazio, setEraVazio] = useState(vazio)
  if (eraVazio !== vazio) {
    setEraVazio(vazio)
    if (vazio) setPausado(false)
  }

  if (!dono || typeof document === 'undefined') return null

  const fecharPeloTeclado = (id: ToastId) => {
    const outros = Array.from(regiao.current?.querySelectorAll<HTMLElement>('[data-toast]') ?? []).filter((item) => item.dataset.toast !== String(id))
    const destino = outros[outros.length - 1] ?? anterior.current
    dismiss(id)
    if (destino?.isConnected) destino.focus({ preventScroll: true })
  }

  const emCima = position.startsWith('top')

  return createPortal(
    <div
      ref={regiao}
      role="region"
      aria-label={label}
      {...{ [CAMADA]: '' }}
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={(evento) => {
        const veioDe = evento.relatedTarget
        if (veioDe instanceof HTMLElement && !evento.currentTarget.contains(veioDe)) anterior.current = veioDe
        setPausado(true)
      }}
      onBlur={(evento) => {
        if (!evento.currentTarget.contains(evento.relatedTarget)) setPausado(false)
      }}
      style={{ maxWidth: 420 }}
      className={cn('ds pointer-events-none fixed z-(--ds-z-toast) flex w-full gap-8 bg-transparent p-16', posicoes[position])}
    >
      <AnimatePresence initial={false}>
        {visiveis.map((item) => (
          <ItemDaPilha key={item.id} item={item} duracaoPadrao={duration} pausado={pausado} emCima={emCima} aoFechar={dismiss} aoFecharPeloTeclado={fecharPeloTeclado} />
        ))}
      </AnimatePresence>
    </div>,
    document.body,
  )
}

/** Quanto arrastar para o lado (px) ou com que velocidade (px/s) para o toast ir embora. */
const ARRASTE = { distancia: 96, velocidade: 500 }

type ItemProps = {
  item: Registro
  duracaoPadrao: number
  pausado: boolean
  emCima: boolean
  aoFechar: (id: ToastId) => void
  aoFecharPeloTeclado: (id: ToastId) => void
}

function ItemDaPilha({ item, duracaoPadrao, pausado, emCima, aoFechar, aoFecharPeloTeclado }: ItemProps) {
  const reduzir = useReducedMotion()
  const { id, versao, duration = duracaoPadrao, action, actions, ...visual } = item
  const restante = useRef(duration)
  const contado = useRef(versao)
  const x = useMotionValue(0)
  const opacidade = useTransform(x, [-160, 0, 160], [0.2, 1, 0.2])

  useEffect(() => {
    /* Uma atualização do conteúdo recomeça a contagem. */
    if (contado.current !== versao) {
      contado.current = versao
      restante.current = duration
    }
    if (pausado || !Number.isFinite(duration) || duration <= 0) return
    const inicio = Date.now()
    const espera = window.setTimeout(() => aoFechar(id), restante.current)
    return () => {
      window.clearTimeout(espera)
      restante.current = Math.max(restante.current - (Date.now() - inicio), 800)
    }
  }, [pausado, duration, versao, id, aoFechar])

  const aoSoltar = (_: unknown, info: PanInfo) => {
    const passou = Math.abs(info.offset.x) > ARRASTE.distancia || Math.abs(info.velocity.x) > ARRASTE.velocidade
    if (!passou) {
      animate(x, 0, reduzir ? { duration: 0 } : molaSuave)
      return
    }
    const sentido = info.offset.x >= 0 ? 1 : -1
    animate(x, sentido * 360, transicao(0.16)).then(() => aoFechar(id))
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key !== 'Escape') return
    /* O Esc fecha só este toast: um diálogo aberto por baixo continua aberto. */
    evento.stopPropagation()
    evento.nativeEvent.stopImmediatePropagation()
    aoFecharPeloTeclado(id)
  }

  const fechandoAoAgir = (lista: ToastAction[]) =>
    lista.map((acao) => ({
      label: acao.label,
      onClick: () => {
        acao.onClick()
        aoFechar(id)
      },
    }))

  const deslocamento = emCima ? -24 : 24
  const erro = item.tone === 'danger'

  return (
    <motion.div
      layout={reduzir ? false : 'position'}
      data-toast={id}
      role={erro ? 'alert' : 'status'}
      aria-live={erro ? 'assertive' : 'polite'}
      aria-atomic="true"
      tabIndex={0}
      onKeyDown={aoTeclar}
      initial={reduzir ? { opacity: 0 } : { opacity: 0, y: deslocamento, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: transicao(0.16) }}
      transition={reduzir ? transicao(0.12) : molaSuave}
      className="ds-foco pointer-events-auto w-full rounded-ds-lg"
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
          actions={actions ? fechandoAoAgir(actions) : action ? fechandoAoAgir([action]) : undefined}
          onClose={() => aoFechar(id)}
        />
      </motion.div>
    </motion.div>
  )
}

export type ToastProviderProps = ToasterProps & { children: ReactNode }

/** @deprecated Use `<Toaster />` ao lado do app e chame `toast()` direto. */
export function ToastProvider({ children, ...resto }: ToastProviderProps) {
  return (
    <>
      {children}
      <Toaster {...resto} />
    </>
  )
}

const acesso = { toast, dismiss }

/** @deprecated `toast()` não precisa mais de hook: importe e chame. */
export function useToast() {
  return acesso
}

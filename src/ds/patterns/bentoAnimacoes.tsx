import { AnimatePresence, motion, useInView, useReducedMotion, type Transition } from 'framer-motion'
import { createContext, useContext, useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '../../lib/cn'
import { MedidorFita, type MedidorFitaSize } from '../components/MedidorFita'
import { TagEtiqueta, type TagEtiquetaSize, type TagEtiquetaState } from '../components/TagEtiqueta'
import { molaBrincalhona, molaSuave } from '../tokens/motion'

type EstadoDaCelula = { ativa: boolean; hover: boolean }

const ContextoCelula = createContext<EstadoDaCelula | null>(null)

/** Usado pela `CelulaBento` para avisar a microanimação de dentro dela se está na tela e se o mouse está em cima. */
export function EstadoCelulaBento({ ativa, hover, children }: EstadoDaCelula & { children: ReactNode }) {
  return <ContextoCelula.Provider value={{ ativa, hover }}>{children}</ContextoCelula.Provider>
}

/**
 * O loop só roda com a peça na tela e sem a preferência por menos movimento.
 * Dentro de uma célula quem manda é a célula; solta, a peça observa a si mesma.
 */
function useCelula(alvo: RefObject<Element | null>) {
  const celula = useContext(ContextoCelula)
  const reduzir = useReducedMotion()
  const naTela = useInView(alvo, { amount: 0.3 })
  return { rodando: !reduzir && (celula ? celula.ativa : naTela), hover: celula?.hover ?? false }
}

const ALTURAS = [0.42, 0.68, 0.5, 0.86, 0.6, 1, 0.76, 0.54, 0.9]

export type BarrasSubindoProps = {
  /** Quantidade de barras, de 3 a 9. */
  bars?: number
  className?: string
}

/** Barras que sobem e descem em onda. No hover, arrumam-se em escada. */
export function BarrasSubindo({ bars = 7, className }: BarrasSubindoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const total = Math.min(9, Math.max(3, bars))

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex h-full min-h-64 w-full items-end gap-6', className)}>
      {ALTURAS.slice(0, total).map((altura, indice) => {
        const escada = 0.3 + (0.7 * indice) / (total - 1)
        const baixa = Math.max(0.18, altura - 0.3)
        return (
          <motion.span
            key={indice}
            className={cn('h-full flex-1 rounded-ds-xs', indice === total - 1 ? 'bg-ds-brand' : 'bg-ds-brand/25')}
            style={{ originY: 1 }}
            initial={false}
            animate={{ scaleY: hover ? escada : rodando ? [altura, baixa, altura] : altura }}
            transition={
              hover || !rodando
                ? { ...molaBrincalhona, delay: hover ? indice * 0.03 : 0 }
                : { duration: 2.8, ease: 'easeInOut', repeat: Infinity, delay: indice * 0.18 }
            }
          />
        )
      })}
    </div>
  )
}

export type EtiquetasBalancandoProps = {
  /** Duas ou três palavras-chave curtas. */
  labels?: string[]
  size?: TagEtiquetaSize
  className?: string
}

const ESTADOS: TagEtiquetaState[] = ['acesa', 'apagada', 'faltando']

/** Etiquetas penduradas num fio, balançando de leve. No hover, todas acendem e o balanço cresce. */
export function EtiquetasBalancando({ labels = ['Figma', 'Pesquisa', 'SQL'], size = 'md', className }: EtiquetasBalancandoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const amplitude = hover ? 7 : 2.5

  return (
    <div ref={raiz} aria-hidden="true" className={cn('@container relative flex w-full justify-center', className)}>
      {/* O fio passa pelo nó dos cordões e segue até as beiradas da célula. */}
      <span className="absolute h-px bg-ds-fg-subtle" style={{ top: 3, left: -48, right: -48 }} />
      <div className="flex max-w-full items-start justify-center gap-16">
        {labels.slice(0, 3).map((palavra, indice) => (
          <motion.span
            key={palavra}
            // A terceira etiqueta só entra quando há largura para as três.
            className={indice === 2 ? 'hidden @min-[290px]:flex' : 'flex'}
            style={{ transformOrigin: '13px 3px' }}
            initial={false}
            animate={{ rotate: rodando ? [-amplitude, amplitude, -amplitude] : 0 }}
            transition={
              rodando ? { duration: (hover ? 1.4 : 3.4) + indice * 0.5, ease: 'easeInOut', repeat: Infinity, delay: indice * -0.9 } : molaSuave
            }
          >
            <TagEtiqueta cord size={size} state={hover ? 'acesa' : ESTADOS[indice % ESTADOS.length]}>
              {palavra}
            </TagEtiqueta>
          </motion.span>
        ))}
      </div>
    </div>
  )
}

export type FitaMedindoProps = {
  /** Valores em que a fita para, em sequência. */
  values?: number[]
  /** Tempo parado em cada valor, em ms. */
  interval?: number
  size?: MedidorFitaSize
  className?: string
}

/** Fita métrica que desliza de uma medida a outra. No hover, vai até a maior e fica. */
export function FitaMedindo({ values = [62, 88, 47, 94, 76], interval = 2400, size = 'sm', className }: FitaMedindoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const [indice, setIndice] = useState(0)

  useEffect(() => {
    if (!rodando || hover || values.length < 2) return
    const relogio = window.setInterval(() => setIndice((atual) => (atual + 1) % values.length), interval)
    return () => window.clearInterval(relogio)
  }, [rodando, hover, values.length, interval])

  const valor = hover ? Math.max(...values) : (values[indice % values.length] ?? 0)

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex w-full justify-center', className)}>
      <MedidorFita value={valor} size={size} fullWidth />
    </div>
  )
}

const CAMINHO = 'M12 62 C 52 8, 84 8, 120 44 S 188 88, 228 30'

export type CosturaDesenhandoProps = { className?: string }

/** Uma linha de costura que se desenha ponto a ponto, com a agulha na frente. No hover, a linha ganha a cor da marca. */
export function CosturaDesenhando({ className }: CosturaDesenhandoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const mascara = useId()
  const ciclo: Transition = { duration: 4.6, ease: 'easeInOut', times: [0, 0.72, 0.9, 1], repeat: Infinity }

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex h-full min-h-64 w-full items-center', className)}>
      <svg viewBox="0 0 240 96" fill="none" className="h-auto w-full overflow-visible">
        <defs>
          <mask id={mascara} maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="96">
            <motion.path
              d={CAMINHO}
              stroke="#fff"
              strokeWidth={8}
              strokeLinecap="round"
              initial={false}
              animate={{ pathLength: rodando ? [0, 1, 1, 1] : 1 }}
              transition={rodando ? ciclo : { duration: 0 }}
            />
          </mask>
        </defs>
        {/* Trilho apagado: por onde a costura vai passar. */}
        <path d={CAMINHO} strokeWidth={1} className="stroke-ds-border" />
        <motion.g initial={false} animate={{ opacity: rodando ? [1, 1, 1, 0] : 1 }} transition={rodando ? ciclo : { duration: 0 }}>
          <path
            d={CAMINHO}
            mask={`url(#${mascara})`}
            strokeWidth={2}
            strokeLinecap="round"
            strokeDasharray="7 6"
            className={cn('transition-colors duration-300 ease-ds', hover ? 'stroke-ds-brand' : 'stroke-ds-fg-secondary')}
          />
          {rodando && (
            <motion.g
              style={{ offsetPath: `path('${CAMINHO}')`, offsetRotate: 'auto' }}
              initial={false}
              animate={{ offsetDistance: ['0%', '100%', '100%', '100%'] }}
              transition={ciclo}
            >
              <path d="M-3 0h24" strokeWidth={1.75} strokeLinecap="round" className="stroke-ds-fg" />
              <circle cx="1" cy="0" r="1.6" className="fill-ds-surface stroke-ds-fg" strokeWidth={1} />
            </motion.g>
          )}
        </motion.g>
        <circle cx="12" cy="62" r="3.5" className={cn('transition-colors duration-300 ease-ds', hover ? 'fill-ds-brand' : 'fill-ds-fg-secondary')} />
      </svg>
    </div>
  )
}

export type TrocaDeDiff = { before: string; after: string; rest: string }

export type DiffTrocandoProps = {
  /** Trocas mostradas em sequência: o começo da frase muda, o resto fica. */
  swaps?: TrocaDeDiff[]
  /** Tempo de cada passo, em ms. */
  interval?: number
  className?: string
}

const TROCAS: TrocaDeDiff[] = [
  { before: 'Mexi com', after: 'Analisei', rest: 'dados de vendas em SQL' },
  { before: 'Cuidei do', after: 'Mantive o', rest: 'design system do app' },
  { before: 'Fiz', after: 'Conduzi', rest: 'entrevistas com clientes' },
]

/** Palavras de uma linha do currículo sendo trocadas: a antiga é riscada e a nova entra. No hover, a troca fica à mostra. */
export function DiffTrocando({ swaps = TROCAS, interval = 1700, className }: DiffTrocandoProps) {
  const raiz = useRef<HTMLParagraphElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const [passo, setPasso] = useState(1)

  useEffect(() => {
    if (!rodando || hover || swaps.length === 0) return
    const relogio = window.setInterval(() => setPasso((atual) => atual + 1), interval)
    return () => window.clearInterval(relogio)
  }, [rodando, hover, swaps.length, interval])

  const troca = swaps[Math.floor(passo / 2) % swaps.length]
  if (!troca) return null
  const trocada = hover || !rodando || passo % 2 === 1

  return (
    <p ref={raiz} aria-hidden="true" className={cn('min-h-40 text-ds-subheadline text-ds-fg', className)}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={troca.before}
          className="inline"
          initial={rodando ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          exit={rodando ? { opacity: 0 } : undefined}
          transition={{ duration: 0.2 }}
        >
          <span
            className={cn(
              'decoration-ds-danger-solid transition-colors duration-300 ease-ds',
              trocada ? 'text-ds-fg-subtle line-through' : 'text-ds-fg',
            )}
          >
            {troca.before}
          </span>{' '}
          {trocada && (
            <motion.span
              className="inline-block rounded-ds-xs bg-ds-success-bg px-4 font-medium text-ds-success-fg"
              initial={rodando ? { opacity: 0, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={molaSuave}
            >
              {troca.after}
            </motion.span>
          )}{' '}
          {troca.rest}
        </motion.span>
      </AnimatePresence>
    </p>
  )
}

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '../../lib/cn'
import { MedidorFita, type MedidorFitaSize } from '../components/MedidorFita'
import { TagEtiqueta, type TagEtiquetaSize } from '../components/TagEtiqueta'
import { molaSuave } from '../tokens/motion'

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

/** Conta passos de 0 a `total - 1` em loop enquanto `ligado`. */
function usePassos(total: number, intervalo: number, ligado: boolean) {
  const [passo, setPasso] = useState(0)
  useEffect(() => {
    if (!ligado || total < 2) return
    const relogio = window.setInterval(() => setPasso((atual) => (atual + 1) % total), intervalo)
    return () => window.clearInterval(relogio)
  }, [ligado, total, intervalo])
  return passo
}

const numero = (posicao: number) => String(posicao).padStart(2, '0')

const ALTURAS = [0.34, 0.52, 0.44, 0.66, 0.58, 0.8, 0.7, 0.88]

export type BarrasSubindoProps = {
  /** Quantidade de barras, de 3 a 9. */
  bars?: number
  /** Nota mostrada em mono sobre a última barra. */
  value?: number
  className?: string
}

/** Barras neutras que sobem em sequência; a última, em espectro, é a nota. No hover, ficam no topo. */
export function BarrasSubindo({ bars = 7, value = 88, className }: BarrasSubindoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const total = Math.min(9, Math.max(3, bars))
  // A última barra é a nota e fica sempre no topo; as outras ocupam no máximo 84% da altura.
  const anteriores = ALTURAS.slice(0, total - 1)
  const alturas = [...anteriores.map((altura) => (altura / Math.max(...anteriores)) * 0.84), 1]
  const ciclo = rodando && !hover

  const noCiclo = { duration: 4.2, times: [0, 0.22, 0.9, 1], ease: [0.22, 1, 0.36, 1] as const, repeat: Infinity }

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex h-full min-h-76 w-full flex-col gap-4', className)}>
      <motion.span
        className="self-end font-ds-mono text-ds-caption1 font-medium text-ds-fg"
        initial={false}
        animate={{ opacity: ciclo ? [0, 1, 1, 0] : 1 }}
        transition={ciclo ? { ...noCiclo, delay: (total - 1) * 0.09 } : { duration: 0.2 }}
      >
        {value}
      </motion.span>
      <div className="relative flex min-h-0 flex-1 items-end gap-6 border-b border-ds-border-strong">
        {/* Linhas de referência atrás das barras. */}
        <span className="ds-costura absolute inset-x-0 top-0" />
        <span className="ds-costura absolute inset-x-0 top-1/2" />
        {alturas.map((altura, indice) => (
          <motion.span
            key={indice}
            className={cn('relative h-full flex-1 rounded-t-ds-xs', indice === total - 1 ? 'bg-ds-espectro-diagonal' : 'bg-ds-border-strong')}
            style={{ originY: 1 }}
            initial={false}
            animate={{ scaleY: ciclo ? [0.06, altura, altura, 0.06] : altura }}
            transition={ciclo ? { ...noCiclo, delay: indice * 0.09 } : { ...molaSuave, delay: indice * 0.02 }}
          />
        ))}
      </div>
    </div>
  )
}

export type TagEntrando = { label: string; /** Adicionada pelo Fitcheck: entra com o contorno em espectro. */ added?: boolean }

export type TagsEntrandoProps = {
  /** Palavras da vaga, na ordem em que entram. */
  tags?: TagEntrando[]
  /** Tempo entre uma tag e a próxima, em ms. */
  interval?: number
  size?: TagEtiquetaSize
  className?: string
}

const TAGS: TagEntrando[] = [
  { label: 'Figma' },
  { label: 'Pesquisa' },
  { label: 'SQL' },
  { label: 'Métricas', added: true },
  { label: 'Testes A/B', added: true },
]

/** Tags entrando uma a uma, com o contador em mono acompanhando. No hover, todas ficam à mostra. */
export function TagsEntrando({ tags = TAGS, interval = 700, size = 'md', className }: TagsEntrandoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  // Depois da última tag o conjunto fica dois passos parado antes de recomeçar.
  const passo = usePassos(tags.length + 3, interval, rodando && !hover)
  const visiveis = rodando && !hover ? Math.min(passo, tags.length) : tags.length

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex w-full flex-col gap-12', className)}>
      <p className="ds-rotulo">
        Palavras da vaga ·{' '}
        <span className="text-ds-fg">
          {visiveis}/{tags.length}
        </span>
      </p>
      <div className="flex flex-wrap gap-8">
        {tags.map((tag, indice) => {
          const dentro = indice < visiveis
          return (
            <motion.span
              key={tag.label}
              className="flex"
              initial={false}
              animate={{ opacity: dentro ? 1 : 0, y: dentro ? 0 : 6, scale: dentro ? 1 : 0.96 }}
              transition={rodando ? molaSuave : { duration: 0 }}
            >
              <TagEtiqueta size={size} state={tag.added ? 'sugerida' : 'acesa'}>
                {tag.label}
              </TagEtiqueta>
            </motion.span>
          )
        })}
      </div>
    </div>
  )
}

export type ReguaMedindoProps = {
  /** Valores em que o ponteiro para, em sequência. */
  values?: number[]
  /** Tempo parado em cada valor, em ms. */
  interval?: number
  size?: MedidorFitaSize
  className?: string
}

/** Régua cujo ponteiro vai de uma medida a outra. No hover, vai até a maior e fica. */
export function ReguaMedindo({ values = [62, 88, 47, 94, 76], interval = 2400, size = 'sm', className }: ReguaMedindoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const passo = usePassos(values.length, interval, rodando && !hover)
  const valor = hover ? Math.max(...values) : (values[passo % values.length] ?? 0)

  return (
    <div ref={raiz} aria-hidden="true" className={cn('flex w-full justify-center', className)}>
      <MedidorFita value={valor} size={size} fullWidth />
    </div>
  )
}

export type FeixeLendoProps = {
  /** Largura de cada linha do documento, de 0 a 1. */
  lines?: number[]
  /** Posições (a partir de 0) das linhas que o Fitcheck reescreveu. */
  rewritten?: number[]
  /** Tempo de leitura de cada linha, em ms. */
  interval?: number
  className?: string
}

/** Feixe de leitura descendo pelas linhas de um documento; as reescritas ficam marcadas em espectro. No hover, a leitura fica completa. */
export function FeixeLendo({ lines = [0.92, 0.74, 0.86, 0.6, 0.8], rewritten = [1, 3], interval = 520, className }: FeixeLendoProps) {
  const raiz = useRef<HTMLDivElement>(null)
  const { rodando, hover } = useCelula(raiz)
  const ciclo = rodando && !hover
  // Duas pausas no fim, com tudo lido, antes de o feixe voltar ao topo.
  const passo = usePassos(lines.length + 3, interval, ciclo)
  const lidas = ciclo ? Math.min(passo, lines.length) : lines.length

  return (
    <div ref={raiz} aria-hidden="true" className={cn('relative flex w-full flex-col gap-10', className)}>
      {lines.map((largura, indice) => {
        const lida = indice < lidas
        const reescrita = rewritten.includes(indice)
        return (
          <div key={indice} className="flex items-center gap-10">
            <span className={cn('font-ds-mono text-ds-caption2 transition-colors duration-200 ease-ds', lida ? 'text-ds-fg-muted' : 'text-ds-fg-disabled')}>
              {numero(indice + 1)}
            </span>
            <span className="relative h-8 flex-1">
              <span
                className={cn(
                  'absolute inset-y-0 left-0 rounded-ds-full transition-colors duration-300 ease-ds',
                  lida && !reescrita ? 'bg-ds-border-strong' : 'bg-ds-border',
                )}
                style={{ width: `${largura * 100}%` }}
              />
              {reescrita && (
                <span
                  className={cn(
                    'absolute inset-y-0 left-0 rounded-ds-full bg-ds-espectro transition-opacity duration-300 ease-ds',
                    lida ? 'opacity-100' : 'opacity-0',
                  )}
                  style={{ width: `${largura * 100}%` }}
                />
              )}
            </span>
          </div>
        )
      })}
      <AnimatePresence>
        {ciclo && passo <= lines.length && (
          <motion.span
            key="feixe"
            className="pointer-events-none absolute -inset-x-4 h-px bg-ds-espectro"
            initial={{ top: '0%', opacity: 0 }}
            animate={{ top: `${(lidas / lines.length) * 100}%`, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ top: { duration: interval / 1000, ease: 'linear' }, opacity: { duration: 0.2 } }}
          >
            <span className="absolute inset-x-0 -top-2 h-4 bg-ds-espectro opacity-60 blur-ds-sm" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}

export type TrocaDeDiff = { before: string; after: string; rest: string }

export type DiffReescrevendoProps = {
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

/** Uma linha do currículo sendo reescrita: o trecho antigo é riscado e o novo entra marcado em espectro. No hover, a troca fica à mostra. */
export function DiffReescrevendo({ swaps = TROCAS, interval = 1700, className }: DiffReescrevendoProps) {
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
            className={cn('decoration-ds-fg-subtle transition-colors duration-300 ease-ds', trocada ? 'text-ds-fg-subtle line-through' : 'text-ds-fg')}
          >
            {troca.before}
          </span>{' '}
          {trocada && (
            <motion.span
              className="ds-espectro-trecho inline-block px-4 font-medium text-ds-fg"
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

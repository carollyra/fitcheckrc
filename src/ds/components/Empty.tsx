import { Copy, TickCircle } from 'iconsax-react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curvaVaiEVolta, molaSuave } from '../tokens/motion'
import { Icon } from './Icon'

export type EmptyVariant = 'no-data' | 'no-results' | 'error'
export type EmptySize = 'sm' | 'base' | 'lg'

const tamanhos: Record<EmptySize, { caixa: string; desenho: number; titulo: string; texto: string; vao: string }> = {
  sm: { caixa: 'gap-12 px-16 py-24', desenho: 80, titulo: 'text-ds-legenda font-semibold', texto: 'text-ds-legenda', vao: 'mt-4' },
  base: { caixa: 'gap-16 px-24 py-40', desenho: 120, titulo: 'text-ds-texto-grande font-semibold', texto: 'text-ds-legenda', vao: 'mt-8' },
  lg: { caixa: 'gap-20 px-24 py-64', desenho: 160, titulo: 'text-ds-titulo-card', texto: 'text-ds-corpo', vao: 'mt-12' },
}

export type EmptyProps = {
  /** Escolhe a ilustração: nada ainda, busca sem resultado ou erro. */
  variant?: EmptyVariant
  size?: EmptySize
  title: ReactNode
  description?: ReactNode
  /** Texto de uma linha em caixa copiável: um link de exemplo, um comando. */
  commandLine?: string
  /** Nome do que está na caixa, para o botão de copiar: "Copiar link de exemplo". */
  commandLabel?: string
  /** Conteúdo livre entre o texto e as ações, como um campo. */
  children?: ReactNode
  /** Botões embaixo de tudo. A ação principal vem por último. */
  actions?: ReactNode
  /** Troca a ilustração padrão. `null` tira a ilustração. */
  illustration?: ReactNode
  /** Nível do título, conforme o lugar na página. */
  titleAs?: 'h2' | 'h3' | 'h4'
  className?: string
}

const traco = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const tracejado = { ...traco, strokeDasharray: '3 3' } as const
const fraco = { ...traco, strokeOpacity: 0.45 } as const

/* Cada desenho tem um único detalhe em vinho, que reage ao hover do bloco inteiro: o pai troca de "parado" para "vivo". */
const varredura: Variants = { parado: { y: 0 }, vivo: { y: [0, 40, 0], transition: { duration: 1.6, ease: curvaVaiEVolta } } }
const procura: Variants = { parado: { x: 0, y: 0 }, vivo: { x: -18, y: -10, transition: molaSuave } }
const pulso: Variants = { parado: { x: 0, opacity: 1 }, vivo: { x: [0, 10, 10, 0], opacity: [1, 1, 0, 1], transition: { duration: 1.2, ease: curvaVaiEVolta } } }

const DETALHE = 'var(--ds-link)'

/** Documento vazio em moldura tracejada, com marcas de registro e o feixe de leitura parado na primeira linha. */
function DocumentoVazio() {
  return (
    <>
      <path {...fraco} d="M26 14v-6M20 20h6M94 14v-6M100 20h-6M26 86v6M20 80h6M94 86v6M100 80h-6" />
      <path {...tracejado} d="M40 16h28l12 12v56H40Z" />
      <path {...traco} d="M68 16v12h12" />
      <motion.path variants={varredura} fill="none" stroke={DETALHE} strokeWidth="2" strokeLinecap="round" d="M32 38h56" />
    </>
  )
}

/** Linhas de uma lista sem nenhuma correspondência, com a lupa passando por cima. */
function BuscaSemMatch() {
  return (
    <>
      <path {...fraco} d="M16 20h6M16 40h6M16 60h6M16 80h6" />
      <path {...tracejado} d="M30 20h62M30 40h40M30 60h52M30 80h32" />
      <motion.g variants={procura}>
        <circle cx="76" cy="52" r="17" fill="var(--ds-tint)" fillOpacity="0.7" stroke={DETALHE} strokeWidth="2" />
        <path {...traco} strokeWidth="2" d="m88.5 64.5 11 11" />
      </motion.g>
    </>
  )
}

/** Dois pontos de uma conexão interrompida: o sinal sai de um lado e não chega ao outro. */
function ConexaoInterrompida() {
  return (
    <>
      <rect {...traco} x="6" y="34" width="32" height="32" rx="8" />
      <circle cx="22" cy="50" r="3" fill="currentColor" />
      <rect {...tracejado} x="82" y="34" width="32" height="32" rx="8" />
      <path {...traco} d="M38 50h16" />
      <path {...tracejado} d="M68 50h14" />
      <path {...traco} d="m55 38 5 24M60 38l5 24" />
      <path {...fraco} d="M50 22h20M50 78h20" />
      <motion.path variants={pulso} fill="none" stroke={DETALHE} strokeWidth="2.5" strokeLinecap="round" d="M38 50h8" />
    </>
  )
}

const desenhos: Record<EmptyVariant, () => ReactNode> = {
  'no-data': DocumentoVazio,
  'no-results': BuscaSemMatch,
  error: ConexaoInterrompida,
}

function CaixaCopiavel({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [copiado, setCopiado] = useState(false)
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(texto)
    } catch {
      return
    }
    setCopiado(true)
    window.clearTimeout(espera.current)
    espera.current = window.setTimeout(() => setCopiado(false), 1600)
  }

  return (
    <div className="flex h-40 w-full max-w-[440px] items-center gap-4 rounded-ds-sm border border-ds-hairline bg-ds-recessed pr-4 pl-12 text-left">
      <code className="min-w-0 flex-1 truncate text-ds-legenda text-ds-default [font-family:ui-monospace,monospace]">{texto}</code>
      <button
        type="button"
        onClick={copiar}
        aria-label={copiado ? 'Copiado' : rotulo}
        className="ds-foco flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-xs text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed"
      >
        <Icon icon={copiado ? TickCircle : Copy} size={16} className={copiado ? 'text-ds-sucesso-texto' : undefined} />
      </button>
      <span aria-live="polite" className="sr-only">
        {copiado ? 'Copiado' : ''}
      </span>
    </div>
  )
}

/** Estado vazio: explica por que não há nada ali e aponta o próximo passo. */
export function Empty({
  variant = 'no-data',
  size = 'base',
  title,
  description,
  commandLine,
  commandLabel = 'Copiar',
  children,
  actions,
  illustration,
  titleAs: Titulo = 'h3',
  className,
}: EmptyProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const Desenho = desenhos[variant]

  return (
    <motion.div
      initial="parado"
      whileHover={reduzir ? undefined : 'vivo'}
      className={cn('flex w-full flex-col items-center text-center font-ds-sans text-ds-strong', medida.caixa, className)}
    >
      {illustration === undefined ? (
        <svg aria-hidden="true" viewBox="0 0 120 100" width={medida.desenho} height={(medida.desenho * 100) / 120} className="shrink-0 overflow-visible text-ds-subtle">
          <Desenho />
        </svg>
      ) : (
        illustration
      )}
      <div style={{ maxWidth: 440 }} className="flex flex-col items-center gap-6">
        <Titulo className={cn('text-ds-strong', medida.titulo)}>{title}</Titulo>
        {description && <p className={cn('text-ds-subtle', medida.texto)}>{description}</p>}
      </div>
      {commandLine && <CaixaCopiavel texto={commandLine} rotulo={commandLabel} />}
      {children && <div className="flex w-full max-w-[440px] flex-col gap-8 text-left">{children}</div>}
      {actions && <div className={cn('flex flex-wrap items-center justify-center gap-8', medida.vao)}>{actions}</div>}
    </motion.div>
  )
}

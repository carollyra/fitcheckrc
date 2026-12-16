import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona, molaSuave } from '../tokens/motion'

export type EmptyStateVariant = 'no-data' | 'no-results' | 'error'
export type EmptyStateSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<EmptyStateSize, { caixa: string; desenho: number; titulo: string; texto: string; vao: string }> = {
  sm: { caixa: 'gap-12 px-16 py-24', desenho: 80, titulo: 'text-ds-subheadline font-semibold', texto: 'text-ds-footnote', vao: 'mt-4' },
  md: { caixa: 'gap-16 px-24 py-40', desenho: 120, titulo: 'text-ds-title3', texto: 'text-ds-subheadline', vao: 'mt-8' },
  lg: { caixa: 'gap-20 px-24 py-64', desenho: 160, titulo: 'text-ds-title1', texto: 'text-ds-body', vao: 'mt-12' },
}

export type EmptyStateProps = {
  /** Escolhe a ilustração: nada ainda, busca sem resultado ou erro. */
  variant?: EmptyStateVariant
  size?: EmptyStateSize
  title: ReactNode
  description?: ReactNode
  /** Botões embaixo do texto. A ação principal vem primeiro. */
  actions?: ReactNode
  /** Troca a ilustração padrão. */
  illustration?: ReactNode
  /** Nível do título, conforme o lugar na página. */
  titleAs?: 'h2' | 'h3' | 'h4'
  className?: string
}

const traco = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
const fio = { ...traco, strokeDasharray: '3 3' } as const

/* Cada desenho reage ao hover do bloco inteiro: o pai troca de "parado" para "vivo". */
const balanco: Variants = { parado: { rotate: 0 }, vivo: { rotate: [0, -5, 4, -2, 0], transition: { duration: 1.1, ease: 'easeInOut' } } }
const pendulo: Variants = { parado: { rotate: 0 }, vivo: { rotate: [0, 14, -10, 5, 0], transition: { duration: 1.3, ease: 'easeInOut' } } }
const procura: Variants = { parado: { x: 0, y: 0 }, vivo: { x: -14, y: -8, transition: molaSuave } }
const giro: Variants = { parado: { rotate: 0 }, vivo: { rotate: 28, transition: molaBrincalhona } }
const solto: Variants = { parado: { rotate: 0 }, vivo: { rotate: -8, transition: molaBrincalhona } }

/** Cabide vazio com uma etiqueta pendurada. */
function Cabide() {
  return (
    <>
      <circle cx="60" cy="54" r="38" fill="var(--ds-bg-muted)" />
      <motion.g variants={balanco} style={{ transformOrigin: '60px 14px' }}>
        <path {...traco} d="M60 31v-6a6.5 6.5 0 1 0-6.5-6.5" />
        <path {...traco} fill="var(--ds-surface)" d="M60 31 23.6 54.4A3 3 0 0 0 25.2 60h69.6a3 3 0 0 0 1.6-5.6Z" />
        <motion.g variants={pendulo} style={{ transformOrigin: '80px 60px' }}>
          <path {...fio} d="M80 60v10" />
          <path {...traco} fill="var(--ds-lilas)" d="M75.5 70h9l3.5 4.5V90a2 2 0 0 1-2 2H74a2 2 0 0 1-2-2V74.5Z" />
          <circle {...traco} cx="80" cy="76" r="1.6" fill="var(--ds-surface)" />
          <path {...traco} d="M76.5 83h7M76.5 87h4" />
        </motion.g>
      </motion.g>
    </>
  )
}

/** Etiqueta em branco com uma lupa passando por cima. */
function EtiquetaComLupa() {
  return (
    <>
      <circle cx="60" cy="52" r="38" fill="var(--ds-bg-muted)" />
      <path {...fio} d="M56 27C55 16 66 13 72 6" />
      <g transform="rotate(-8 56 54)">
        <path {...traco} fill="var(--ds-surface)" d="M48 22h16l8 9v46a3 3 0 0 1-3 3H43a3 3 0 0 1-3-3V31Z" />
        <circle {...traco} cx="56" cy="31" r="2.6" />
        <path {...traco} strokeOpacity="0.5" d="M47 46h18M47 54h18M47 62h10" />
      </g>
      <motion.g variants={procura}>
        <circle {...traco} cx="80" cy="62" r="12" fill="var(--ds-ceu)" fillOpacity="0.7" />
        <path {...traco} strokeWidth="2.5" d="m89 71 9 9" />
      </motion.g>
    </>
  )
}

/** Botão que se soltou, com a linha arrebentada. */
function BotaoSolto() {
  return (
    <>
      <circle cx="60" cy="50" r="38" fill="var(--ds-bg-muted)" />
      <motion.path variants={solto} style={{ transformOrigin: '66px 56px' }} {...fio} d="M66 56c14 4 6 22 20 24s12-10 20-6" />
      <motion.g variants={giro} style={{ transformOrigin: '56px 46px' }}>
        <circle {...traco} cx="56" cy="46" r="22" fill="var(--ds-pessego)" />
        <circle {...traco} cx="56" cy="46" r="15" strokeOpacity="0.5" />
        <circle {...traco} cx="51" cy="41" r="2.2" fill="var(--ds-surface)" />
        <circle {...traco} cx="61" cy="41" r="2.2" fill="var(--ds-surface)" />
        <circle {...traco} cx="51" cy="51" r="2.2" fill="var(--ds-surface)" />
        <circle {...traco} cx="61" cy="51" r="2.2" fill="var(--ds-surface)" />
        <path {...traco} d="M52.5 42.5 59.5 49.5" />
      </motion.g>
    </>
  )
}

const desenhos: Record<EmptyStateVariant, () => ReactNode> = { 'no-data': Cabide, 'no-results': EtiquetaComLupa, error: BotaoSolto }

/** Estado vazio: explica por que não há nada ali e aponta o próximo passo. */
export function EmptyState({ variant = 'no-data', size = 'md', title, description, actions, illustration, titleAs: Titulo = 'h3', className }: EmptyStateProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const Desenho = desenhos[variant]

  return (
    <motion.div
      initial="parado"
      whileHover={reduzir ? undefined : 'vivo'}
      className={cn('flex w-full flex-col items-center text-center font-ds-sans text-ds-fg', medida.caixa, className)}
    >
      {illustration ?? (
        <svg aria-hidden="true" viewBox="0 0 120 100" width={medida.desenho} height={(medida.desenho * 100) / 120} className="shrink-0 overflow-visible text-ds-fg-subtle">
          <Desenho />
        </svg>
      )}
      <div style={{ maxWidth: 440 }} className="flex flex-col items-center gap-6">
        <Titulo className={cn('text-ds-fg', medida.titulo)}>{title}</Titulo>
        {description && <p className={cn('text-ds-fg-muted', medida.texto)}>{description}</p>}
      </div>
      {actions && <div className={cn('flex flex-wrap items-center justify-center gap-8', medida.vao)}>{actions}</div>}
    </motion.div>
  )
}

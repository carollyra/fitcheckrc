import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { pressionar } from '../tokens/motion'

export type TagEtiquetaState = 'apagada' | 'acesa' | 'parcial' | 'faltando' | 'sugerida'
export type TagEtiquetaSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<TagEtiquetaSize, { caixa: string; ponto: string; meta: string; mais: number }> = {
  sm: { caixa: 'h-24 gap-6 px-8 text-ds-caption1', ponto: 'size-6', meta: 'text-ds-caption2', mais: 8 },
  md: { caixa: 'h-28 gap-6 px-10 text-ds-footnote', ponto: 'size-6', meta: 'text-ds-caption2', mais: 9 },
  lg: { caixa: 'h-32 gap-8 px-12 text-ds-subheadline', ponto: 'size-8', meta: 'text-ds-caption1', mais: 10 },
}

type Tom = { caixa: string; hover: string; ponto: string; leitura: string }

const estados: Record<TagEtiquetaState, Tom> = {
  apagada: {
    caixa: 'border-ds-border bg-ds-bg-subtle text-ds-fg-muted',
    hover: 'hover:border-ds-border-strong hover:bg-ds-bg-muted',
    ponto: 'border border-ds-fg-disabled',
    leitura: 'não avaliada',
  },
  acesa: {
    caixa: 'border-ds-border-strong bg-ds-surface text-ds-fg',
    hover: 'hover:bg-ds-bg-subtle',
    ponto: 'bg-ds-success-solid',
    leitura: 'encontrada',
  },
  parcial: {
    caixa: 'border-ds-border-strong bg-ds-surface text-ds-fg',
    hover: 'hover:bg-ds-bg-subtle',
    ponto: 'bg-ds-warning-solid',
    leitura: 'encontrada em parte',
  },
  faltando: {
    caixa: 'border-dashed border-ds-danger-solid/60 bg-transparent text-ds-fg-secondary',
    hover: 'hover:bg-ds-danger-bg',
    ponto: 'bg-ds-danger-solid',
    leitura: 'falta no currículo',
  },
  sugerida: {
    // A borda de verdade some: quem desenha o contorno é a camada com o espectro.
    caixa: 'border-transparent bg-transparent text-ds-fg',
    hover: '',
    ponto: 'bg-ds-espectro-diagonal',
    leitura: 'sugerida pelo Fitcheck',
  },
}

// Mola curta e seca: a tag responde ao toque e à troca de estado sem quicar.
const molaCurta = { type: 'spring', stiffness: 520, damping: 30 } as const

export type TagEtiquetaProps = {
  /**
   * `apagada`: neutra, ainda sem avaliação. `acesa`: o currículo tem. `parcial`: tem em parte.
   * `faltando`: falta no currículo. `sugerida`: adicionada ou sugerida pelo Fitcheck.
   */
  state?: TagEtiquetaState
  size?: TagEtiquetaSize
  /** Contador ou atalho em mono depois da palavra, como `3x` ou `K`. */
  count?: ReactNode
  /** @deprecated Sem efeito. A tag não tem mais cordão; a prop só continua aceita para não quebrar usos antigos. */
  cord?: boolean
  /** Torna a tag um botão. Na `sugerida`, mostra o "+" de aceitar. */
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  className?: string
  children: ReactNode
}

/**
 * Tag técnica de palavra-chave com ponto de status. A troca de estado é animada e o estado
 * também é lido por leitores de tela, não só indicado pela cor.
 */
export function TagEtiqueta({ state = 'apagada', size = 'md', count, onClick, disabled = false, className, children }: TagEtiquetaProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const tom = estados[state]
  const interativa = Boolean(onClick) && !disabled
  const aceitar = state === 'sugerida' && Boolean(onClick)

  const conteudo = (
    <>
      {/* Contorno em espectro da tag sugerida. Fica sempre montado para a troca de estado ser um esmaecer. */}
      <span
        aria-hidden="true"
        className={cn(
          'ds-espectro-borda pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 ease-ds motion-reduce:transition-none',
          state === 'sugerida' ? 'opacity-100' : 'opacity-0',
        )}
      />
      <span aria-hidden="true" className={cn('relative inline-flex shrink-0', medida.ponto)}>
        <AnimatePresence initial={false}>
          <motion.span
            key={state}
            initial={reduzir ? false : { scale: 0.2 }}
            animate={{ scale: 1 }}
            transition={molaCurta}
            className={cn('absolute inset-0 rounded-ds-full', tom.ponto)}
          >
            {/* Onda curta ao virar "tem": confirma que a palavra entrou no currículo. */}
            {state === 'acesa' && !reduzir && (
              <motion.span
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 3.2, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute inset-0 rounded-ds-full bg-ds-success-solid"
              />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="relative">{children}</span>
      <span className="sr-only">, {tom.leitura}</span>
      {count !== undefined && count !== null && (
        <span className={cn('relative font-ds-mono font-medium text-ds-fg-subtle', medida.meta)}>{count}</span>
      )}
      {aceitar && (
        <svg
          aria-hidden="true"
          width={medida.mais}
          height={medida.mais}
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="relative shrink-0 text-ds-fg-muted"
        >
          <path d="M5 1.5v7M1.5 5h7" />
        </svg>
      )}
    </>
  )

  const forma = cn(
    'relative inline-flex shrink-0 items-center rounded-ds-xs border align-middle font-medium whitespace-nowrap',
    'transition-colors duration-200 ease-ds motion-reduce:transition-none',
    medida.caixa,
    tom.caixa,
    disabled && 'opacity-50',
  )

  if (!onClick) return <span className={cn(forma, className)}>{conteudo}</span>

  return (
    <motion.button
      type="button"
      aria-disabled={disabled || undefined}
      onClick={disabled ? (evento) => evento.preventDefault() : onClick}
      whileTap={interativa && !reduzir ? pressionar : undefined}
      transition={molaCurta}
      // O alvo de toque passa da área visível para chegar a 32px nos tamanhos menores.
      className={cn(
        forma,
        'ds-foco cursor-pointer select-none before:absolute before:-inset-4 aria-disabled:cursor-not-allowed',
        interativa && tom.hover,
        interativa && state === 'sugerida' && '[--ds-espectro-base:var(--ds-surface)] hover:[--ds-espectro-base:var(--ds-bg-subtle)]',
        className,
      )}
    >
      {conteudo}
    </motion.button>
  )
}

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva, duracao } from '../tokens/motion'

export type DividerVariant = 'linha' | 'costura'
export type DividerOrientation = 'horizontal' | 'vertical'

export type DividerProps = {
  /** `linha` é o fio contínuo; `costura` é o pesponto tracejado. */
  variant?: DividerVariant
  orientation?: DividerOrientation
  /** Só na costura: os pontos aparecem em sequência quando o divisor entra na tela, uma única vez. */
  animated?: boolean
  /** Sem valor semântico: some dos leitores de tela. */
  decorative?: boolean
  className?: string
  /** Rótulo no meio do divisor. */
  children?: ReactNode
}

type TracoProps = { variant: DividerVariant; vertical: boolean; animar: boolean; atraso?: number }

function Traco({ variant, vertical, animar, atraso = 0 }: TracoProps) {
  const classes = cn(
    'block flex-1',
    vertical ? 'w-px' : 'h-px',
    variant === 'linha' ? 'bg-ds-border' : vertical ? 'ds-costura-vertical' : 'ds-costura',
  )
  if (!animar) return <span className={classes} />

  // O recorte se abre no sentido da costura, revelando ponto a ponto.
  const fechado = vertical ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)'
  return (
    <motion.span
      className={classes}
      initial={{ clipPath: fechado }}
      whileInView={{ clipPath: 'inset(0 0 0 0)' }}
      viewport={{ once: true }}
      transition={{ duration: duracao.cena * 1.5, ease: curva, delay: atraso }}
    />
  )
}

/** Divisor de conteúdo, em fio contínuo ou em costura. */
export function Divider({ variant = 'linha', orientation = 'horizontal', animated = false, decorative = false, className, children }: DividerProps) {
  const reduzir = useReducedMotion()
  const vertical = orientation === 'vertical'
  const animar = animated && variant === 'costura' && !reduzir

  return (
    <div
      role={decorative ? undefined : 'separator'}
      aria-hidden={decorative || undefined}
      aria-orientation={decorative ? undefined : orientation}
      className={cn('flex shrink-0 items-center', vertical ? 'min-h-16 flex-col self-stretch' : 'w-full', className)}
    >
      <Traco variant={variant} vertical={vertical} animar={animar} />
      {children && (
        <>
          <span className={cn('shrink-0 text-ds-caption1 font-medium text-ds-fg-subtle', vertical ? 'py-8' : 'px-12')}>{children}</span>
          <Traco variant={variant} vertical={vertical} animar={animar} atraso={duracao.media} />
        </>
      )}
    </div>
  )
}

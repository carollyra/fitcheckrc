import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva, duracao } from '../tokens/motion'

/** `linha` e `costura` são os nomes antigos de `liso` e `tracejado` e continuam aceitos. */
export type DividerVariant = 'liso' | 'tracejado' | 'linha' | 'costura'
export type DividerOrientation = 'horizontal' | 'vertical'

export type DividerProps = {
  /** `liso` é o fio contínuo; `tracejado` é o divisor técnico. */
  variant?: DividerVariant
  orientation?: DividerOrientation
  /** O traço se desenha quando o divisor entra na tela, uma única vez. */
  animated?: boolean
  /** Sem valor semântico: some dos leitores de tela. */
  decorative?: boolean
  className?: string
  /** Rótulo em mono no meio do divisor. */
  children?: ReactNode
}

type TracoProps = { tracejado: boolean; vertical: boolean; animar: boolean; atraso?: number }

function Traco({ tracejado, vertical, animar, atraso = 0 }: TracoProps) {
  const classes = cn(
    'block flex-1',
    vertical ? 'w-px' : 'h-px',
    !tracejado ? 'bg-ds-border' : vertical ? 'ds-costura-vertical' : 'ds-costura',
  )
  if (!animar) return <span className={classes} />

  // O recorte se abre no sentido do traço.
  const fechado = vertical ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)'
  return (
    <motion.span
      className={classes}
      initial={{ clipPath: fechado }}
      whileInView={{ clipPath: 'inset(0 0 0 0)' }}
      viewport={{ once: true }}
      transition={{ duration: duracao.cena, ease: curva, delay: atraso }}
    />
  )
}

/** Divisor de conteúdo, em fio contínuo ou tracejado. */
export function Divider({ variant = 'liso', orientation = 'horizontal', animated = false, decorative = false, className, children }: DividerProps) {
  const reduzir = useReducedMotion()
  const vertical = orientation === 'vertical'
  const tracejado = variant === 'tracejado' || variant === 'costura'
  const animar = animated && !reduzir

  return (
    <div
      role={decorative ? undefined : 'separator'}
      aria-hidden={decorative || undefined}
      aria-orientation={decorative ? undefined : orientation}
      className={cn('flex shrink-0 items-center', vertical ? 'min-h-16 flex-col self-stretch' : 'w-full', className)}
    >
      <Traco tracejado={tracejado} vertical={vertical} animar={animar} />
      {children && (
        <>
          <span className={cn('ds-rotulo shrink-0', vertical ? 'py-8' : 'px-12')}>{children}</span>
          <Traco tracejado={tracejado} vertical={vertical} animar={animar} atraso={duracao.media} />
        </>
      )}
    </div>
  )
}

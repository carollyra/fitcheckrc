import { motion, useReducedMotion } from 'framer-motion'
import { useId } from 'react'
import { cn } from '../../lib/cn'

export type BrilhoVariant = 'neutro' | 'espectro'

/** Estrela de quatro pontas com a cintura bem fina, num quadro de 24. */
const ESTRELA = 'M12 0C12.5 8 16 11.5 24 12 16 12.5 12.5 16 12 24 11.5 16 8 12.5 0 12 8 11.5 11.5 8 12 0Z'

export type BrilhoProps = {
  /** Lado, em px. */
  size?: number
  /** `espectro` só quando o brilho marca algo que o Fitcheck fez. */
  variant?: BrilhoVariant
  /** Pisca devagar, encolhendo e voltando. Parado com movimento reduzido. */
  twinkle?: boolean
  /** Atraso do piscar, em segundos, para vários brilhos não piscarem juntos. */
  delay?: number
  className?: string
}

/** Brilho decorativo: estrela fina de quatro pontas. No neutro, a cor vem de `currentColor`. */
export function Brilho({ size = 16, variant = 'neutro', twinkle = false, delay = 0, className }: BrilhoProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const pisca = twinkle && !reduzir

  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={cn('inline-block shrink-0 text-ds-fg-subtle', className)}
      animate={pisca ? { scale: [1, 0.55, 1], opacity: [1, 0.35, 1], rotate: [0, 45, 0] } : undefined}
      transition={pisca ? { duration: 2.8, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6, delay } : undefined}
    >
      {variant === 'espectro' && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
            <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
            <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
            <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
            <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
          </linearGradient>
        </defs>
      )}
      <path d={ESTRELA} fill={variant === 'espectro' ? `url(#${id})` : 'currentColor'} />
    </motion.svg>
  )
}

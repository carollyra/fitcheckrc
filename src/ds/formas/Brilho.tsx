import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export type BrilhoVariant = 'neutro' | 'vinho' | 'mostarda'

const cores: Record<BrilhoVariant, string> = {
  neutro: 'currentColor',
  vinho: 'var(--ds-brand-fg)',
  mostarda: 'var(--ds-mostarda)',
}

/** Estrela de quatro pontas com a cintura bem fina, num quadro de 24. */
const ESTRELA = 'M12 0C12.5 8 16 11.5 24 12 16 12.5 12.5 16 12 24 11.5 16 8 12.5 0 12 8 11.5 11.5 8 12 0Z'

export type BrilhoProps = {
  /** Lado, em px. */
  size?: number
  /** `vinho` ou `mostarda` só quando o brilho marca algo que o Fitcheck fez. Sobre bloco escuro, prefira `mostarda`. */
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
      <path d={ESTRELA} fill={cores[variant]} />
    </motion.svg>
  )
}

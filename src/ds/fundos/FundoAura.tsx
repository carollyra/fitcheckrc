import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { camadaDeFundo, mascara, type FundoComumProps, type FundoIntensity } from './comum'

export type FundoAuraPosition = 'top' | 'center' | 'bottom'

/** A opacidade parte de --ds-espectro-suave (0.1 no claro, 0.16 no escuro), então acompanha o tema sozinha. */
const forcas: Record<FundoIntensity, number> = { sutil: 0.9, media: 1.35 }

const alturas: Record<FundoAuraPosition, string> = { top: '0%', center: '50%', bottom: '100%' }

type Mancha = { cor: string; /** Centro, em % da largura. */ x: number; /** Lado, em % da largura. */ lado: number; desvioX: number[]; desvioY: number[]; segundos: number }

const manchas: Mancha[] = [
  { cor: 'var(--ds-espectro-ciano)', x: 42, lado: 16, desvioX: [0, 28, -12, 0], desvioY: [0, -14, 10, 0], segundos: 24 },
  { cor: 'var(--ds-espectro-violeta)', x: 51, lado: 19, desvioX: [0, -22, 16, 0], desvioY: [0, 12, -8, 0], segundos: 30 },
  { cor: 'var(--ds-espectro-rosa)', x: 60, lado: 14, desvioX: [0, -30, 8, 0], desvioY: [0, -10, 14, 0], segundos: 19 },
]

export type FundoAuraProps = FundoComumProps & {
  /** Quantas manchas: ciano e violeta, ou as duas e mais a rosa. */
  count?: 2 | 3
  /** Altura em que a aura fica no contêiner. */
  position?: FundoAuraPosition
}

/**
 * Aura do espectro: poucas manchas desfocadas, pequenas e quase transparentes, que se movem bem devagar.
 * É um detalhe atrás de um ponto da tela, não um fundo colorido. O contêiner precisa de `relative`.
 */
export function FundoAura({ count = 3, position = 'center', intensity = 'sutil', fade = 'none', className }: FundoAuraProps) {
  const reduzir = useReducedMotion()

  return (
    <div aria-hidden="true" className={cn(camadaDeFundo, className)} style={mascara(fade)}>
      {manchas.slice(0, count).map((mancha) => (
        <div
          key={mancha.cor}
          className="absolute"
          style={{
            left: `${mancha.x}%`,
            top: alturas[position],
            width: `${mancha.lado}%`,
            maxWidth: 280,
            minWidth: 88,
            transform: 'translate(-50%, -50%)',
            opacity: `calc(var(--ds-espectro-suave) * ${forcas[intensity]})`,
          }}
        >
          <motion.div
            data-fundo-mancha
            className="aspect-square w-full rounded-ds-full blur-ds-lg"
            style={{ backgroundColor: mancha.cor }}
            animate={reduzir ? undefined : { x: mancha.desvioX.map((valor) => `${valor}%`), y: mancha.desvioY.map((valor) => `${valor}%`) }}
            transition={{ duration: mancha.segundos, ease: 'easeInOut', repeat: Infinity }}
          />
        </div>
      ))}
    </div>
  )
}

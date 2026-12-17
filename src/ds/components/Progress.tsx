import { motion, useReducedMotion } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curvaVaiEVolta, molaSuave } from '../tokens/motion'

/** `accent` é obsoleto e cai no tom `brand`. */
export type ProgressTone = 'neutral' | 'brand' | 'espectro' | 'success' | 'warning' | 'danger' | 'accent'
export type ProgressSize = 'sm' | 'md' | 'lg'

const tons: Record<ProgressTone, string> = {
  neutral: 'bg-ds-fg',
  brand: 'bg-ds-brand',
  espectro: 'bg-ds-espectro',
  success: 'bg-ds-success-solid',
  warning: 'bg-ds-warning-solid',
  danger: 'bg-ds-danger-solid',
  accent: 'bg-ds-brand',
}

const alturas: Record<ProgressSize, string> = { sm: 'h-4', md: 'h-8', lg: 'h-12' }

export type ProgressProps = {
  /** Valor atual. Sem valor, a barra fica indeterminada. */
  value?: number
  /** Valor máximo. Com `steps`, o máximo é a quantidade de passos. */
  max?: number
  /** Divide a barra em segmentos; `value` passa a ser o número de passos concluídos. */
  steps?: number
  size?: ProgressSize
  /** `neutral` para progresso comum; `espectro` só para o progresso de uma análise do Fitcheck. */
  tone?: ProgressTone
  /** Rótulo visível acima da barra. Sem ele, informe `aria-label`. */
  label?: ReactNode
  /** Mostra o valor à direita do rótulo: porcentagem, ou "2 de 5" nos passos. */
  showValue?: boolean
  className?: string
  'aria-label'?: string
}

/** Barra de progresso: determinada, indeterminada ou em passos. */
export function Progress({ value, max = 100, steps, size = 'md', tone = 'neutral', label, showValue = false, className, ...resto }: ProgressProps) {
  const reduzir = useReducedMotion()
  const idRotulo = useId()
  const total = steps ?? max
  const indeterminada = value === undefined
  const atual = indeterminada ? 0 : Math.min(total, Math.max(0, value))
  const fracao = total > 0 ? atual / total : 0
  const texto = steps ? `${atual} de ${steps}` : `${Math.round(fracao * 100)}%`

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
      {(label || (showValue && !indeterminada)) && (
        <div className="flex items-baseline justify-between gap-12 text-ds-footnote">
          <span id={idRotulo} className="font-medium text-ds-fg">
            {label}
          </span>
          {showValue && !indeterminada && (
            <span aria-hidden="true" className="font-ds-mono text-ds-caption1 text-ds-fg-muted tabular-nums">
              {texto}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={resto['aria-label']}
        aria-labelledby={label ? idRotulo : undefined}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={indeterminada ? undefined : atual}
        aria-valuetext={indeterminada ? undefined : texto}
        className={cn('relative w-full', alturas[size], steps ? 'flex gap-4' : 'overflow-hidden rounded-ds-full bg-ds-bg-muted')}
      >
        {steps ? (
          Array.from({ length: steps }, (_, indice) => (
            <span
              key={indice}
              // No espectro, cada segmento mostra só o seu pedaço do gradiente, que atravessa a barra inteira.
              style={
                tone === 'espectro' && indice < atual && steps > 1
                  ? { backgroundSize: `${steps * 100}% 100%`, backgroundPosition: `${(indice / (steps - 1)) * 100}% 0` }
                  : undefined
              }
              className={cn(
                'h-full flex-1 rounded-ds-full transition-colors duration-300 ease-ds motion-reduce:transition-none',
                indice < atual ? tons[tone] : 'bg-ds-bg-muted',
              )}
            />
          ))
        ) : indeterminada ? (
          reduzir ? (
            <span className={cn('absolute inset-0 rounded-ds-full opacity-40', tons[tone])} />
          ) : (
            <motion.span
              className={cn('absolute inset-y-0 left-0 w-2/5 rounded-ds-full', tons[tone])}
              animate={{ x: ['-100%', '250%'] }}
              transition={{ duration: 1.4, ease: curvaVaiEVolta, repeat: Infinity }}
            />
          )
        ) : (
          <motion.span
            className={cn('absolute inset-y-0 left-0 rounded-ds-full', tons[tone])}
            initial={false}
            animate={{ width: `${fracao * 100}%` }}
            transition={reduzir ? { duration: 0 } : molaSuave}
          />
        )}
      </div>
    </div>
  )
}

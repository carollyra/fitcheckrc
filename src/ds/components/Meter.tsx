import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useId, useRef, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { ScoreRing } from './ScoreRing'

export type MeterTone = 'auto' | 'brand' | 'neutral' | 'success' | 'warning' | 'danger'
export type MeterSize = 'sm' | 'md' | 'lg'
export type MeterShape = 'bar' | 'ring'

type TomFixo = Exclude<MeterTone, 'auto'>

const tons: Record<TomFixo, string> = {
  brand: 'bg-ds-brand',
  neutral: 'bg-ds-strong',
  success: 'bg-ds-sucesso',
  warning: 'bg-ds-alerta',
  danger: 'bg-ds-erro',
}

const alturas: Record<MeterSize, string> = { sm: 'h-4', md: 'h-8', lg: 'h-12' }

// Mais lenta que a mola dos controles: a barra precisa de tempo para ser lida.
const molaDaBarra = { type: 'spring', stiffness: 110, damping: 20, mass: 1 } as const

export type MeterProps = {
  /** Valor medido, entre `min` e `max`. */
  value: number
  min?: number
  max?: number
  /** Rótulo visível acima da barra (ou abaixo do anel). Sem ele, informe `aria-label`. */
  label?: ReactNode
  /** Mostra o valor ao lado do rótulo, como "86 de 100". */
  showValue?: boolean
  /** Texto lido no lugar do número e mostrado com `showValue`. Padrão: "86 de 100". */
  valueText?: (value: number, max: number) => string
  /** `auto` escolhe a cor pela faixa; `brand` traça em vinho. */
  tone?: MeterTone
  /** Limites entre faixa baixa, média e alta, em porcentagem do intervalo. Usados pelo tom `auto`. */
  thresholds?: [number, number]
  size?: MeterSize
  /** `bar` desenha a barra; `ring` reaproveita o anel de nota, numa escala de 0 a 100. */
  shape?: MeterShape
  /** Enche a partir do zero quando o medidor entra na tela, uma vez só. */
  animateOnView?: boolean
  className?: string
  'aria-label'?: string
}

/**
 * Medidor de um valor dentro de um intervalo conhecido, como a aderência de um currículo a uma vaga.
 * Diferente de Progress, não indica uma tarefa em andamento: mostra uma medida.
 */
export function Meter({
  value,
  min = 0,
  max = 100,
  label,
  showValue = false,
  valueText = (valor, maximo) => `${valor} de ${maximo}`,
  tone = 'auto',
  thresholds = [50, 75],
  size = 'md',
  shape = 'bar',
  animateOnView = false,
  className,
  ...resto
}: MeterProps) {
  const reduzir = useReducedMotion()
  const idRotulo = useId()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { once: true, amount: 0.6 })

  const teto = Math.max(max, min + 1)
  const atual = Math.min(teto, Math.max(min, value))
  const porcento = ((atual - min) / (teto - min)) * 100
  const texto = valueText(atual, teto)
  const tom: TomFixo = tone === 'auto' ? (porcento < thresholds[0] ? 'danger' : porcento < thresholds[1] ? 'warning' : 'success') : tone
  const esperando = animateOnView && !naTela

  if (shape === 'ring') {
    return (
      <div ref={raiz} className={cn('inline-flex transition-opacity duration-200 ease-ds', esperando && 'opacity-0', className)}>
        <ScoreRing
          /* A troca de chave remonta o anel quando ele entra na tela, para o arco encher do zero. */
          key={esperando ? 'espera' : 'visivel'}
          value={porcento}
          size={size}
          tone={tom}
          showMax={max === 100 && min === 0}
          label={label}
          animateOnMount={animateOnView}
          aria-label={resto['aria-label']}
        />
      </div>
    )
  }

  return (
    <div ref={raiz} className={cn('flex w-full min-w-0 flex-col gap-8 font-ds-sans', className)}>
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-12 text-ds-legenda">
          <span id={idRotulo} className="min-w-0 font-medium text-ds-strong">
            {label}
          </span>
          {showValue && (
            <span aria-hidden="true" className="shrink-0 text-ds-subtle tabular-nums">
              {texto}
            </span>
          )}
        </div>
      )}
      <div
        role="meter"
        aria-label={resto['aria-label']}
        aria-labelledby={label ? idRotulo : undefined}
        aria-valuemin={min}
        aria-valuemax={teto}
        aria-valuenow={atual}
        aria-valuetext={texto}
        className={cn('relative w-full overflow-hidden rounded-ds-full bg-ds-hairline', alturas[size])}
      >
        {/* A barra tem a largura toda e desliza por transform: a ponta continua redonda em qualquer valor. */}
        <motion.span
          className={cn('absolute inset-0 rounded-ds-full transition-colors duration-300 ease-ds', tons[tom])}
          initial={false}
          animate={{ x: `${(esperando ? 0 : porcento) - 100}%`, opacity: porcento === 0 ? 0 : 1 }}
          transition={reduzir ? { duration: 0 } : molaDaBarra}
        />
      </div>
    </div>
  )
}

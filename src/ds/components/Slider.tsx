import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { duracao, molaSuave, transicao } from '../tokens/motion'
import { Field } from './Field'

export type SliderSize = 'sm' | 'md' | 'lg'
/** Um número marca o valor e o escreve na régua; o objeto troca o rótulo ou, sem `label`, deixa só o traço. */
export type SliderMark = number | { value: number; label?: ReactNode }

/* O miolo nativo (invisível) recebe o mesmo diâmetro do desenhado, para o clique cair onde o olho espera. */
const tamanhos: Record<SliderSize, { linha: string; trilho: string; miolo: number; nativo: string }> = {
  sm: { linha: 'h-32', trilho: 'h-4', miolo: 16, nativo: '[&::-webkit-slider-thumb]:size-16 [&::-moz-range-thumb]:size-16' },
  md: { linha: 'h-40', trilho: 'h-6', miolo: 20, nativo: '[&::-webkit-slider-thumb]:size-20 [&::-moz-range-thumb]:size-20' },
  lg: { linha: 'h-48', trilho: 'h-8', miolo: 24, nativo: '[&::-webkit-slider-thumb]:size-24 [&::-moz-range-thumb]:size-24' },
}

const MAXIMO_DE_MARCAS = 60

export type SliderProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  size?: SliderSize
  /** Régua embaixo do trilho, com os números em mono. `true` marca cada passo; uma lista marca valores escolhidos. */
  marks?: boolean | SliderMark[]
  /** Quando o balão com o valor aparece: ao arrastar e no foco por teclado, sempre ou nunca. */
  showValue?: 'drag' | 'always' | 'never'
  /** Formata o valor no balão e no texto lido por leitores de tela. */
  formatValue?: (value: number) => string
  label?: ReactNode
  hint?: ReactNode
  /** Classes do miolo desenhado. `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Controle deslizante. O input range nativo fica por cima, invisível, e cuida de ponteiro, teclado e leitores de tela. */
export function Slider({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  size = 'md',
  marks = false,
  showValue = 'drag',
  formatValue = String,
  label,
  hint,
  disabled = false,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  onFocus,
  onBlur,
  'aria-describedby': descritoPor,
  ...resto
}: SliderProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [interno, setInterno] = useState(defaultValue ?? min)
  const [arrastando, setArrastando] = useState(false)
  const [focoNoTeclado, setFocoNoTeclado] = useState(false)
  const medida = tamanhos[size]

  const atual = Math.min(max, Math.max(min, value ?? interno))
  const fracao = (valor: number) => (max === min ? 0 : (valor - min) / (max - min))
  /** Posição do centro do miolo para um valor: ele anda de meia largura até a largura menos meia. */
  const posicao = (valor: number) => `calc(${medida.miolo / 2}px + ${fracao(valor)} * (100% - ${medida.miolo}px))`

  // O ponteiro pode ser solto fora do controle.
  useEffect(() => {
    if (!arrastando) return
    const soltar = () => setArrastando(false)
    window.addEventListener('pointerup', soltar)
    window.addEventListener('pointercancel', soltar)
    return () => {
      window.removeEventListener('pointerup', soltar)
      window.removeEventListener('pointercancel', soltar)
    }
  }, [arrastando])

  const aoMudar = (evento: ChangeEvent<HTMLInputElement>) => {
    const novo = Number(evento.target.value)
    setInterno(novo)
    onValueChange?.(novo)
    onChange?.(evento)
  }

  const passos = Math.round((max - min) / step)
  const lista: SliderMark[] =
    marks === true ? (passos <= MAXIMO_DE_MARCAS ? Array.from({ length: passos + 1 }, (_, i) => min + i * step) : [min, max]) : marks || []
  // Numa régua de muitos passos, só um traço a cada cinco é comprido e leva número.
  const densa = marks === true && passos > 10
  const regua = lista.map((marca, indice): { value: number; label?: ReactNode } =>
    typeof marca === 'number' ? { value: marca, label: !densa || indice % 5 === 0 ? marca : undefined } : marca,
  )
  const comRotulos = regua.some((marca) => marca.label !== undefined)
  const comprido = (marca: { label?: ReactNode }) => marca.label !== undefined

  const balao = !disabled && (showValue === 'always' || (showValue === 'drag' && (arrastando || focoNoTeclado)))

  return (
    <Field id={id} label={label} hint={hint} disabled={disabled} size={size} className={className}>
      <div className="flex flex-col">
        <div className={cn('relative flex w-full items-center', medida.linha)}>
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={atual}
            disabled={disabled}
            aria-valuetext={formatValue(atual)}
            aria-describedby={cn(descritoPor, Boolean(hint) && `${id}-dica`) || undefined}
            onChange={aoMudar}
            onPointerDown={() => setArrastando(true)}
            onFocus={(evento) => {
              setFocoNoTeclado(evento.target.matches(':focus-visible'))
              onFocus?.(evento)
            }}
            onBlur={(evento) => {
              setFocoNoTeclado(false)
              onBlur?.(evento)
            }}
            className={cn(
              'peer absolute inset-0 z-(--ds-z-raised) m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed',
              '[&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:border-0',
              medida.nativo,
            )}
            {...resto}
          />

          <div aria-hidden="true" className={cn('pointer-events-none w-full overflow-hidden rounded-ds-full bg-ds-border', medida.trilho)}>
            <div style={{ width: posicao(atual) }} className={cn('h-full', disabled ? 'bg-ds-fg-disabled' : 'bg-ds-brand')} />
          </div>

          {regua.map((marca) => (
            <span
              key={marca.value}
              aria-hidden="true"
              style={{ left: posicao(marca.value), top: `calc(50% + ${medida.miolo / 2 - 2}px)` }}
              className={cn(
                'pointer-events-none absolute w-px -translate-x-1/2 rounded-ds-full',
                comprido(marca) ? 'h-6 bg-ds-fg-subtle' : 'h-4 bg-ds-border-strong',
              )}
            />
          ))}

          <div
            aria-hidden="true"
            style={{ left: posicao(atual), width: medida.miolo, height: medida.miolo }}
            className="pointer-events-none absolute -translate-x-1/2 rounded-ds-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus"
          >
            <motion.div
              animate={{ scale: arrastando && !disabled && !reduzir ? 1.15 : 1 }}
              transition={molaSuave}
              className={cn(
                'size-full rounded-ds-full border',
                disabled ? 'border-ds-border-strong bg-ds-bg-muted' : 'border-ds-border-strong bg-ds-gray-0 shadow-ds-2',
                boxClassName,
              )}
            />
            <AnimatePresence>
              {balao && (
                <motion.output
                  htmlFor={id}
                  initial={reduzir ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: reduzir ? 1 : 0.9, transition: transicao(duracao.instante) }}
                  transition={reduzir ? { duration: 0 } : molaSuave}
                  style={{ x: '-50%' }}
                  className="absolute bottom-full left-1/2 mb-8 flex h-24 origin-bottom items-center rounded-ds-xs bg-ds-surface-inverse px-8 font-ds-mono text-ds-caption1 font-medium whitespace-nowrap text-ds-fg-inverse shadow-ds-2"
                >
                  {formatValue(atual)}
                  <span className="absolute top-full left-1/2 -mt-4 size-6 -translate-x-1/2 rotate-45 bg-ds-surface-inverse" />
                </motion.output>
              )}
            </AnimatePresence>
          </div>
        </div>

        {comRotulos && (
          <div aria-hidden="true" className="relative mt-2 h-16">
            {regua.map(
              (marca) =>
                marca.label !== undefined && (
                  <span
                    key={marca.value}
                    style={{ left: posicao(marca.value) }}
                    className={cn(
                      'absolute top-0 -translate-x-1/2 font-ds-mono text-ds-caption2 whitespace-nowrap',
                      disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted',
                    )}
                  >
                    {marca.label}
                  </span>
                ),
            )}
          </div>
        )}
      </div>
    </Field>
  )
}

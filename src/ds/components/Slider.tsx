import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type InputHTMLAttributes, type PointerEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { duracao, molaSuave, transicao } from '../tokens/motion'
import { Field, useAvisoSemRotulo } from './Field'

export type SliderSize = 'sm' | 'base' | 'lg'
/** Um número marca o valor e o escreve na régua; o objeto troca o rótulo ou, sem `label`, deixa só o traço. */
export type SliderMark = number | { value: number; label?: ReactNode }

/* O polegar nativo (invisível) recebe o mesmo diâmetro do desenhado, para o clique cair onde o olho espera. */
const tamanhos: Record<SliderSize, { linha: string; trilho: string; polegar: number; nativo: string }> = {
  sm: { linha: 'h-32', trilho: 'h-4', polegar: 16, nativo: '[&::-webkit-slider-thumb]:size-16 [&::-moz-range-thumb]:size-16' },
  base: { linha: 'h-40', trilho: 'h-6', polegar: 20, nativo: '[&::-webkit-slider-thumb]:size-20 [&::-moz-range-thumb]:size-20' },
  lg: { linha: 'h-48', trilho: 'h-8', polegar: 24, nativo: '[&::-webkit-slider-thumb]:size-24 [&::-moz-range-thumb]:size-24' },
}

const MAXIMO_DE_MARCAS = 60

type Comum = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'> & {
  min?: number
  max?: number
  step?: number
  size?: SliderSize
  /** Régua embaixo do trilho, com os números. `true` marca cada passo; uma lista marca valores escolhidos. */
  marks?: boolean | SliderMark[]
  /** Onde o valor aparece: num balão ao arrastar e no foco por teclado, num balão fixo, ao lado do rótulo ou em lugar nenhum. */
  showValue?: 'drag' | 'always' | 'label' | 'never'
  /** Formata o valor na tela e no texto lido por leitores de tela. */
  formatValue?: (value: number) => string
  label?: ReactNode
  description?: ReactNode
  /** Classes do polegar desenhado. `className` vai para o contêiner do campo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

type Unico = Comum & {
  range?: false
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
}

type Intervalo = Comum & {
  /** Dois polegares: o valor passa a ser o par `[início, fim]`. */
  range: true
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  /** Nome acessível de cada polegar. */
  thumbLabels?: [string, string]
  /** Distância mínima entre os dois polegares, na unidade do valor. */
  minDistance?: number
}

export type SliderProps = Unico | Intervalo

/**
 * Controle deslizante de um valor ou de um intervalo. Cada polegar é um input range nativo, invisível
 * por cima do desenho, que cuida de ponteiro, teclado e leitores de tela.
 */
export function Slider(props: SliderProps) {
  const {
    min = 0,
    max = 100,
    step = 1,
    size = 'base',
    marks = false,
    showValue = 'drag',
    formatValue = String,
    label,
    description,
    disabled = false,
    id: idExterno,
    className,
    boxClassName,
    onChange,
    onFocus,
    onBlur,
    ref,
    'aria-describedby': descritoPor,
    'aria-label': rotuloAcessivel,
    range: _intervalo,
    value: _valor,
    defaultValue: _inicial,
    onValueChange: _aoMudar,
    ...sobra
  } = props
  const { thumbLabels: _rotulos, minDistance: _distancia, ...resto } = sobra as typeof sobra & Pick<Intervalo, 'thumbLabels' | 'minDistance'>

  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const trilho = useRef<HTMLDivElement>(null)
  const [interno, setInterno] = useState<number[]>(() =>
    props.range ? [...(props.defaultValue ?? [min, max])] : [props.defaultValue ?? min],
  )
  const [arrastando, setArrastando] = useState<number | null>(null)
  const [focoNoTeclado, setFocoNoTeclado] = useState<number | null>(null)
  const [porCima, setPorCima] = useState<number | null>(null)
  const medida = tamanhos[size]
  useAvisoSemRotulo('Slider', Boolean(label || rotuloAcessivel || resto['aria-labelledby']))

  const prender = (valor: number) => Math.min(max, Math.max(min, valor))
  const brutos = props.range ? (props.value ?? interno) : [props.value ?? interno[0]]
  const valores = brutos.map(prender)
  const distancia = props.range ? (props.minDistance ?? 0) : 0
  const rotulosDosPolegares = props.range ? (props.thumbLabels ?? ['Início', 'Fim']) : []

  const fracao = (valor: number) => (max === min ? 0 : (valor - min) / (max - min))
  /** Posição do centro do polegar para um valor: ele anda de meia largura até a largura menos meia. */
  const posicao = (valor: number) => `calc(${medida.polegar / 2}px + ${fracao(valor)} * (100% - ${medida.polegar}px))`

  // O ponteiro pode ser solto fora do controle.
  useEffect(() => {
    if (arrastando === null) return
    const soltar = () => setArrastando(null)
    window.addEventListener('pointerup', soltar)
    window.addEventListener('pointercancel', soltar)
    return () => {
      window.removeEventListener('pointerup', soltar)
      window.removeEventListener('pointercancel', soltar)
    }
  }, [arrastando])

  /** Aplica o novo valor de um polegar. No intervalo, um não passa do outro. */
  const mover = (indice: number, pedido: number) => {
    if (!props.range) {
      setInterno([pedido])
      props.onValueChange?.(pedido)
      return
    }
    const novo = indice === 0 ? Math.min(pedido, valores[1] - distancia) : Math.max(pedido, valores[0] + distancia)
    const par: [number, number] = indice === 0 ? [novo, valores[1]] : [valores[0], novo]
    setInterno(par)
    setPorCima(indice)
    props.onValueChange?.(par)
  }

  // No intervalo, os inputs não recebem o ponteiro fora do polegar: o clique no trilho leva o polegar mais próximo.
  const aoApertarNoTrilho = (evento: PointerEvent<HTMLDivElement>) => {
    if (!props.range || disabled || evento.target instanceof HTMLInputElement || !trilho.current) return
    const caixa = trilho.current.getBoundingClientRect()
    const util = caixa.width - medida.polegar
    const parte = util <= 0 ? 0 : Math.min(1, Math.max(0, (evento.clientX - caixa.left - medida.polegar / 2) / util))
    const pedido = prender(min + Math.round((parte * (max - min)) / step) * step)
    const indice = Math.abs(pedido - valores[0]) <= Math.abs(pedido - valores[1]) ? 0 : 1
    mover(indice, pedido)
    trilho.current.querySelectorAll<HTMLInputElement>('input')[indice]?.focus()
    evento.preventDefault()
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

  const comBalao = (indice: number) =>
    !disabled && (showValue === 'always' || (showValue === 'drag' && (arrastando === indice || focoNoTeclado === indice)))
  const idDoPolegar = (indice: number) => (props.range ? `${id}-${indice}` : id)
  const texto = valores.map(formatValue).join(' a ')
  // Com os dois polegares juntos, fica por cima o último mexido; antes disso, o que ainda tem para onde ir.
  const topo = porCima ?? (props.range && fracao(valores[0]) > 0.5 ? 0 : 1)

  return (
    <Field
      id={id}
      label={label}
      description={description}
      disabled={disabled}
      labelAs={props.range ? 'span' : 'label'}
      labelAside={
        showValue === 'label' && (
          <output htmlFor={valores.map((_, indice) => idDoPolegar(indice)).join(' ')} className={cn('font-medium', disabled ? 'text-ds-placeholder' : 'text-ds-strong')}>
            {texto}
          </output>
        )
      }
      className={className}
    >
      <div
        id={props.range ? id : undefined}
        role={props.range ? 'group' : undefined}
        aria-labelledby={props.range && label ? `${id}-rotulo` : undefined}
        aria-label={props.range ? rotuloAcessivel : undefined}
        className="flex flex-col"
      >
        <div ref={trilho} onPointerDown={aoApertarNoTrilho} className={cn('relative flex w-full items-center', medida.linha, props.range && !disabled && 'cursor-pointer')}>
          <div aria-hidden="true" className={cn('pointer-events-none relative w-full overflow-hidden rounded-ds-full bg-ds-hairline', medida.trilho)}>
            <div
              style={props.range ? { left: posicao(valores[0]), right: `calc(100% - ${posicao(valores[1])})` } : { left: 0, width: posicao(valores[0]) }}
              className={cn('absolute inset-y-0', disabled ? 'bg-ds-placeholder' : 'bg-ds-brand')}
            />
          </div>

          {regua.map((marca) => (
            <span
              key={marca.value}
              aria-hidden="true"
              style={{ left: posicao(marca.value), top: `calc(50% + ${medida.polegar / 2 - 2}px)` }}
              className={cn(
                'pointer-events-none absolute w-px -translate-x-1/2 rounded-ds-full',
                marca.label !== undefined ? 'h-6 bg-ds-subtle' : 'h-4 bg-ds-line',
              )}
            />
          ))}

          {valores.map((valor, indice) => (
            <div key={indice} className="contents">
              <input
                {...resto}
                ref={indice === 0 ? ref : undefined}
                id={idDoPolegar(indice)}
                type="range"
                min={min}
                max={max}
                step={step}
                value={valor}
                disabled={disabled}
                aria-label={props.range ? rotulosDosPolegares[indice] : rotuloAcessivel}
                aria-valuetext={formatValue(valor)}
                aria-describedby={cn(descritoPor, Boolean(description) && `${id}-dica`) || undefined}
                onChange={(evento) => {
                  mover(indice, Number(evento.target.value))
                  onChange?.(evento)
                }}
                onPointerDown={() => {
                  setArrastando(indice)
                  setPorCima(indice)
                }}
                onFocus={(evento) => {
                  setFocoNoTeclado(evento.target.matches(':focus-visible') ? indice : null)
                  onFocus?.(evento)
                }}
                onBlur={(evento) => {
                  setFocoNoTeclado(null)
                  onBlur?.(evento)
                }}
                style={{ zIndex: props.range && indice === topo ? 11 : 10 }}
                className={cn(
                  'peer absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed',
                  '[&::-webkit-slider-thumb]:appearance-none [&::-moz-range-thumb]:border-0',
                  // No intervalo, só o polegar recebe o ponteiro, para um input não cobrir o polegar do outro.
                  props.range &&
                    'pointer-events-none [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:cursor-pointer [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:cursor-pointer',
                  medida.nativo,
                )}
              />
              <div
                aria-hidden="true"
                style={{ left: posicao(valor), width: medida.polegar, height: medida.polegar }}
                className="pointer-events-none absolute -translate-x-1/2 rounded-ds-full peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus"
              >
                <motion.div
                  animate={{ scale: arrastando === indice && !disabled && !reduzir ? 1.15 : 1 }}
                  transition={molaSuave}
                  className={cn(
                    'size-full rounded-ds-full border',
                    disabled ? 'border-ds-line bg-ds-recessed' : 'border-ds-line bg-ds-sobre-midia shadow-ds-2',
                    boxClassName,
                  )}
                />
                <AnimatePresence>
                  {comBalao(indice) && (
                    <motion.div
                      initial={reduzir ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: reduzir ? 1 : 0.9, transition: transicao(duracao.instante) }}
                      transition={reduzir ? { duration: 0 } : molaSuave}
                      style={{ x: '-50%' }}
                      className="absolute bottom-full left-1/2 mb-8 flex h-24 origin-bottom items-center rounded-ds-xs bg-ds-contrast px-8 text-ds-pequeno font-medium whitespace-nowrap text-ds-inverse shadow-ds-2"
                    >
                      {formatValue(valor)}
                      <span className="absolute top-full left-1/2 -mt-4 size-6 -translate-x-1/2 rotate-45 bg-ds-contrast" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>

        {comRotulos && (
          <div aria-hidden="true" className="relative mt-2 h-16">
            {regua.map(
              (marca) =>
                marca.label !== undefined && (
                  <span
                    key={marca.value}
                    style={{ left: posicao(marca.value) }}
                    className={cn('absolute top-0 -translate-x-1/2 text-ds-pequeno whitespace-nowrap', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}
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

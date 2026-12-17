import { motion, useMotionTemplate, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type MedidorFitaSize = 'sm' | 'md' | 'lg'
type Nivel = 'baixa' | 'media' | 'alta'

type Medida = {
  largura: number
  /** Espessura da faixa preenchida. */
  faixa: number
  /** Altura da maior marcação. */
  marca: number
  /** De quantos em quantos pontos sai uma marcação e um número. */
  passo: number
  numerar: number
  numero: string
  apoio: string
  escala: string
}

const tamanhos: Record<MedidorFitaSize, Medida> = {
  sm: { largura: 200, faixa: 4, marca: 8, passo: 5, numerar: 25, numero: 'text-ds-title1', apoio: 'text-ds-caption1', escala: 'text-ds-caption2' },
  md: { largura: 280, faixa: 6, marca: 10, passo: 2, numerar: 20, numero: 'text-ds-h4', apoio: 'text-ds-footnote', escala: 'text-ds-caption2' },
  lg: { largura: 360, faixa: 8, marca: 12, passo: 2, numerar: 10, numero: 'text-ds-h2', apoio: 'text-ds-footnote', escala: 'text-ds-caption2' },
}

const niveis: Record<Nivel, { texto: string; ponto: string }> = {
  baixa: { texto: 'text-ds-danger-fg', ponto: 'bg-ds-danger-solid' },
  media: { texto: 'text-ds-warning-fg', ponto: 'bg-ds-warning-solid' },
  alta: { texto: 'text-ds-success-fg', ponto: 'bg-ds-success-solid' },
}

// Recuo lateral da régua, para o 0 e o 100 não serem cortados.
const RECUO = 10
// Altura da seta do ponteiro, acima da faixa.
const SETA = 6
// Assenta sem passar do ponto: é uma leitura, não um brinquedo.
const molaDoPonteiro = { stiffness: 170, damping: 26, mass: 1 }

export type MedidorFitaProps = {
  /** Aderência de 0 a 100. */
  value: number
  size?: MedidorFitaSize
  /** Rótulo em mono acima do número. Também nomeia o medidor para leitores de tela. */
  label?: ReactNode
  /** Limites entre aderência baixa, média e alta. */
  thresholds?: [number, number]
  /** Nome de cada faixa, mostrado ao lado do número e lido em `aria-valuetext`. */
  levelLabels?: [string, string, string]
  /** Esconde o nome da faixa. */
  hideLevel?: boolean
  /** Ocupa a largura do contêiner em vez da largura padrão do tamanho. */
  fullWidth?: boolean
  /** Preenche a régua a partir do zero quando o medidor aparece. */
  animateOnMount?: boolean
  className?: string
  'aria-label'?: string
}

/**
 * Medidor de aderência em régua técnica: escala fixa de 0 a 100, faixa preenchida com o espectro
 * até o valor e um ponteiro que anda junto com a contagem.
 */
export function MedidorFita({
  value,
  size = 'md',
  label,
  thresholds = [50, 75],
  levelLabels = ['Aderência baixa', 'Aderência média', 'Aderência alta'],
  hideLevel = false,
  fullWidth = false,
  animateOnMount = false,
  className,
  ...resto
}: MedidorFitaProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const { faixa, marca, passo, numerar } = medida
  const valor = Math.min(100, Math.max(0, Math.round(value)))
  const [limiteMedio, limiteAlto] = thresholds
  const nivel: Nivel = valor < limiteMedio ? 'baixa' : valor < limiteAlto ? 'media' : 'alta'
  const nomeDoNivel = levelLabels[nivel === 'baixa' ? 0 : nivel === 'media' ? 1 : 2]

  const mola = useSpring(animateOnMount && !reduzir ? 0 : valor, molaDoPonteiro)
  useEffect(() => {
    if (reduzir) mola.jump(valor)
    else mola.set(valor)
  }, [mola, valor, reduzir])

  const limitado = useTransform(mola, (atual) => Math.min(100, Math.max(0, atual)))
  const contagem = useTransform(limitado, (atual) => Math.round(atual))
  const posicao = useMotionTemplate`${limitado}%`
  // O espectro cobre a escala inteira e é só revelado até o valor: cada cor fica presa a um ponto da régua.
  const recorte = useTransform(limitado, (atual) => `inset(0 ${100 - atual}% 0 0)`)

  const escala = useMemo(() => {
    const marcas = []
    const numeros = []
    for (let ponto = 0; ponto <= 100; ponto += passo) {
      const dezena = ponto % 10 === 0
      marcas.push(
        <line
          key={ponto}
          x1={ponto}
          x2={ponto}
          y1={0}
          y2={dezena ? marca : marca * 0.5}
          vectorEffect="non-scaling-stroke"
          strokeWidth={1}
          className={dezena ? 'stroke-ds-fg-subtle' : 'stroke-ds-border-strong'}
        />,
      )
    }
    for (let ponto = 0; ponto <= 100; ponto += numerar) {
      numeros.push(
        <span key={ponto} className="absolute top-0 -translate-x-1/2" style={{ left: `${ponto}%` }}>
          {ponto}
        </span>,
      )
    }
    return { marcas, numeros }
  }, [passo, numerar, marca])

  return (
    <div
      role="meter"
      aria-label={resto['aria-label'] ?? (typeof label === 'string' ? label : 'Aderência')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={valor}
      aria-valuetext={`${valor} de 100, ${nomeDoNivel.toLowerCase()}`}
      style={fullWidth ? undefined : { width: medida.largura }}
      className={cn('inline-flex max-w-full flex-col', fullWidth && 'w-full', className)}
    >
      {label && <span className="ds-rotulo mb-4">{label}</span>}
      <div className="flex flex-wrap items-baseline justify-between gap-x-12 gap-y-2">
        <span aria-hidden="true" className="inline-flex items-baseline gap-4 font-ds-mono">
          <motion.span className={cn('font-medium text-ds-fg tabular-nums', medida.numero)}>{contagem}</motion.span>
          <span className={cn('text-ds-fg-subtle', medida.apoio)}>/100</span>
        </span>
        {!hideLevel && (
          <span className={cn('inline-flex items-center gap-6 font-medium transition-colors duration-300 ease-ds', medida.apoio, niveis[nivel].texto)}>
            <span className={cn('size-6 shrink-0 rounded-ds-full transition-colors duration-300 ease-ds', niveis[nivel].ponto)} />
            {nomeDoNivel}
          </span>
        )}
      </div>

      <div aria-hidden="true" className="mt-8 w-full" style={{ paddingInline: RECUO }}>
        <div className="relative w-full" style={{ paddingTop: SETA }}>
          <div className="relative w-full overflow-hidden rounded-ds-full bg-ds-bg-muted" style={{ height: faixa }}>
            <motion.div className="absolute inset-0 bg-ds-espectro" style={{ clipPath: recorte }} />
          </div>
          <svg
            width="100%"
            height={marca}
            viewBox={`0 0 100 ${marca}`}
            preserveAspectRatio="none"
            shapeRendering="crispEdges"
            fill="none"
            className="mt-4 block overflow-visible"
          >
            {escala.marcas}
          </svg>
          <div className={cn('relative mt-4 h-14 font-ds-mono text-ds-fg-subtle', medida.escala)}>{escala.numeros}</div>

          {/* Ponteiro: a seta pousa na faixa e o fio desce até o fim das marcações. */}
          <motion.div className="absolute top-0 -ml-px w-2" style={{ left: posicao, height: SETA + faixa + 4 + marca }}>
            <svg width="10" height={SETA} viewBox={`0 0 10 ${SETA}`} className="absolute top-0 -left-4 fill-ds-fg">
              <path d={`M0 0h10L5 ${SETA}Z`} />
            </svg>
            <span className="absolute inset-x-0 bottom-0 rounded-ds-full bg-ds-fg" style={{ top: SETA - 1 }} />
          </motion.div>
        </div>
      </div>
    </div>
  )
}

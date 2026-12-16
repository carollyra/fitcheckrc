import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useMemo, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type MedidorFitaSize = 'sm' | 'md' | 'lg'
type Nivel = 'baixa' | 'media' | 'alta'

type Medida = {
  /** Distância, em px, entre duas marcas da fita. */
  passo: number
  altura: number
  largura: number
  faixa: number
  fonte: number
  numero: string
  apoio: string
}

const tamanhos: Record<MedidorFitaSize, Medida> = {
  sm: { passo: 5, altura: 36, largura: 200, faixa: 3, fonte: 8, numero: 'text-ds-title1', apoio: 'text-ds-caption1' },
  md: { passo: 7, altura: 48, largura: 280, faixa: 4, fonte: 9.5, numero: 'text-ds-h3', apoio: 'text-ds-footnote' },
  lg: { passo: 9, altura: 64, largura: 360, faixa: 5, fonte: 11, numero: 'text-ds-h2', apoio: 'text-ds-subheadline' },
}

const niveis: Record<Nivel, { faixa: string; texto: string; ponto: string }> = {
  baixa: { faixa: 'fill-ds-danger-solid', texto: 'text-ds-danger-fg', ponto: 'bg-ds-danger-solid' },
  media: { faixa: 'fill-ds-warning-solid', texto: 'text-ds-warning-fg', ponto: 'bg-ds-warning-solid' },
  alta: { faixa: 'fill-ds-success-solid', texto: 'text-ds-success-fg', ponto: 'bg-ds-success-solid' },
}

// Sobra de fita em branco antes do 0 e depois do 100.
const FOLGA = 20
// Mais lenta que a mola dos controles: a fita tem peso.
const molaDaFita = { stiffness: 110, damping: 20, mass: 1 }

export type MedidorFitaProps = {
  /** Aderência de 0 a 100. */
  value: number
  size?: MedidorFitaSize
  /** Texto acima do número. Também nomeia o medidor para leitores de tela. */
  label?: ReactNode
  /** Limites entre aderência baixa, média e alta. */
  thresholds?: [number, number]
  /** Nome de cada nível, mostrado abaixo da fita e lido em `aria-valuetext`. */
  levelLabels?: [string, string, string]
  /** Esconde o texto do nível abaixo da fita. */
  hideLevel?: boolean
  /** Ocupa a largura do contêiner em vez da largura padrão do tamanho. */
  fullWidth?: boolean
  /** Desenrola a fita a partir do zero quando o medidor aparece. */
  animateOnMount?: boolean
  className?: string
  'aria-label'?: string
}

/**
 * Medidor de aderência em fita métrica: a fita desliza sob um ponteiro fixo, como a leitura
 * de uma trena, e o número acompanha contando.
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
  const { passo, altura, faixa } = medida
  const valor = Math.min(100, Math.max(0, Math.round(value)))
  const [limiteMedio, limiteAlto] = thresholds
  const nivel: Nivel = valor < limiteMedio ? 'baixa' : valor < limiteAlto ? 'media' : 'alta'
  const nomeDoNivel = levelLabels[nivel === 'baixa' ? 0 : nivel === 'media' ? 1 : 2]

  const mola = useSpring(animateOnMount && !reduzir ? 0 : valor, molaDaFita)
  useEffect(() => {
    if (reduzir) mola.jump(valor)
    else mola.set(valor)
  }, [mola, valor, reduzir])

  const deslize = useTransform(mola, (atual) => -(FOLGA + atual * passo))
  const contagem = useTransform(mola, (atual) => Math.min(100, Math.max(0, Math.round(atual))))

  const comprimento = 100 * passo + FOLGA * 2
  const fita = useMemo(() => {
    const marcas = []
    const numeros = []
    for (let ponto = 0; ponto <= 100; ponto += 1) {
      const x = FOLGA + ponto * passo
      const dezena = ponto % 10 === 0
      const tamanho = altura * (dezena ? 0.4 : ponto % 5 === 0 ? 0.28 : 0.17)
      marcas.push(
        <line
          key={ponto}
          x1={x}
          x2={x}
          y1={0}
          y2={tamanho}
          strokeWidth={dezena ? 1.5 : 1}
          className={dezena ? 'stroke-ds-fg-secondary' : 'stroke-ds-fg-subtle'}
        />,
      )
      if (dezena) {
        numeros.push(
          <text key={ponto} x={x} y={altura - faixa - altura * 0.14} textAnchor="middle" fontSize={medida.fonte} className="fill-ds-fg-muted font-medium">
            {ponto}
          </text>,
        )
      }
    }
    return { marcas, numeros }
  }, [passo, altura, faixa, medida.fonte])

  const trecho = (inicio: number, fim: number, classe: string) => (
    <rect x={FOLGA + inicio * passo + 1} y={altura - faixa} width={(fim - inicio) * passo - 2} height={faixa} rx={faixa / 2} className={classe} />
  )

  return (
    <div
      role="meter"
      aria-label={resto['aria-label'] ?? (typeof label === 'string' ? label : 'Aderência')}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={valor}
      aria-valuetext={`${valor} de 100, ${nomeDoNivel.toLowerCase()}`}
      style={fullWidth ? undefined : { width: medida.largura }}
      className={cn('inline-flex max-w-full flex-col items-center', fullWidth && 'w-full', className)}
    >
      {label && <span className={cn('font-medium text-ds-fg-muted', medida.apoio)}>{label}</span>}
      <motion.span aria-hidden="true" className={cn('text-ds-fg tabular-nums', medida.numero)}>
        {contagem}
      </motion.span>

      <div aria-hidden="true" className="relative mt-6 w-full">
        <div className="relative w-full overflow-hidden rounded-ds-sm border border-ds-border bg-ds-bg-muted" style={{ height: altura }}>
          <div
            className="absolute inset-0"
            style={{
              maskImage: 'linear-gradient(to right, transparent, #000 22%, #000 78%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, #000 22%, #000 78%, transparent)',
            }}
          >
            <motion.svg
              width={comprimento}
              height={altura}
              viewBox={`0 0 ${comprimento} ${altura}`}
              className="absolute top-0 left-1/2 max-w-none font-ds-sans"
              style={{ x: deslize }}
            >
              <rect x={0.5} y={-1} width={comprimento - 1} height={altura + 2} rx={3} className="fill-ds-surface-raised stroke-ds-border-strong" />
              {fita.marcas}
              {fita.numeros}
              {trecho(0, limiteMedio, niveis.baixa.faixa)}
              {trecho(limiteMedio, limiteAlto, niveis.media.faixa)}
              {trecho(limiteAlto, 100, niveis.alta.faixa)}
            </motion.svg>
          </div>
        </div>
        {/* Ponteiro fixo: a seta entra pela borda de cima e o fio cobre só a zona das marcas. */}
        <svg
          width="12"
          height={altura * 0.5 + 5}
          viewBox={`0 0 12 ${altura * 0.5 + 5}`}
          className="absolute -top-4 left-1/2 -ml-6 fill-ds-fg"
        >
          <path d="M1.2 0h9.6a1 1 0 0 1 .8 1.6L6.8 7.4a1 1 0 0 1-1.6 0L.4 1.6A1 1 0 0 1 1.2 0Z" />
          <rect x="5.25" y="6" width="1.5" height={altura * 0.5 - 1} rx="0.75" />
        </svg>
      </div>

      {!hideLevel && (
        <span className={cn('mt-10 inline-flex items-center gap-6 font-medium transition-colors duration-300 ease-ds', medida.apoio, niveis[nivel].texto)}>
          <span className={cn('size-6 rounded-ds-full transition-colors duration-300 ease-ds', niveis[nivel].ponto)} />
          {nomeDoNivel}
        </span>
      )}
    </div>
  )
}

import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva, duracao, molaSuave } from '../tokens/motion'

export type BarraComparacaoTone = 'marca' | 'neutro'
export type BarrasComparacaoSize = 'md' | 'lg'

export type BarraComparacao = {
  label: string
  value: number
  /** `marca` (vinho) para o lado do Fitcheck, `neutro` para a referência. */
  tone?: BarraComparacaoTone
  /** Marca o valor como exemplo, com a etiqueta ao lado do rótulo e no texto lido por leitores de tela. */
  illustrative?: boolean
}

export type BarrasComparacaoProps = {
  items: BarraComparacao[]
  /** Valor que enche a barra inteira. Por padrão, o maior valor entre os itens. */
  max?: number
  /** Como o valor é escrito: `(v) => `${v} de 6``. Recebe também os valores intermediários da contagem. */
  format?: (value: number) => string
  /** O que as barras medem, para leitores de tela: "Aderência à vaga". */
  label: string
  /** Linha em rótulo sob as barras, para dizer de onde vêm os números. */
  note?: ReactNode
  size?: BarrasComparacaoSize
  className?: string
}

const tamanhos: Record<BarrasComparacaoSize, { trilho: string; valor: string; vao: string }> = {
  md: { trilho: 'h-8', valor: 'text-ds-texto-grande font-semibold', vao: 'gap-20' },
  lg: { trilho: 'h-12', valor: 'text-ds-texto-grande font-semibold', vao: 'gap-28' },
}

const tons: Record<BarraComparacaoTone, string> = {
  marca: 'bg-ds-brand',
  neutro: 'bg-ds-inactive',
}

/** Fração mínima desenhada, para um valor pequeno não sumir do trilho. */
const MINIMO = 0.014

const escreverPadrao = (valor: number) => String(Math.round(valor))

/**
 * Barras horizontais lado a lado, para comparar o Fitcheck com uma referência na mesma escala.
 * Ao mudar os itens, as barras vão do tamanho atual ao novo com a mola suave e os valores contam de novo.
 */
export function BarrasComparacao({ items, max, format = escreverPadrao, label, note, size = 'lg', className }: BarrasComparacaoProps) {
  const reduzir = useReducedMotion() ?? false
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { once: true, amount: 0.4 })
  const teto = max ?? Math.max(...items.map((item) => item.value), 1)
  const medida = tamanhos[size]
  const descricao = `${label}. ${items
    .map((item) => `${item.label}: ${format(item.value)}${item.illustrative ? ' (exemplo ilustrativo)' : ''}`)
    .join('. ')}.`

  return (
    <div ref={raiz} className={cn('flex min-w-0 flex-col gap-24 font-ds-sans', className)}>
      <div role="img" aria-label={descricao} className={cn('flex flex-col', medida.vao)}>
        {items.map((item, indice) => (
          // A chave é a posição: ao trocar o conjunto, a mesma barra continua e anima até o novo valor.
          <Barra key={indice} item={item} teto={teto} format={format} medida={medida} ativa={naTela} reduzir={reduzir} />
        ))}
      </div>
      {note && <p className="ds-rotulo">{note}</p>}
    </div>
  )
}

type BarraProps = {
  item: BarraComparacao
  teto: number
  format: (value: number) => string
  medida: (typeof tamanhos)[BarrasComparacaoSize]
  ativa: boolean
  reduzir: boolean
}

function Barra({ item, teto, format, medida, ativa, reduzir }: BarraProps) {
  const { value, tone = 'neutro' } = item
  const alvo = value <= 0 ? 0 : Math.min(1, Math.max(MINIMO, value / teto))
  const parado = reduzir || !ativa

  const fracao = useSpring(reduzir ? alvo : 0, molaSuave)
  const recorte = useTransform(fracao, (f) => `inset(0 ${(1 - Math.min(1, Math.max(0, f))) * 100}% 0 0 round 999px)`)
  /** Andamento da contagem, de 0 a 1. O número mostrado é o valor final vezes o andamento. */
  const andamento = useMotionValue(reduzir ? 1 : 0)
  const [contado, setContado] = useState(reduzir ? 1 : 0)

  useEffect(() => andamento.on('change', setContado), [andamento])

  useEffect(() => {
    if (reduzir) {
      fracao.jump(alvo)
      andamento.set(1)
      return
    }
    if (!ativa) return
    fracao.set(alvo)
    andamento.set(0)
    const controle = animate(andamento, 1, { duration: duracao.cena, ease: curva })
    return () => controle.stop()
  }, [fracao, andamento, alvo, value, teto, ativa, reduzir])

  return (
    <div aria-hidden="true" data-barra={tone} data-valor={value} className="flex flex-col gap-10">
      <div className="flex items-baseline justify-between gap-16">
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-8 gap-y-2 text-ds-legenda font-medium text-ds-strong">
          {item.label}
          {item.illustrative && <span className="ds-rotulo">Exemplo</span>}
        </span>
        <span data-barra-valor="" className={cn('shrink-0 font-medium text-ds-strong tabular-nums', medida.valor)}>
          {format(parado && !reduzir ? 0 : value * contado)}
        </span>
      </div>
      <div className={cn('relative overflow-hidden rounded-ds-full bg-ds-recessed', medida.trilho)}>
        <motion.div data-barra-cheia="" className={cn('absolute inset-0', tons[tone])} style={{ clipPath: recorte }} />
      </div>
    </div>
  )
}

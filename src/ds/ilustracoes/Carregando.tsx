import { motion, type Variants } from 'framer-motion'
import { cn } from '../../lib/cn'
import { curvaVaiEVolta } from '../tokens/motion'
import { Feixe, Folha, Moldura, legenda, tracoFraco, tracoSutil, volta, type IlustracaoProps } from './comum'

export type CarregandoProps = Omit<IlustracaoProps, 'title' | 'loop'> & {
  /** Texto anunciado por leitores de tela. */
  label?: string
  /** Mostra o texto embaixo do desenho. */
  showLabel?: boolean
  /** Varre sem parar enquanto visível. Com `false`, varre uma vez ao entrar na tela e a cada hover. */
  loop?: boolean
}

const IDA_E_VOLTA = 2.4
const TOPO = 42
const CURSO = 88
const LINHAS = [54, 66, 78, 90, 102, 114, 126]

/* Régua à esquerda da folha: a linha de leitura marca nela a altura em que está lendo. */
const REGUA = Array.from({ length: 12 }, (_, i) => `M${i % 3 === 0 ? 62 : 65} ${TOPO + i * 8}H68`).join('')

/** Indicador grande de carregamento: a linha de leitura varre as linhas de um documento. */
export function Carregando({ label = 'Carregando', showLabel = false, loop = true, className, ...moldura }: CarregandoProps) {
  return (
    <span role="status" className={cn('inline-flex max-w-full', className)}>
      <Moldura duracao={IDA_E_VOLTA} continuo loop={loop} className={className ? 'w-full' : undefined} {...moldura}>
        {(cena) => {
          // Parada, a linha fica no meio da folha: é o quadro que melhor diz "lendo".
          const feixe: Variants = cena.estatico
            ? { repouso: { y: 0 }, vivo: { y: CURSO / 2 } }
            : { repouso: { y: 0, transition: volta }, vivo: { y: [0, CURSO, 0], transition: { duration: IDA_E_VOLTA, ease: curvaVaiEVolta, repeat: loop ? Infinity : 0 } } }
          return (
            <>
              <path {...tracoSutil} d={REGUA} />
              <Folha x={84} y={30} w={72} h={108} />
              <path {...tracoFraco} strokeWidth={1.5} d={LINHAS.map((y, i) => `M96 ${y}H${[138, 126, 144, 118, 140, 130, 110][i]}`).join('')} />
              <motion.g variants={feixe}>
                <Feixe x1={74} x2={166} y={TOPO} />
                <path d={`M58 ${TOPO}h6`} stroke="var(--ds-strong)" strokeWidth={1.5} strokeLinecap="round" />
              </motion.g>
              {showLabel && (
                <text {...legenda} textAnchor="middle" x={120} y={164}>
                  {label.toLowerCase()}
                </text>
              )}
            </>
          )
        }}
      </Moldura>
      <span className="sr-only">{label}</span>
    </span>
  )
}

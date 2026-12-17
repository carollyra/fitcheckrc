import { motion, type Variants } from 'framer-motion'
import { useId } from 'react'
import { molaBrincalhona } from '../tokens/motion'
import { Espectro, Feixe, Folha, janela, Moldura, mono, tracejado, traco, tracoFraco, volta, type IlustracaoProps } from './comum'

export type FeixeLendoVagaProps = IlustracaoProps & {
  /** Até quatro palavras-chave, na ordem em que o feixe as encontra. */
  keywords?: string[]
  /** Total de palavras-chave da vaga, no contador. */
  total?: number
}

const TOTAL = 2.3
const SAIDA = 0.1
const DESCIDA = 1.9
const TOPO = 30
const CURSO = 120

/* Linhas do documento. `bloco` marca onde fica a palavra-chave da linha. */
const LINHAS: Array<{ y: number; riscos: Array<[number, number]>; bloco?: [number, number] }> = [
  { y: 52, riscos: [[40, 70]], bloco: [76, 32] },
  { y: 64, riscos: [[40, 118]] },
  { y: 76, riscos: [[72, 112]], bloco: [40, 26] },
  { y: 88, riscos: [[40, 100]] },
  { y: 100, riscos: [[40, 78]], bloco: [84, 32] },
  { y: 112, riscos: [[40, 118]] },
  { y: 124, riscos: [[40, 58], [100, 116]], bloco: [64, 30] },
  { y: 136, riscos: [[40, 92]] },
]

const MARCADAS = LINHAS.filter((linha) => linha.bloco)
const CORES = ['var(--ds-espectro-ciano)', 'var(--ds-espectro-violeta)', 'var(--ds-espectro-rosa)', 'var(--ds-espectro-laranja)']

/** Momento em que o feixe cruza a altura `y`. */
const passagem = (y: number) => SAIDA + ((y - TOPO) / CURSO) * DESCIDA

const feixe: Variants = {
  repouso: { y: 0, transition: volta },
  vivo: { y: [0, CURSO], transition: { duration: DESCIDA, delay: SAIDA, ease: 'linear' } },
}

/** O feixe de leitura desce pela vaga; cada palavra-chave acende e vira uma tag ao lado. */
export function FeixeLendoVaga({ keywords = ['React', 'SQL', 'Scrum', 'inglês'], total = 6, ...moldura }: FeixeLendoVagaProps) {
  const espectro = `${useId()}-feixe`
  const palavras = keywords.slice(0, MARCADAS.length)
  const momentos = palavras.map((_, i) => passagem(MARCADAS[i].y))

  return (
    <Moldura duracao={TOTAL} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={20} x2={140} />

          <Folha x={28} y={22} w={104} h={136} />
          <text {...mono} fontSize={8} x={40} y={41}>
            vaga_0412
          </text>
          {LINHAS.map((linha) => (
            <path key={linha.y} {...tracoFraco} strokeWidth={1.5} d={linha.riscos.map(([de, ate]) => `M${de} ${linha.y}H${ate}`).join('')} />
          ))}

          {MARCADAS.map((linha, i) => {
            const [x, w] = linha.bloco!
            const achada = i < palavras.length
            return (
              <g key={linha.y}>
                <rect x={x} y={linha.y - 4} width={w} height={8} rx={2.5} fill="var(--ds-bg-subtle)" stroke="var(--ds-border-strong)" strokeWidth={1.25} />
                {achada && (
                  <motion.g variants={v({ repouso: { opacity: 0, transition: volta }, vivo: janela(TOTAL, momentos[i]) })}>
                    <rect x={x} y={linha.y - 4} width={w} height={8} rx={2.5} fill={`url(#${espectro})`} fillOpacity={0.22} stroke={`url(#${espectro})`} strokeWidth={1.25} />
                  </motion.g>
                )}
              </g>
            )
          })}

          {palavras.map((palavra, i) => {
            const y = MARCADAS[i].y
            const largura = Math.round(26 + palavra.length * 5.4)
            return (
              <g key={palavra}>
                <path {...tracejado} d={`M136 ${y}H152`} />
                <rect {...tracejado} x={156} y={y - 9} width={largura} height={18} rx={5} />
                <motion.g
                  variants={v({
                    repouso: { opacity: 0, x: -6, scale: 0.9, transition: volta },
                    vivo: { opacity: 1, x: 0, scale: 1, transition: { ...molaBrincalhona, delay: momentos[i] } },
                  })}
                >
                  <rect {...traco} x={156} y={y - 9} width={largura} height={18} rx={5} fill="var(--ds-surface)" />
                  <circle cx={166} cy={y} r={2.5} fill={CORES[i]} />
                  <text {...mono} fill="var(--ds-fg)" x={174} y={y + 3.2}>
                    {palavra}
                  </text>
                </motion.g>
              </g>
            )
          })}

          {/* Contador: um algarismo por palavra encontrada, trocando quando o feixe passa. */}
          <g {...mono} fontSize={11}>
            {[0, ...momentos].map((momento, i) => (
              <motion.text
                key={i}
                x={156}
                y={156}
                fill="var(--ds-fg)"
                variants={v({ repouso: { opacity: i === 0 ? 1 : 0, transition: volta }, vivo: janela(TOTAL, momento, momentos[i]) })}
              >
                {i}
              </motion.text>
            ))}
            <text x={163.5} y={156}>
              /{total}
            </text>
          </g>

          <motion.g variants={v(feixe)}>
            <Feixe x1={20} x2={140} y={TOPO} espectro={espectro} />
          </motion.g>
        </>
      )}
    </Moldura>
  )
}

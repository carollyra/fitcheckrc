import { motion, type Variants } from 'framer-motion'
import { useId } from 'react'
import { curva, molaSuave } from '../tokens/motion'
import { Espectro, janela, Moldura, mono, tracejado, traco, tracoFraco, volta, type IlustracaoProps } from './comum'

export type DiffReescrevendoProps = IlustracaoProps & {
  /** Identificação da linha, no canto do cartão. */
  label?: string
}

const TOTAL = 2.1
const Y = 98
const INICIO = 74
const VAO = 5

/* Cada bloco é uma palavra: saem três, entram cinco. */
const ANTIGAS = [22, 30, 18]
const NOVAS = [16, 22, 12, 20, 16]
const PRIMEIRA = 0.85
const RITMO = 0.15

const posicoes = (larguras: number[]) => larguras.map((_, i) => INICIO + larguras.slice(0, i).reduce((soma, w) => soma + w + VAO, 0))
const X_ANTIGAS = posicoes(ANTIGAS)
const X_NOVAS = posicoes(NOVAS)
const FIM_ANTIGO = X_ANTIGAS[ANTIGAS.length - 1] + ANTIGAS[ANTIGAS.length - 1]
const FIM_NOVO = X_NOVAS[NOVAS.length - 1] + NOVAS[NOVAS.length - 1]
const CURSOR = INICIO - 2.5

/* O cursor salta para o fim de cada palavra nova, como quem digita, e pisca no final. */
const saltos = NOVAS.map((w, i) => ({ t: PRIMEIRA + i * RITMO, x: X_NOVAS[i] + w + 2.5 - CURSOR }))
const cursor: Variants = {
  repouso: { x: 0, opacity: 1, transition: volta },
  vivo: {
    x: [0, ...saltos.flatMap((salto, i) => [i === 0 ? 0 : saltos[i - 1].x, salto.x]), saltos[saltos.length - 1].x],
    opacity: [1, 1, 0, 1, 0, 1],
    transition: {
      x: { duration: TOTAL, ease: 'linear', times: [0, ...saltos.flatMap((salto) => [(salto.t - 0.03) / TOTAL, salto.t / TOTAL]), 1] },
      opacity: { duration: TOTAL, ease: 'linear', times: [0, 0.76, 0.8, 0.86, 0.9, 0.96] },
    },
  },
}

const antigo: Variants = {
  repouso: { opacity: 1, y: 0, transition: volta },
  vivo: { opacity: [1, 1, 0], y: [0, 0, -7], transition: { duration: 0.75, times: [0, 0.67, 1], ease: curva } },
}
const risco: Variants = {
  repouso: { pathLength: 0, opacity: 0, transition: volta },
  vivo: { pathLength: [0, 1], opacity: 1, transition: { duration: 0.35, delay: 0.1, ease: curva, opacity: { duration: 0.05, delay: 0.1 } } },
}
const fundo: Variants = {
  repouso: { opacity: 0, scaleX: 0, transition: volta },
  vivo: { opacity: 1, scaleX: 1, transition: { duration: RITMO * NOVAS.length, delay: PRIMEIRA - 0.05, ease: 'linear', opacity: { duration: 0.1, delay: PRIMEIRA - 0.05 } } },
}
const resto: Variants = { repouso: { x: 0, transition: volta }, vivo: { x: FIM_NOVO - FIM_ANTIGO + 4, transition: { ...molaSuave, delay: 0.7 } } }

/** Uma linha do currículo sendo reescrita: o trecho antigo é riscado e sai, o novo entra no lugar. */
export function DiffReescrevendo({ label = 'exp_02 · L12', ...moldura }: DiffReescrevendoProps) {
  const espectro = `${useId()}-diff`
  const fimDaCena = PRIMEIRA + RITMO * (NOVAS.length - 1)

  return (
    <Moldura duracao={TOTAL} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={INICIO - 4} x2={FIM_NOVO + 6} />

          <rect {...traco} x={20} y={30} width={200} height={120} rx={8} fill="var(--ds-surface)" />
          <text {...mono} x={32} y={51}>
            {label}
          </text>
          <g {...mono} textAnchor="end">
            <text x={193} y={51}>
              −{ANTIGAS.length} /
            </text>
            <motion.text x={208} y={51} variants={v({ repouso: { opacity: 1, transition: volta }, vivo: janela(TOTAL, 0, fimDaCena) })}>
              +{NOVAS.length}
            </motion.text>
            <motion.text x={208} y={51} fill={`url(#${espectro})`} variants={v({ repouso: { opacity: 0, transition: volta }, vivo: janela(TOTAL, fimDaCena) })}>
              +{NOVAS.length}
            </motion.text>
          </g>
          <path {...tracejado} d="M32 62H208" />

          <path {...tracoFraco} strokeWidth={1.5} d={`M32 78H196M32 ${Y}H66M32 118H170M32 134H120`} />

          <motion.path variants={v(resto)} {...tracoFraco} strokeWidth={1.5} d={`M${FIM_ANTIGO + 8} ${Y}h16`} />

          <motion.rect
            variants={v(fundo)}
            style={{ originX: 0 }}
            x={INICIO - 3}
            y={Y - 8}
            width={FIM_NOVO - INICIO + 8}
            height={16}
            rx={4}
            fill={`url(#${espectro})`}
            fillOpacity={0.18}
          />

          <motion.g variants={v(antigo)}>
            {ANTIGAS.map((w, i) => (
              <rect key={i} x={X_ANTIGAS[i]} y={Y - 4} width={w} height={8} rx={2.5} fill="var(--ds-border-strong)" />
            ))}
            <motion.path variants={v(risco)} {...traco} d={`M${INICIO - 2} ${Y}H${FIM_ANTIGO + 2}`} />
          </motion.g>

          {NOVAS.map((w, i) => (
            <motion.rect
              key={i}
              variants={v({ repouso: { opacity: 0, y: 4, transition: volta }, vivo: { opacity: 1, y: 0, transition: { ...molaSuave, delay: PRIMEIRA + i * RITMO } } })}
              x={X_NOVAS[i]}
              y={Y - 4}
              width={w}
              height={8}
              rx={2.5}
              fill="var(--ds-fg)"
            />
          ))}

          <motion.path variants={v(cursor)} d={`M${CURSOR} ${Y - 7}v14`} stroke={`url(#${espectro})`} strokeWidth={1.5} strokeLinecap="round" />
        </>
      )}
    </Moldura>
  )
}

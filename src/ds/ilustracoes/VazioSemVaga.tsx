import { motion, type Variants } from 'framer-motion'
import { useId } from 'react'
import { Espectro, janela, Moldura, mono, tracejado, traco, tracoSutil, volta, type IlustracaoProps } from './comum'

export type VazioSemVagaProps = IlustracaoProps & {
  /** O que o cursor digita no campo durante a cena. Até 20 caracteres. */
  placeholder?: string
}

const TOTAL = 2.2
const PRIMEIRA = 0.2
const RITMO = 0.09
const LETRA = 6.1
const X_TEXTO = 58

/* Tags fantasma: o que a análise vai encontrar quando a vaga chegar. */
const FANTASMAS = [
  { x: 28, y: 98, w: 50 },
  { x: 86, y: 98, w: 64 },
  { x: 158, y: 98, w: 42 },
  { x: 28, y: 126, w: 58 },
  { x: 94, y: 126, w: 46 },
]

/** Estado vazio de vaga: o campo do link esperando, com o cursor piscando, e as tags que ainda não existem. */
export function VazioSemVaga({ placeholder = 'https://', ...moldura }: VazioSemVagaProps) {
  const espectro = `${useId()}-vaga`
  const letras = [...placeholder.slice(0, 20)]
  const fimDaDigitacao = PRIMEIRA + letras.length * RITMO

  /* O cursor anda uma letra por vez e depois pisca duas vezes no fim. */
  const passos = letras.map((_, i) => ({ t: PRIMEIRA + (i + 1) * RITMO, x: (i + 1) * LETRA }))
  const fimX = passos.length ? passos[passos.length - 1].x : 0
  const cursor: Variants = {
    repouso: { x: 0, opacity: 1, transition: volta },
    vivo: {
      x: [0, ...passos.flatMap((passo, i) => [i === 0 ? 0 : passos[i - 1].x, passo.x]), fimX],
      opacity: [1, 1, 0, 1, 0, 1],
      transition: {
        x: { duration: TOTAL, ease: 'linear', times: [0, ...passos.flatMap((passo) => [(passo.t - 0.02) / TOTAL, passo.t / TOTAL]), 1] },
        opacity: { duration: TOTAL, ease: 'linear', times: [0, 0.6, 0.66, 0.76, 0.82, 0.92] },
      },
    },
  }

  return (
    <Moldura duracao={TOTAL} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={28} x2={212} />

          <rect {...traco} x={28} y={40} width={184} height={36} rx={8} fill="var(--ds-surface)" />
          {/* Elo de link, à esquerda do campo. */}
          <path {...tracoSutil} d="M44.5 60.5l-1.6 1.6a3.2 3.2 0 0 1 -4.5 -4.5l3.2 -3.2a3.2 3.2 0 0 1 4.5 0M43.5 55.5l1.6 -1.6a3.2 3.2 0 0 1 4.5 4.5l-3.2 3.2a3.2 3.2 0 0 1 -4.5 0" />

          {letras.map((letra, i) => (
            <motion.text
              key={i}
              {...mono}
              fontSize={10}
              fill="var(--ds-fg)"
              x={X_TEXTO + i * LETRA}
              y={61.5}
              variants={v({ repouso: { opacity: 0, transition: volta }, vivo: janela(TOTAL, PRIMEIRA + (i + 1) * RITMO) })}
            >
              {letra}
            </motion.text>
          ))}
          <motion.path variants={v(cursor)} d={`M${X_TEXTO} 51v14`} stroke={`url(#${espectro})`} strokeWidth={1.5} strokeLinecap="round" />

          {FANTASMAS.map((tag, i) => (
            <g key={i}>
              <rect {...tracejado} x={tag.x} y={tag.y} width={tag.w} height={20} rx={5} />
              <circle cx={tag.x + 10} cy={tag.y + 10} r={2} fill="var(--ds-border-strong)" />
              <path {...tracejado} strokeDasharray={undefined} strokeWidth={1.5} d={`M${tag.x + 17} ${tag.y + 10}H${tag.x + tag.w - 9}`} />
              {/* Depois da digitação, um brilho em espectro percorre as tags, uma por vez. */}
              <motion.rect
                x={tag.x}
                y={tag.y}
                width={tag.w}
                height={20}
                rx={5}
                stroke={`url(#${espectro})`}
                strokeWidth={1.25}
                strokeDasharray="3 3"
                variants={v({
                  repouso: { opacity: 0, transition: volta },
                  vivo: janela(TOTAL, fimDaDigitacao + 0.1 + i * 0.14, i === 0 ? undefined : fimDaDigitacao + 0.4 + i * 0.14),
                })}
              />
            </g>
          ))}
        </>
      )}
    </Moldura>
  )
}

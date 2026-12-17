import { motion, type Variant } from 'framer-motion'
import { useId } from 'react'
import { curva } from '../tokens/motion'
import { Espectro, Folha, Moldura, mono, tracejado, tracoFraco, volta, type IlustracaoProps } from './comum'

export type VersoesEmpilhandoProps = IlustracaoProps & {
  /** Uma etiqueta por folha, da de baixo para a de cima. Até três. */
  labels?: string[]
}

const FOLHA = { w: 96, h: 104 }
const RITMO = 0.28
// Com mais folhas, as de cima cobririam as etiquetas das de baixo.
const MAXIMO = 3

/* A borda da folha de cima, no mesmo contorno da folha, para o traço em espectro correr por ela. */
const BORDA = `M4 0H${FOLHA.w - 12}L${FOLHA.w} 12V${FOLHA.h - 4}Q${FOLHA.w} ${FOLHA.h} ${FOLHA.w - 4} ${FOLHA.h}H4Q0 ${FOLHA.h} 0 ${FOLHA.h - 4}V4Q0 0 4 0Z`

/* A folha some num instante e cai de novo no lugar a partir de `inicio`. Tudo em quadros, para ela esperar a vez já fora de cena. */
function queda(inicio: number): Variant {
  const total = inicio + 0.55
  const tempos = [0, 0.1 / total, inicio / total, 1]
  return {
    opacity: [1, 0, 0, 1],
    y: [0, 0, -22, 0],
    rotate: [0, 0, 7, 0],
    transition: { duration: total, times: tempos, ease: ['linear', 'linear', curva] },
  }
}

/** Folhas de currículo em leque, uma versão por vaga. A de cima, a mais recente, ganha a borda em espectro. */
export function VersoesEmpilhando({ labels = ['v1 · Nubank', 'v2 · iFood', 'v3 · Itaú'], ...moldura }: VersoesEmpilhandoProps) {
  const espectro = `${useId()}-versoes`
  const etiquetas = labels.slice(0, MAXIMO)
  const ultima = etiquetas.length - 1
  const vaos = Math.max(1, ultima)
  const passoX = Math.min(28, 60 / vaos)
  const passoY = Math.min(20, 42 / vaos)
  // O leque inteiro fica centrado no quadro, qualquer que seja o número de folhas.
  const x0 = (240 - FOLHA.w - passoX * ultima) / 2
  const y0 = (180 - FOLHA.h - passoY * ultima) / 2
  const bordaEm = RITMO * ultima + 0.45

  return (
    <Moldura duracao={bordaEm + 0.9} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={0} y1={0} x2={FOLHA.w} y2={FOLHA.h} />

          {etiquetas.map((etiqueta, i) => {
            const deCima = i === ultima
            const giro = ultima === 0 ? 0 : -6 + (10 * i) / ultima
            return (
              <g key={i} transform={`translate(${x0 + passoX * i} ${y0 + passoY * i}) rotate(${giro} ${FOLHA.w / 2} ${FOLHA.h / 2})`}>
                <motion.g
                  variants={v(i === 0 ? undefined : { repouso: { opacity: 1, y: 0, rotate: 0, transition: volta }, vivo: queda(RITMO * (i - 1) + 0.15) })}
                >
                  <Folha x={0} y={0} w={FOLHA.w} h={FOLHA.h} stroke={deCima ? 'var(--ds-fg)' : 'var(--ds-fg-subtle)'} />
                  <text {...mono} fontSize={8.5} fill={deCima ? 'var(--ds-fg)' : 'var(--ds-fg-subtle)'} x={10} y={15}>
                    {etiqueta}
                  </text>
                  <path {...tracejado} d={`M10 22H${FOLHA.w - 14}`} />
                  <path {...tracoFraco} strokeWidth={1.5} d="M10 36H70M10 48H82M10 60H58M10 72H78M10 84H46" />
                  {deCima && (
                    <>
                      <motion.path
                        d={BORDA}
                        stroke={`url(#${espectro})`}
                        strokeWidth={1.75}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        variants={v({
                          repouso: { pathLength: 0, opacity: 0, transition: { opacity: volta, pathLength: { duration: 0, delay: 0.25 } } },
                          vivo: { pathLength: [0, 1], opacity: 1, transition: { duration: 0.9, delay: bordaEm, ease: curva, opacity: { duration: 0.05, delay: bordaEm } } },
                        })}
                      />
                      {/* O detalhe em espectro do repouso: o ponto que marca a versão atual. */}
                      <circle cx={FOLHA.w - 20} cy={12} r={2.5} fill={`url(#${espectro})`} />
                    </>
                  )}
                </motion.g>
              </g>
            )
          })}
        </>
      )}
    </Moldura>
  )
}

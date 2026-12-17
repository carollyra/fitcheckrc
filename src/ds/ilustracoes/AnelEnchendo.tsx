import { animate, motion, useMotionValue, useTransform, type Variants } from 'framer-motion'
import { useEffect, useId } from 'react'
import { curva } from '../tokens/motion'
import { Espectro, Moldura, mono, tracoFraco, tracoSutil, volta, type Fase, type IlustracaoProps } from './comum'

export type AnelEnchendoProps = IlustracaoProps & {
  /** Nota de 0 a 100 em que o anel para. */
  value?: number
}

const SUBIDA = 1.4
const SAIDA = 0.15
const CX = 120
const CY = 90
const RAIO = 50

const ponto = (unidade: number, raio: number) => {
  const angulo = (unidade / 100) * Math.PI * 2 - Math.PI / 2
  return [CX + Math.cos(angulo) * raio, CY + Math.sin(angulo) * raio].map((n) => Math.round(n * 100) / 100)
}

/* Régua ao redor: um risco a cada 2 pontos, mais comprido a cada 10. */
const risco = (unidade: number, ate: number) => `M${ponto(unidade, 64).join(' ')}L${ponto(unidade, ate).join(' ')}`
const UNIDADES = Array.from({ length: 50 }, (_, i) => i * 2)
const RISCOS_CURTOS = UNIDADES.filter((u) => u % 10 !== 0).map((u) => risco(u, 67)).join('')
const RISCOS_LONGOS = UNIDADES.filter((u) => u % 10 === 0).map((u) => risco(u, 70)).join('')
const MARCAS = [0, 25, 50, 75]

function Numero({ value, fase, estatico }: { value: number; fase: Fase; estatico: boolean }) {
  const contagem = useMotionValue(value)
  const texto = useTransform(contagem, (atual) => Math.round(atual))

  useEffect(() => {
    if (estatico || fase === 'repouso') {
      contagem.set(value)
      return
    }
    const controle = animate(contagem, [0, value], { duration: SUBIDA, delay: SAIDA, ease: curva })
    return () => controle.stop()
  }, [contagem, value, fase, estatico])

  return (
    <motion.text className="font-ds-mono" fontSize={30} fontWeight={500} fill="var(--ds-fg)" textAnchor="middle" x={CX} y={CY + 7}>
      {texto}
    </motion.text>
  )
}

/** Anel de nota: o arco enche em espectro enquanto o número conta até a nota. */
export function AnelEnchendo({ value = 92, ...moldura }: AnelEnchendoProps) {
  const espectro = `${useId()}-anel`
  const nota = Math.min(100, Math.max(0, Math.round(value)))
  const [fimX, fimY] = ponto(nota, RAIO)

  const arco: Variants = {
    repouso: { opacity: 0, pathLength: 0, transition: { opacity: volta, pathLength: { duration: 0, delay: 0.25 } } },
    vivo: { opacity: nota > 0 ? 1 : 0, pathLength: [0, nota / 100], transition: { duration: SUBIDA, delay: SAIDA, ease: curva, opacity: { duration: 0.1 } } },
  }
  const marca: Variants = { repouso: { opacity: 1, transition: volta }, vivo: { opacity: 0, transition: { duration: 0.1 } } }

  return (
    <Moldura duracao={SAIDA + SUBIDA} {...moldura}>
      {({ fase, estatico, v }) => (
        <>
          <Espectro id={espectro} x1={CX - RAIO} y1={CY - RAIO} x2={CX + RAIO} y2={CY + RAIO} />

          <path {...tracoFraco} d={RISCOS_CURTOS} />
          <path {...tracoSutil} d={RISCOS_LONGOS} />
          {MARCAS.map((unidade) => {
            const [x, y] = ponto(unidade, 79)
            return (
              <text key={unidade} {...mono} fontSize={8} textAnchor="middle" x={x} y={y + 3}>
                {unidade}
              </text>
            )
          })}

          <circle cx={CX} cy={CY} r={RAIO} stroke="var(--ds-border)" strokeWidth={6} />
          <g transform={`rotate(-90 ${CX} ${CY})`}>
            {/* No repouso a nota já está lá, em traço fino e neutro. */}
            <circle {...tracoSutil} cx={CX} cy={CY} r={RAIO} pathLength={100} strokeDasharray={`${nota} 100`} strokeLinecap="butt" />
            <motion.circle cx={CX} cy={CY} r={RAIO} stroke={`url(#${espectro})`} strokeWidth={6} strokeLinecap="round" variants={v(arco)} />
          </g>
          <motion.circle cx={fimX} cy={fimY} r={3} fill={`url(#${espectro})`} variants={v(marca)} />

          <Numero value={nota} fase={fase} estatico={estatico} />
          <text {...mono} textAnchor="middle" x={CX} y={CY + 22}>
            /100
          </text>
        </>
      )}
    </Moldura>
  )
}

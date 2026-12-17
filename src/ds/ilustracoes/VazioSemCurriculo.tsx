import { motion, type Variants } from 'framer-motion'
import { useId } from 'react'
import { molaBrincalhona, molaSuave } from '../tokens/motion'
import { Espectro, Folha, MarcasRegistro, Moldura, mono, traco, tracoFraco, volta, type IlustracaoProps } from './comum'

export type VazioSemCurriculoProps = IlustracaoProps & {
  /** Formatos aceitos, em mono embaixo da moldura. Passe `null` para esconder. */
  caption?: string | null
}

const TOTAL = 1.3

const seta: Variants = { repouso: { y: 0, transition: volta }, vivo: { y: -8, transition: { ...molaBrincalhona, delay: 0.1 } } }
const setaViva: Variants = { repouso: { opacity: 0, transition: volta }, vivo: { opacity: 1, transition: { duration: 0.2, delay: 0.1 } } }
const marcas: Variants = { repouso: { scale: 1, transition: volta }, vivo: { scale: 1.06, transition: molaSuave } }
const linha = (ordem: number): Variants => ({
  repouso: { opacity: 0, pathLength: 0, transition: volta },
  vivo: { opacity: 1, pathLength: 1, transition: { duration: 0.4, delay: 0.35 + ordem * 0.12, ease: 'easeOut' } },
})

const SETA = 'M120 104V82M112 90l8 -8 8 8'

/** Estado vazio de currículo: a moldura tracejada de um documento que ainda não chegou. */
export function VazioSemCurriculo({ caption = 'pdf · docx', ...moldura }: VazioSemCurriculoProps) {
  const espectro = `${useId()}-curriculo`

  return (
    <Moldura duracao={TOTAL} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={104} y1={110} x2={136} y2={74} />

          <motion.g variants={v(marcas)}>
            <MarcasRegistro x={68} y={22} w={104} h={124} />
          </motion.g>
          <Folha x={84} y={34} w={72} h={100} tracejada stroke="var(--ds-fg-subtle)" fill="none" />

          {/* No hover, as linhas do documento que vai chegar se desenham em volta da seta. */}
          <motion.path variants={v(linha(0))} {...tracoFraco} strokeWidth={1.5} d="M96 52H130" />
          <motion.path variants={v(linha(1))} {...tracoFraco} strokeWidth={1.5} d="M96 62H118" />
          <motion.path variants={v(linha(2))} {...tracoFraco} strokeWidth={1.5} d="M96 122H140" />

          <motion.g variants={v(seta)}>
            <path {...traco} strokeWidth={1.5} stroke="var(--ds-fg-subtle)" d={SETA} />
            <motion.path variants={v(setaViva)} {...traco} strokeWidth={1.5} stroke={`url(#${espectro})`} d={SETA} />
          </motion.g>
          <path d="M110 112H130" stroke={`url(#${espectro})`} strokeWidth={1.5} strokeLinecap="round" />

          {caption && (
            <text {...mono} fontSize={8.5} textAnchor="middle" x={120} y={168}>
              {caption}
            </text>
          )}
        </>
      )}
    </Moldura>
  )
}

import { motion, type Variants } from 'framer-motion'
import { useId } from 'react'
import { molaBrincalhona, molaSuave } from '../tokens/motion'
import { Espectro, janela, Moldura, mono, tracejado, traco, volta, type IlustracaoProps } from './comum'

export type TagAdicionadaProps = IlustracaoProps & {
  /** Texto da tag que entra. Até 7 letras cabem na fileira. */
  label?: string
}

const TOTAL = 1.5
const ENTRADA = 0.25
const TROCA = 0.5

/* Duas fileiras: cinco tags que o currículo já tem e, por último, a vaga da nova. */
const TAGS = [
  { x: 30, y: 58, w: 62, texto: 'Python' },
  { x: 100, y: 58, w: 45, texto: 'SQL' },
  { x: 153, y: 58, w: 57, texto: 'Scrum' },
  { x: 21, y: 90, w: 57, texto: 'Figma' },
  { x: 86, y: 90, w: 62, texto: 'inglês' },
]
const NOVA = { x: 156, y: 90, w: 64, h: 22 }
const PASSOS = TAGS.length + 1
const PASSO = { w: 26, vao: 4.8 }

const tagNova: Variants = {
  repouso: { opacity: 0, scale: 0.7, y: 6, transition: volta },
  vivo: { opacity: 1, scale: 1, y: 0, transition: { ...molaBrincalhona, delay: ENTRADA } },
}
const fantasma: Variants = { repouso: { opacity: 1, transition: volta }, vivo: { opacity: 0, transition: { duration: 0.15, delay: ENTRADA } } }
const ultimoPasso: Variants = {
  repouso: { opacity: 0, scaleX: 0, transition: volta },
  vivo: { opacity: 1, scaleX: 1, transition: { ...molaSuave, delay: TROCA } },
}

function Mais({ x, y, stroke }: { x: number; y: number; stroke: string }) {
  return <path d={`M${x - 3} ${y}h6M${x} ${y - 3}v6`} stroke={stroke} strokeWidth={1.5} strokeLinecap="round" />
}

/** Uma nova tag entra na fileira com a borda em espectro, e o contador fecha a conta. */
export function TagAdicionada({ label = 'Kanban', ...moldura }: TagAdicionadaProps) {
  const id = useId()
  const espectro = `${id}-tag`
  const espectroRegua = `${id}-regua`
  const centro = NOVA.y + NOVA.h / 2
  const xUltimo = 30 + (PASSOS - 1) * (PASSO.w + PASSO.vao)

  return (
    <Moldura duracao={TOTAL} {...moldura}>
      {({ v }) => (
        <>
          <Espectro id={espectro} x1={NOVA.x} y1={NOVA.y} x2={NOVA.x + NOVA.w} y2={NOVA.y + NOVA.h} />
          <Espectro id={espectroRegua} x1={xUltimo} x2={xUltimo + PASSO.w} />

          <text {...mono} fontSize={8} letterSpacing="0.06em" x={30} y={38}>
            PALAVRAS-CHAVE
          </text>
          <g {...mono} fontSize={11} textAnchor="end">
            <motion.text x={196.5} y={38} fill="var(--ds-fg)" variants={v({ repouso: { opacity: 1, transition: volta }, vivo: janela(TOTAL, 0, TROCA) })}>
              {PASSOS - 1}
            </motion.text>
            <motion.text x={196.5} y={38} fill="var(--ds-fg)" variants={v({ repouso: { opacity: 0, transition: volta }, vivo: janela(TOTAL, TROCA) })}>
              {PASSOS}
            </motion.text>
            <text x={210} y={38}>
              /{PASSOS}
            </text>
          </g>

          {TAGS.map((tag) => (
            <g key={tag.texto}>
              <rect {...traco} stroke="var(--ds-border-strong)" fill="var(--ds-surface)" x={tag.x} y={tag.y} width={tag.w} height={22} rx={6} />
              <circle cx={tag.x + 11} cy={tag.y + 11} r={2.5} fill="var(--ds-fg-subtle)" />
              <text {...mono} fill="var(--ds-fg)" x={tag.x + 19} y={tag.y + 14.2}>
                {tag.texto}
              </text>
            </g>
          ))}

          {/* A vaga da tag que falta: tracejada, com o único detalhe em espectro do repouso. */}
          <motion.g variants={v(fantasma)}>
            <rect {...tracejado} x={NOVA.x} y={NOVA.y} width={NOVA.w} height={NOVA.h} rx={6} />
            <Mais x={NOVA.x + NOVA.w / 2} y={centro} stroke={`url(#${espectro})`} />
          </motion.g>
          <motion.g variants={v(tagNova)}>
            <rect x={NOVA.x} y={NOVA.y} width={NOVA.w} height={NOVA.h} rx={6} fill="var(--ds-surface)" stroke={`url(#${espectro})`} strokeWidth={1.5} />
            <Mais x={NOVA.x + 11} y={centro} stroke={`url(#${espectro})`} />
            <text {...mono} fill="var(--ds-fg)" x={NOVA.x + 19} y={NOVA.y + 14.2}>
              {label}
            </text>
          </motion.g>

          {/* Régua de progresso: um passo por palavra-chave. */}
          {Array.from({ length: PASSOS }, (_, i) => {
            const x = 30 + i * (PASSO.w + PASSO.vao)
            const ultimo = i === PASSOS - 1
            return (
              <g key={i}>
                <rect x={x} y={134} width={PASSO.w} height={3} rx={1.5} fill={ultimo ? 'var(--ds-border-strong)' : 'var(--ds-fg)'} />
                {ultimo && <motion.rect x={x} y={134} width={PASSO.w} height={3} rx={1.5} fill={`url(#${espectroRegua})`} style={{ originX: 0 }} variants={v(ultimoPasso)} />}
              </g>
            )
          })}
        </>
      )}
    </Moldura>
  )
}

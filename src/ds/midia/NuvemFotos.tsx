import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, useState, type PointerEvent } from 'react'
import { cn } from '../../lib/cn'
import { useSemHover } from '../fundos/comum'
import { molaSuave } from '../tokens/motion'
import { Placeholder, type MidiaItem, type PlaceholderPattern } from './Placeholder'

const MAXIMO = 6
/** Quanto cada foto anda para o lado ao espalhar, em fração da própria largura. */
const PASSO = 0.62
/** Giro e subida de cada foto quando espalhada. Pequenos e fixos, para a nuvem ser sempre a mesma. */
const GIROS = [-5, 3, -2, 4, -3, 5]
const SUBIDAS = [4, -7, 5, -4, 7, -5]

export type NuvemFotosProps = {
  /** De 3 a 6 fotos. Cada uma aceita `src` e `alt`; sem `src`, mostra o bloco neutro. */
  items: MidiaItem[]
  /** Largura de cada foto, em px. A nuvem encolhe junto se o contêiner for menor. */
  size?: number
  /** Proporção das fotos, como "4 / 5". */
  ratio?: string
  pattern?: PlaceholderPattern
  /** Força a nuvem aberta ou fechada. Sem ela, abre no hover e no foco (no toque, ao entrar na tela). */
  spread?: boolean
  className?: string
  /** Nome do conjunto para leitores de tela. */
  'aria-label'?: string
}

/** Pilha de fotos que se espalha em leque no hover ou no foco e se junta de novo ao sair. */
export function NuvemFotos({ items, size = 148, ratio = '4 / 5', pattern, spread, className, ...resto }: NuvemFotosProps) {
  const reduzir = useReducedMotion()
  const semHover = useSemHover()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { amount: 0.6 })
  const [sobre, setSobre] = useState(false)
  const [comFoco, setComFoco] = useState(false)

  const fotos = items.slice(0, MAXIMO)
  const meio = (fotos.length - 1) / 2
  // Com movimento reduzido a nuvem já nasce aberta: nada fica escondido atrás de um gesto.
  const aberta = spread ?? (reduzir || sobre || comFoco || (semHover && naTela))

  // A caixa tem o tamanho da nuvem aberta, então abrir não empurra o que está em volta.
  const largura = size * (1 + PASSO * (fotos.length - 1))
  const [proporcaoL, proporcaoA] = ratio.split('/').map(Number)
  const alturaDaFoto = size * ((proporcaoA || 5) / (proporcaoL || 4))

  const entrar = (evento: PointerEvent<HTMLDivElement>) => {
    if (evento.pointerType !== 'touch') setSobre(true)
  }

  return (
    <div
      ref={raiz}
      role="group"
      aria-label={resto['aria-label'] ?? 'Fotos'}
      tabIndex={0}
      onPointerEnter={entrar}
      onPointerLeave={() => setSobre(false)}
      onFocus={() => setComFoco(true)}
      onBlur={() => setComFoco(false)}
      data-aberta={aberta}
      className={cn('ds-foco relative w-full rounded-ds-md', className)}
      style={{ maxWidth: largura, aspectRatio: `${largura} / ${alturaDaFoto * 1.3}` }}
    >
      {fotos.map((foto, indice) => {
        const lado = indice - meio
        return (
          // O invólucro centraliza; o giro e o deslocamento ficam só na foto.
          <div key={indice} className="pointer-events-none absolute inset-0 flex items-center justify-center" style={{ zIndex: indice }}>
            <motion.div
              data-nuvem-foto
              className="rounded-ds-sm border border-ds-border bg-ds-surface p-4 shadow-ds-2"
              style={{ width: `${(size / largura) * 100}%` }}
              initial={false}
              animate={
                aberta
                  ? { x: `${lado * PASSO * 100}%`, y: `${SUBIDAS[indice]}%`, rotate: GIROS[indice] }
                  : { x: `${lado * 5}%`, y: '0%', rotate: lado * 3 }
              }
              transition={reduzir ? { duration: 0 } : { ...molaSuave, delay: Math.abs(lado) * 0.025 }}
            >
              <Placeholder {...foto} pattern={pattern} ratio={ratio} className="rounded-ds-xs" />
            </motion.div>
          </div>
        )
      })}
    </div>
  )
}

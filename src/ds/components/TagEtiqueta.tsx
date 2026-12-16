import { AnimatePresence, motion, useAnimationControls, useReducedMotion } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState, type MouseEventHandler, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva, duracao, molaBrincalhona, molaSuave } from '../tokens/motion'

export type TagEtiquetaState = 'apagada' | 'acesa' | 'faltando' | 'sugerida'
export type TagEtiquetaSize = 'sm' | 'md' | 'lg'

type Medida = {
  altura: number
  /** Tamanho do corte nos cantos do lado do furo. */
  chanfro: number
  raio: number
  furoX: number
  furo: number
  cordao: number
  /** Recuos do texto: depois do furo e na ponta direita. */
  antes: number
  depois: number
  marca: number
  texto: string
}

const tamanhos: Record<TagEtiquetaSize, Medida> = {
  sm: { altura: 24, chanfro: 6, raio: 5, furoX: 9.5, furo: 2.25, cordao: 11, antes: 18, depois: 9, marca: 9, texto: 'text-ds-caption1' },
  md: { altura: 32, chanfro: 8, raio: 6, furoX: 12.5, furo: 3, cordao: 14, antes: 23, depois: 12, marca: 10, texto: 'text-ds-footnote' },
  lg: { altura: 40, chanfro: 10, raio: 8, furoX: 15.5, furo: 3.5, cordao: 17, antes: 28, depois: 16, marca: 12, texto: 'text-ds-subheadline' },
}

type Tom = { fundo: string; fundoHover: string; borda: string; texto: string; tracejada: boolean; leitura: string }

const estados: Record<TagEtiquetaState, Tom> = {
  apagada: {
    fundo: 'fill-ds-bg-muted',
    fundoHover: 'group-hover/etiqueta:fill-ds-border',
    borda: 'stroke-ds-border-strong',
    texto: 'text-ds-fg-muted',
    tracejada: false,
    leitura: 'não encontrada',
  },
  acesa: {
    fundo: 'fill-ds-brand-subtle',
    fundoHover: 'group-hover/etiqueta:fill-ds-brand-subtle-hover',
    borda: 'stroke-ds-brand/55',
    texto: 'text-ds-brand-fg',
    tracejada: false,
    leitura: 'encontrada',
  },
  faltando: {
    fundo: 'fill-ds-danger-bg',
    fundoHover: 'group-hover/etiqueta:fill-ds-danger-bg',
    borda: 'stroke-ds-danger-solid/80',
    texto: 'text-ds-danger-fg',
    tracejada: true,
    leitura: 'falta no currículo',
  },
  sugerida: {
    fundo: 'fill-ds-brand-subtle/0',
    fundoHover: 'group-hover/etiqueta:fill-ds-brand-subtle',
    borda: 'stroke-ds-brand/80',
    texto: 'text-ds-brand-fg',
    tracejada: true,
    leitura: 'sugestão, adicionar',
  },
}

/** Ponto a `distancia` de (x, y) na direção de (alvoX, alvoY). */
function rumo(x: number, y: number, alvoX: number, alvoY: number, distancia: number) {
  const comprimento = Math.hypot(alvoX - x, alvoY - y) || 1
  const passo = Math.min(distancia, comprimento / 2) / comprimento
  return `${(x + (alvoX - x) * passo).toFixed(2)} ${(y + (alvoY - y) * passo).toFixed(2)}`
}

/** Silhueta da etiqueta: retângulo com os dois cantos do lado do furo cortados e todos os vértices amaciados. */
function silhueta(largura: number, { altura, chanfro, raio }: Medida) {
  const meio = 0.5
  const vertices: Array<[number, number, number]> = [
    [meio + chanfro, meio, 2],
    [largura - meio, meio, raio],
    [largura - meio, altura - meio, raio],
    [meio + chanfro, altura - meio, 2],
    [meio, altura - meio - chanfro, 2],
    [meio, meio + chanfro, 2],
  ]
  const total = vertices.length
  return (
    vertices
      .map(([x, y, curvatura], indice) => {
        const [antesX, antesY] = vertices[(indice + total - 1) % total]
        const [depoisX, depoisY] = vertices[(indice + 1) % total]
        return `${indice === 0 ? 'M' : 'L'}${rumo(x, y, antesX, antesY, curvatura)} Q${x} ${y} ${rumo(x, y, depoisX, depoisY, curvatura)}`
      })
      .join(' ') + 'Z'
  )
}

const circulo = (x: number, y: number, raio: number) => `M${x - raio} ${y}a${raio} ${raio} 0 1 0 ${raio * 2} 0a${raio} ${raio} 0 1 0 ${-raio * 2} 0Z`

export type TagEtiquetaProps = {
  /**
   * `apagada`: palavra-chave não encontrada. `acesa`: encontrada. `faltando`: falta no currículo.
   * `sugerida`: sugestão do Fitcheck, com o "+" de adicionar.
   */
  state?: TagEtiquetaState
  size?: TagEtiquetaSize
  /** Mostra o cordão curto preso ao furo. */
  cord?: boolean
  /** Torna a etiqueta um botão: balança no hover e leva um puxão no clique. */
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  className?: string
  children: ReactNode
}

/**
 * Etiqueta de roupa com ilhós: a peça-assinatura do Fitcheck para palavras-chave.
 * A troca de estado é animada e o estado também é lido por leitores de tela, não só indicado pela cor.
 */
export function TagEtiqueta({ state = 'apagada', size = 'md', cord = false, onClick, disabled = false, className, children }: TagEtiquetaProps) {
  const reduzir = useReducedMotion()
  const medida = tamanhos[size]
  const tom = estados[state]
  const { altura, furoX, furo, cordao } = medida
  const furoY = altura / 2
  const noX = furoX + furo * 0.4
  const noY = 3.5

  const corpo = useRef<HTMLSpanElement>(null)
  const [largura, setLargura] = useState(0)
  useLayoutEffect(() => {
    const no = corpo.current
    if (!no) return
    const medir = () => setLargura(no.offsetWidth)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(no)
    return () => observador.disconnect()
  }, [])

  // Um pulso curto marca a troca de estado (apagada para acesa, por exemplo).
  const pulso = useAnimationControls()
  const anterior = useRef(state)
  useEffect(() => {
    if (anterior.current === state) return
    anterior.current = state
    if (reduzir) return
    void pulso.start({ scale: [1, 1.07, 1], transition: { duration: duracao.lenta, ease: curva } })
  }, [state, reduzir, pulso])

  const interativa = Boolean(onClick) && !disabled
  const marca = state === 'acesa' ? 'visto' : state === 'sugerida' ? 'mais' : null
  const forma = largura > 0 ? silhueta(largura, medida) : null
  const transicaoDeCor = 'transition-all duration-300 ease-ds motion-reduce:transition-none'

  const conteudo = (
    <motion.span ref={corpo} animate={pulso} style={{ transformOrigin: `${furoX}px ${furoY}px` }} className="relative inline-flex h-full items-center">
      {forma && (
        <svg aria-hidden="true" width={largura} height={altura} viewBox={`0 0 ${largura} ${altura}`} fill="none" className="absolute inset-0 overflow-visible">
          {/* O furo é recortado de verdade: o fundo da página aparece por dentro do ilhós. */}
          <path d={`${forma} ${circulo(furoX, furoY, furo)}`} fillRule="evenodd" className={cn(transicaoDeCor, tom.fundo, interativa && tom.fundoHover)} />
          <path
            d={forma}
            strokeWidth={1}
            strokeLinecap="round"
            style={{ strokeDasharray: tom.tracejada ? '4px 3px' : '4px 0px' }}
            className={cn(transicaoDeCor, tom.borda)}
          />
          <circle cx={furoX} cy={furoY} r={furo + 0.5} strokeWidth={1} className={cn(transicaoDeCor, tom.borda)} />
        </svg>
      )}
      <span
        style={{ paddingLeft: medida.antes, paddingRight: medida.depois }}
        className={cn('relative inline-flex items-center font-medium whitespace-nowrap transition-colors duration-300 ease-ds', medida.texto, tom.texto)}
      >
        {children}
        <span className="sr-only">, {tom.leitura}</span>
        <AnimatePresence initial={false}>
          {marca && (
            <motion.span
              key={marca}
              aria-hidden="true"
              initial={reduzir ? false : { width: 0, opacity: 0 }}
              animate={{ width: medida.marca + 5, opacity: 1 }}
              exit={reduzir ? { opacity: 0, width: 0, transition: { duration: 0 } } : { width: 0, opacity: 0 }}
              transition={molaSuave}
              className="inline-flex shrink-0 justify-end overflow-hidden"
            >
              <svg width={medida.marca} height={medida.marca} viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                {marca === 'visto' ? (
                  <motion.path
                    d="M1.5 5.4l2.4 2.4 4.6-5.4"
                    initial={reduzir ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: duracao.media, ease: curva, delay: 0.12 }}
                  />
                ) : (
                  <path d="M5 1.5v7M1.5 5h7" />
                )}
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </motion.span>
  )

  // A etiqueta gira em torno do furo, como se estivesse pendurada por ele.
  const pendurada = { transformOrigin: `${furoX}px ${furoY}px`, height: altura }

  return (
    <span className={cn('relative inline-flex shrink-0 align-middle', disabled && 'opacity-50', className)} style={{ paddingTop: cord ? cordao : 0 }}>
      {onClick ? (
        <motion.button
          type="button"
          aria-disabled={disabled || undefined}
          onClick={disabled ? (evento) => evento.preventDefault() : onClick}
          whileHover={interativa && !reduzir ? { rotate: 3.5 } : undefined}
          whileTap={interativa && !reduzir ? { rotate: 8, scale: 0.97 } : undefined}
          transition={molaBrincalhona}
          style={pendurada}
          className="ds-foco group/etiqueta relative inline-flex cursor-pointer rounded-ds-xs select-none aria-disabled:cursor-not-allowed"
        >
          {conteudo}
        </motion.button>
      ) : (
        <span style={pendurada} className="relative inline-flex">
          {conteudo}
        </span>
      )}
      {cord && (
        <svg
          aria-hidden="true"
          width={furoX * 2}
          height={cordao + furoY}
          viewBox={`0 0 ${furoX * 2} ${cordao + furoY}`}
          fill="none"
          className="pointer-events-none absolute top-0 left-0 overflow-visible stroke-ds-fg-subtle"
        >
          {/* Fio que sai do furo pela frente, dá a volta por trás e fecha num nó; fica parado enquanto a etiqueta balança. */}
          <g strokeWidth={1.25} strokeLinecap="round">
            <path d={`M${furoX} ${cordao + furoY} Q${furoX - furo * 1.5} ${cordao - 1} ${noX} ${noY}`} />
            <path d={`M${furoX + furo * 1.4} ${cordao + 0.5} Q${furoX + furo * 1.5} ${cordao * 0.55} ${noX} ${noY}`} />
            <path d={`M${noX} ${noY} q${furo * 0.5} ${-furo * 0.9} ${furo * 1.3} ${-furo * 0.8}`} />
          </g>
          <circle cx={noX} cy={noY} r={1.4} className="fill-ds-fg-subtle" stroke="none" />
        </svg>
      )}
    </span>
  )
}

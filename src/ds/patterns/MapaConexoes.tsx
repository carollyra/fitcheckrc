import { motion, useReducedMotion, type Transition, type Variants } from 'framer-motion'
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { cn } from '../../lib/cn'

/** Estado de um item do mapa, para o conteúdo reagir (sombra, cor) sem cuidar do hover. */
export type MapaConexoesEstadoItem = { active: boolean; dimmed: boolean }

export type MapaConexoesPosition = {
  /** Posição horizontal no palco, de 0 a 100. */
  x: number
  /** Posição vertical do meio do item no palco, de 0 a 100. */
  y: number
  /** Qual lado do item encosta em `x`. Padrão: `center`. */
  anchor?: 'left' | 'center' | 'right'
}

export type MapaConexoesItem = {
  id: string
  /** O que aparece no item. Como função, recebe se ele está sob o cursor ou esmaecido. */
  content: ReactNode | ((estado: MapaConexoesEstadoItem) => ReactNode)
  position: MapaConexoesPosition
  /** Duração e atraso, em segundos, da flutuação deste item. */
  float?: { duration: number; delay: number }
}

export type MapaConexoesProps = {
  /** Itens em volta do centro, na ordem de leitura. */
  items: MapaConexoesItem[]
  /** Nó central, para onde todas as linhas correm. Como função, recebe se ele está respondendo a um item. */
  center: ReactNode | ((estado: { active: boolean }) => ReactNode)
  /** Posição do meio do nó central no palco, de 0 a 100. */
  centerPosition?: { x: number; y: number }
  /** Altura do palco, em px, quando o mapa está aberto (a partir de 1024px). */
  height?: number
  /** Largura máxima de cada item no mapa, em px. */
  itemMaxWidth?: number
  /** Largura máxima do nó central no mapa, em px. Padrão: a mesma dos itens. */
  centerMaxWidth?: number
  /** Nome acessível da lista. */
  'aria-label'?: string
  className?: string
}

type Linha = readonly [number, number, number, number]
type Caixa = { x: number; y: number; largura: number; altura: number }
type Geometria = { largura: number; altura: number; linhas: (Linha | null)[] }

const ease = 'easeOut' as const
const viewport = { once: true, amount: 0.3 }
const PASSO = 0.08
const FLUTUACAO = [0, -4, 0, 4, 0]
const CICLOS = [5.4, 6.6, 7, 5, 6.2, 5.8]
const FASES = [0, 0.9, 0.4, 1.6, 1.2, 0.6]
const MOLA_HOVER: Transition = { type: 'spring', stiffness: 300, damping: 22 }
const MOLA_CENTRO: Transition = { type: 'spring', stiffness: 260, damping: 24 }
/** Na saída do hover, o item e o centro voltam juntos, com a mesma mola. */
const MOLA_VOLTA = MOLA_CENTRO
/** Janela, em ms, em que entrar em outro item retoma a resposta do centro sem esperar os pontos. */
const JANELA_RETOMADA = 400
const TRACEJADO = [1.96, 5.86]
const PERIODO_TRACEJADO = TRACEJADO[0] + TRACEJADO[1]
/** Tempo que os pontos levam para acender do item até o centro, e para apagar de volta. */
const ACENDIMENTO = 0.8
const APAGAMENTO = 0.4
/** Faixa de brilho que corre pelos pontos acesos: cobre 2 pontos a cada 6 e avança um ciclo por vez. */
const CICLO_FLUXO = PERIODO_TRACEJADO * 6
const FAIXA_FLUXO = `${PERIODO_TRACEJADO * 2} ${PERIODO_TRACEJADO * 4}`
/** Distância entre a ponta da linha e a borda do item; cobre a flutuação e a ampliação do hover. */
const FOLGA = 10
/** Largura a partir da qual o mapa abre; abaixo dela os itens empilham. */
const CONSULTA_MAPA = '(min-width: 1024px)'
const ESPECTRO = ['ciano', 'azul', 'violeta', 'rosa', 'laranja'] as const
const BRANCO_DA_MASCARA = '#fff'

function assinarMapa(avisar: () => void) {
  const consulta = window.matchMedia(CONSULTA_MAPA)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}

/** Distância do meio da caixa até a borda dela, andando na direção dada. */
function ateABorda(caixa: Caixa, dx: number, dy: number) {
  const horizontal = dx === 0 ? Infinity : caixa.largura / 2 / Math.abs(dx)
  const vertical = dy === 0 ? Infinity : caixa.altura / 2 / Math.abs(dy)
  return Math.min(horizontal, vertical)
}

/** Reta entre as bordas de duas caixas, na direção de um meio ao outro. */
function ligar(de: Caixa, para: Caixa): Linha | null {
  const [ax, ay] = [de.x + de.largura / 2, de.y + de.altura / 2]
  const [bx, by] = [para.x + para.largura / 2, para.y + para.altura / 2]
  const distancia = Math.hypot(bx - ax, by - ay)
  if (distancia === 0) return null
  const [dx, dy] = [(bx - ax) / distancia, (by - ay) / distancia]
  const inicio = ateABorda(de, dx, dy) + FOLGA
  const fim = distancia - ateABorda(para, dx, dy) - FOLGA
  if (fim - inicio < PERIODO_TRACEJADO * 2) return null
  const arredondar = (valor: number) => Math.round(valor * 10) / 10
  return [arredondar(ax + dx * inicio), arredondar(ay + dy * inicio), arredondar(ax + dx * fim), arredondar(ay + dy * fim)]
}

type Entrada = Record<'item' | 'linha' | 'centro', Variants>

/**
 * Entrada (uma vez, quando o mapa aparece): itens em sequência, linhas se desenhando até o
 * centro e, por último, o nó central. Com movimento reduzido, só um fade.
 */
function criarEntrada(reduzir: boolean, quantidade: number): Entrada {
  const fade: Variants = { oculto: { opacity: 0 }, visivel: { opacity: 1, transition: { duration: 0.4, ease } } }
  if (reduzir) return { item: fade, linha: fade, centro: fade }

  const inicioLinhas = quantidade * PASSO + 0.3
  const inicioCentro = inicioLinhas + quantidade * PASSO + 0.45
  return {
    item: {
      oculto: { opacity: 0, y: 12 },
      visivel: (indice: number) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: indice * PASSO, ease } }),
    },
    linha: {
      oculto: { pathLength: 0, opacity: 0 },
      visivel: (indice: number) => ({
        pathLength: 1,
        opacity: 1,
        transition: { duration: 0.6, delay: inicioLinhas + indice * PASSO, ease: 'easeInOut' },
      }),
    },
    centro: {
      oculto: { opacity: 0, y: 12, scale: 0.96 },
      visivel: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 220, damping: 20, delay: inicioCentro } },
    },
  }
}

function estiloDaPosicao({ x, y, anchor = 'center' }: MapaConexoesPosition): CSSProperties {
  return anchor === 'right' ? { top: `${y}%`, right: `${100 - x}%` } : { top: `${y}%`, left: `${x}%` }
}

/**
 * Mapa de conexões: itens em volta de um nó central, ligados a ele por linhas pontilhadas.
 * Com o cursor sobre um item, os pontos da linha dele acendem um a um até o centro, que então
 * responde. Abaixo de 1024px os itens empilham, as linhas somem e o nó central fecha a lista.
 */
export function MapaConexoes({
  items,
  center,
  centerPosition = { x: 50, y: 50 },
  height = 460,
  itemMaxWidth = 288,
  centerMaxWidth = itemMaxWidth,
  className,
  ...resto
}: MapaConexoesProps) {
  const reduzir = useReducedMotion() ?? false
  const entrada = useMemo(() => criarEntrada(reduzir, items.length), [reduzir, items.length])
  const mapaAberto = useSyncExternalStore(
    assinarMapa,
    () => window.matchMedia(CONSULTA_MAPA).matches,
    () => false,
  )
  // Os itens só começam a flutuar depois que a entrada termina.
  const [assentou, setAssentou] = useState(false)
  const flutuar = assentou && !reduzir
  // Item sob o mouse (só com mouse: no toque não há hover).
  const [ativo, setAtivo] = useState<number | null>(null)
  // O centro fica ampliado e aceso enquanto houver um item conectado.
  const [respondendo, setRespondendo] = useState(false)

  const espera = useRef(0)
  const soltouEm = useRef(-Infinity)
  useEffect(() => () => window.clearTimeout(espera.current), [])

  // O centro só responde quando os pontos chegam nele. Vindo direto de outro item, ou sem
  // linhas na tela, ele responde na hora.
  const entrar = (indice: number, tipo: string) => {
    if (tipo !== 'mouse') return
    window.clearTimeout(espera.current)
    setAtivo(indice)
    if (reduzir || !mapaAberto || performance.now() - soltouEm.current < JANELA_RETOMADA) {
      setRespondendo(true)
    } else {
      espera.current = window.setTimeout(() => setRespondendo(true), ACENDIMENTO * 1000)
    }
  }

  // Na saída, o item e o centro começam a voltar no mesmo instante.
  const sair = () => {
    window.clearTimeout(espera.current)
    soltouEm.current = respondendo ? performance.now() : -Infinity
    setAtivo(null)
    setRespondendo(false)
  }

  // As linhas saem das caixas medidas na tela, para acompanhar qualquer largura de palco e de conteúdo.
  const lista = useRef<HTMLUListElement>(null)
  const [geometria, setGeometria] = useState<Geometria | null>(null)
  useLayoutEffect(() => {
    const palco = lista.current
    if (!palco || !mapaAberto) return

    const medir = () => {
      const base = palco.getBoundingClientRect()
      const caixas = Array.from(palco.children, (filho): Caixa => {
        const caixa = filho.getBoundingClientRect()
        return { x: caixa.left - base.left, y: caixa.top - base.top, largura: caixa.width, altura: caixa.height }
      })
      const centro = caixas[caixas.length - 1]
      const nova: Geometria = {
        largura: Math.round(base.width),
        altura: Math.round(base.height),
        linhas: caixas.slice(0, -1).map((caixa) => ligar(caixa, centro)),
      }
      setGeometria((atual) => (JSON.stringify(atual) === JSON.stringify(nova) ? atual : nova))
    }

    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(palco)
    for (const filho of palco.children) observador.observe(filho)
    return () => observador.disconnect()
  }, [mapaAberto, items])

  const variaveis = {
    '--mapa-altura': `${height}px`,
    '--mapa-largura-item': `${itemMaxWidth}px`,
    '--mapa-largura-centro': `${centerMaxWidth}px`,
  } as CSSProperties

  return (
    <motion.div
      initial="oculto"
      whileInView="visivel"
      viewport={viewport}
      style={variaveis}
      className={cn('relative isolate', className)}
    >
      {mapaAberto && geometria && <Linhas geometria={geometria} entrada={entrada} ativo={ativo} reduzir={reduzir} />}

      <ul
        ref={lista}
        role="list"
        aria-label={resto['aria-label']}
        className="relative grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:block lg:h-(--mapa-altura)"
      >
        {items.map((item, indice) => {
          const estado: MapaConexoesEstadoItem = { active: ativo === indice, dimmed: ativo !== null && ativo !== indice }
          const { duration, delay } = item.float ?? {
            duration: CICLOS[indice % CICLOS.length],
            delay: FASES[indice % FASES.length],
          }
          return (
            <li
              key={item.id}
              style={estiloDaPosicao(item.position)}
              className={cn(
                'min-w-0 lg:absolute lg:w-max lg:max-w-(--mapa-largura-item) lg:-translate-y-1/2',
                (item.position.anchor ?? 'center') === 'center' && 'lg:-translate-x-1/2',
              )}
            >
              <motion.div variants={entrada.item} custom={indice} className="h-full">
                <motion.div
                  initial={false}
                  animate={estado.active && !reduzir ? { scale: 1.04, y: -2 } : { scale: 1, y: 0 }}
                  transition={estado.active ? MOLA_HOVER : MOLA_VOLTA}
                  onPointerEnter={(evento) => entrar(indice, evento.pointerType)}
                  onPointerLeave={sair}
                  className="h-full cursor-default"
                >
                  <Flutuante flutuar={flutuar} ciclo={duration} fase={delay} esmaecido={estado.dimmed}>
                    {typeof item.content === 'function' ? item.content(estado) : item.content}
                  </Flutuante>
                </motion.div>
              </motion.div>
            </li>
          )
        })}

        <li
          style={estiloDaPosicao(centerPosition)}
          className="min-w-0 md:col-span-2 md:justify-self-center lg:absolute lg:w-max lg:max-w-(--mapa-largura-centro) lg:-translate-x-1/2 lg:-translate-y-1/2"
        >
          <motion.div
            variants={entrada.centro}
            onAnimationComplete={(definicao) => definicao === 'visivel' && setAssentou(true)}
          >
            <motion.div
              initial={false}
              animate={{ scale: respondendo && !reduzir ? 1.04 : 1 }}
              transition={respondendo ? MOLA_CENTRO : MOLA_VOLTA}
            >
              <Flutuante flutuar={flutuar} ciclo={6} fase={0.3}>
                {/* Brilho difuso do espectro: fica pronto atrás do nó e só troca de opacidade. */}
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: respondendo ? 0.45 : 0 }}
                  transition={reduzir ? { duration: 0.2, ease } : respondendo ? MOLA_CENTRO : MOLA_VOLTA}
                  className="pointer-events-none absolute -inset-4 rounded-ds-xl bg-ds-espectro-diagonal blur-ds-md"
                />
                <div className="relative">{typeof center === 'function' ? center({ active: respondendo }) : center}</div>
              </Flutuante>
            </motion.div>
          </motion.div>
        </li>
      </ul>
    </motion.div>
  )
}

/** Sobe e desce devagar, em laço, e esmaece quando outro item está em foco. */
function Flutuante({
  flutuar,
  ciclo,
  fase,
  esmaecido = false,
  children,
}: {
  flutuar: boolean
  ciclo: number
  fase: number
  esmaecido?: boolean
  children: ReactNode
}) {
  const transicao: Transition = {
    y: flutuar ? { duration: ciclo, delay: fase, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3, ease },
    opacity: { duration: 0.2, ease },
  }

  return (
    <motion.div
      initial={false}
      animate={{ y: flutuar ? FLUTUACAO : 0, opacity: esmaecido ? 0.7 : 1 }}
      transition={transicao}
      className="relative h-full"
    >
      {children}
    </motion.div>
  )
}

/**
 * Linhas pontilhadas entre os itens e o centro. O tracejado fica fixo e uma máscara com a mesma
 * linha, contínua, é que se desenha. Por cima, a conexão do item sob o mouse: os próprios pontos
 * do tracejado acendem em sequência até o centro.
 */
function Linhas({
  geometria,
  entrada,
  ativo,
  reduzir,
}: {
  geometria: Geometria
  entrada: Entrada
  ativo: number | null
  reduzir: boolean
}) {
  const id = useId()
  const area = { x: 0, y: 0, width: geometria.largura, height: geometria.altura }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${geometria.largura} ${geometria.altura}`}
      fill="none"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      <defs>
        {/* Halos dos pontos acesos: o desfoque pega a cor do próprio ponto. */}
        <filter id={`${id}-halo`} filterUnits="userSpaceOnUse" {...area}>
          <feGaussianBlur stdDeviation="1.6" result="halo" />
          <feMerge>
            <feMergeNode in="halo" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`${id}-fluxo`} filterUnits="userSpaceOnUse" {...area}>
          <feGaussianBlur stdDeviation="2.4" result="halo" />
          <feMerge>
            <feMergeNode in="halo" />
            <feMergeNode in="halo" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {geometria.linhas.map((linha, indice) => {
        if (!linha) return null
        const [x1, y1, x2, y2] = linha
        return (
          <g key={indice}>
            <mask id={`${id}-${indice}`} maskUnits="userSpaceOnUse" {...area}>
              <motion.line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                variants={entrada.linha}
                custom={indice}
                stroke={BRANCO_DA_MASCARA}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </mask>
            <line
              data-linha="base"
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              mask={`url(#${id}-${indice})`}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray={TRACEJADO.join(' ')}
              className="stroke-ds-fg-subtle"
            />
            <Conexao id={`${id}-${indice}`} idPai={id} linha={linha} area={area} acesa={ativo === indice} reduzir={reduzir} />
          </g>
        )
      })}
    </svg>
  )
}

/**
 * Pontos acesos entre um item e o centro: uma cópia do tracejado, no mesmo lugar, com o espectro
 * ao longo da linha, revelada por uma máscara que avança do item para o centro. Enquanto fica
 * acesa, uma faixa de brilho corre pelos pontos, que não saem do lugar. Com movimento reduzido,
 * só aparece e some.
 */
function Conexao({
  id,
  idPai,
  linha,
  area,
  acesa,
  reduzir,
}: {
  id: string
  idPai: string
  linha: Linha
  area: { x: number; y: number; width: number; height: number }
  acesa: boolean
  reduzir: boolean
}) {
  const [x1, y1, x2, y2] = linha
  // A máscara passa 1px de cada ponta para cobrir as pontas arredondadas do primeiro e do último ponto.
  const comprimento = Math.hypot(x2 - x1, y2 - y1)
  const [dx, dy] = [(x2 - x1) / comprimento, (y2 - y1) / comprimento]
  const reta = { x1: x1 - dx, y1: y1 - dy, x2: x2 + dx, y2: y2 + dy }
  const tracejado = {
    x1,
    y1,
    x2,
    y2,
    stroke: `url(#${id}-espectro)`,
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeDasharray: TRACEJADO.join(' '),
  }
  const mascara = { maskUnits: 'userSpaceOnUse' as const, ...area }

  return (
    <>
      <linearGradient id={`${id}-espectro`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
        {ESPECTRO.map((cor, indice) => (
          <stop key={cor} offset={indice / (ESPECTRO.length - 1)} stopColor={`var(--ds-espectro-${cor})`} />
        ))}
      </linearGradient>
      <mask id={`${id}-revelar`} {...mascara}>
        <motion.line
          {...reta}
          stroke={BRANCO_DA_MASCARA}
          strokeWidth="10"
          initial={false}
          animate={{ pathLength: reduzir || acesa ? 1 : 0 }}
          transition={reduzir ? { duration: 0 } : { duration: acesa ? ACENDIMENTO : APAGAMENTO, ease }}
        />
      </mask>
      {!reduzir && (
        <mask id={`${id}-fluxo`} {...mascara}>
          <motion.line
            {...reta}
            stroke={BRANCO_DA_MASCARA}
            strokeWidth="10"
            strokeDasharray={FAIXA_FLUXO}
            initial={false}
            animate={{ strokeDashoffset: acesa ? [0, -CICLO_FLUXO] : 0 }}
            transition={acesa ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
          />
        </mask>
      )}
      {/* Os halos ficam fora das máscaras, para contornar só os pontos revelados sem ser recortados. */}
      <motion.g
        data-linha="acesa"
        data-acesa={acesa || undefined}
        initial={false}
        animate={{ opacity: reduzir && !acesa ? 0 : 1 }}
        transition={{ duration: 0.2, ease }}
      >
        <g filter={`url(#${idPai}-halo)`}>
          <line {...tracejado} mask={`url(#${id}-revelar)`} />
        </g>
        {!reduzir && (
          <g filter={`url(#${idPai}-fluxo)`}>
            <g mask={`url(#${id}-revelar)`}>
              <line {...tracejado} mask={`url(#${id}-fluxo)`} />
            </g>
          </g>
        )}
      </motion.g>
    </>
  )
}

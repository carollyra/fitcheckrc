import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { useSemHover } from '../fundos/comum'
import { itensDaNuvem, type NuvemItem } from './nuvemItens'
import { limitar, trecho } from './rolagem'

/** Distância da câmera, em px. Vale para todos os objetos, então a escala só depende da profundidade. */
const CAMERA = 1000
/** Profundidade de repouso: do mais distante ao mais próximo. */
const FUNDO = -820
const FRENTE = 140
/** De onde os objetos chegam na entrada e até onde vão ao dispersar (quase encostando na câmera). */
const CHEGADA = -1400
const PASSAGEM = 780
/** Folga entre o centro e os objetos, em px. */
const FOLGA = 20

/** Mola mais lenta que a dos controles: a chegada é um voo, não um toque. */
const molaDoVoo = { type: 'spring', stiffness: 60, damping: 17, mass: 1 } as const
const molaDoPonteiro = { stiffness: 50, damping: 20, mass: 1 }

type Lugar = {
  /** Posição do centro do objeto, em % do palco. */
  left: number
  top: number
  /** Profundidade de 0 (fundo) a 1 (frente). */
  d: number
  /** Direção em que o objeto foge do centro ao dispersar. */
  ux: number
  uy: number
  rotateX: number
  rotateY: number
  rotateZ: number
}

type Caixa = { width: number; height: number }
type Centro = Caixa & { x: number; y: number }

/** Sequência de Halton: pontos bem espalhados e sempre os mesmos, sem sorteio. */
function halton(indice: number, base: number) {
  let fracao = 1
  let valor = 0
  let i = indice
  while (i > 0) {
    fracao /= base
    valor += fracao * (i % base)
    i = Math.floor(i / base)
  }
  return valor
}

const escalaNaProfundidade = (d: number) => CAMERA / (CAMERA - (FUNDO + (FRENTE - FUNDO) * d))

/**
 * Distribui os objetos em volta do centro. Cada um pega o próximo ponto da sequência que não
 * encosta na área central nem em outro objeto. O resultado só depende das medidas, nunca de sorteio.
 */
function distribuir(itens: NuvemItem[], palco: Caixa, centro: Centro, escala: number, topo: number): Lugar[] {
  const postos: { x: number; y: number; l: number; a: number }[] = []
  let passo = 1

  return itens.map((item, indice) => {
    const d = halton(indice + 1, 5)
    const tamanho = escalaNaProfundidade(d) * escala
    const l = (item.width * tamanho) / 2
    const a = (item.height * tamanho) / 2
    const foraDoCentro = (x: number, y: number) =>
      Math.abs(x - centro.x) >= centro.width / 2 + FOLGA + l || Math.abs(y - centro.y) >= centro.height / 2 + FOLGA + a
    /** Quanto o objeto invadiria o vizinho mais próximo, em px. Zero ou menos: cabe com folga. */
    const invasao = (x: number, y: number) =>
      postos.reduce((pior, p) => Math.max(pior, Math.min(l + p.l + 6 - Math.abs(x - p.x), a + p.a + 6 - Math.abs(y - p.y))), 0)

    let lugar: { x: number; y: number } | null = null
    let reserva: { x: number; y: number; invasao: number } | null = null
    for (let tentativa = 0; tentativa < 240 && !lugar; tentativa++) {
      // Os pontos vão até um pouco além das bordas: um ou outro objeto cortado dá a ideia de que a nuvem continua.
      const x = (halton(passo, 2) * 1.02 - 0.01) * palco.width
      const y = (halton(passo, 3) * 0.98 + 0.02) * palco.height
      passo++
      if (!foraDoCentro(x, y) || y - a < topo) continue
      const quanto = invasao(x, y)
      if (quanto <= 0) lugar = { x, y }
      else if (!reserva || quanto < reserva.invasao) reserva = { x, y, invasao: quanto }
    }
    // Sem espaço livre (telas estreitas): fica onde encosta menos nos vizinhos ou, em último caso, na borda de cima ou de baixo.
    lugar ??= reserva ?? { x: halton(indice + 1, 2) * palco.width, y: indice % 2 ? palco.height : topo + a }
    postos.push({ ...lugar, l, a })

    const dx = lugar.x - centro.x
    const dy = lugar.y - centro.y
    const distancia = Math.hypot(dx, dy) || 1
    return {
      left: (lugar.x / palco.width) * 100,
      top: (lugar.y / palco.height) * 100,
      d,
      ux: dx / distancia,
      uy: dy / distancia,
      rotateX: (halton(indice + 1, 7) - 0.5) * 28,
      rotateY: (halton(indice + 1, 11) - 0.5) * 36,
      rotateZ: (halton(indice + 1, 13) - 0.5) * 20,
    }
  })
}

export type Nuvem3DProps = {
  /** Objetos da nuvem. Por padrão, a lista do universo da análise (currículos, vagas, tags, notas). */
  items?: NuvemItem[]
  /** Quantos objetos da lista entram, a partir do primeiro. */
  count?: number
  /** Os objetos acompanham o mouse, os da frente mais que os do fundo. Não vale em telas de toque. */
  parallax?: boolean
  /** Dispersão de 0 a 1: os objetos fogem do centro e passam pela câmera. Ligue ao progresso da rolagem. */
  dispersion?: MotionValue<number>
  /** Nuvem parada: sem voo de entrada, sem flutuação e sem parallax. */
  paused?: boolean
  /** Escala geral dos objetos, para telas menores. */
  itemScale?: number
  /** Faixa no topo, em px, que fica sem objetos (atrás de uma barra de navegação, por exemplo). */
  insetTop?: number
  className?: string
  /** Conteúdo do centro. A nuvem mede esta área e não põe nenhum objeto sobre ela. */
  children?: ReactNode
}

/**
 * Nuvem de objetos em espaço 3D em volta de um centro livre. Os objetos chegam voando do fundo,
 * flutuam devagar, seguem o mouse conforme a profundidade e se dispersam por um valor externo.
 * Com movimento reduzido, ficam parados no lugar.
 */
export function Nuvem3D({
  items = itensDaNuvem,
  count,
  parallax = true,
  dispersion,
  paused = false,
  itemScale = 1,
  insetTop = 0,
  className,
  children,
}: Nuvem3DProps) {
  const reduzir = useReducedMotion()
  const semHover = useSemHover()
  const raiz = useRef<HTMLDivElement>(null)
  const miolo = useRef<HTMLDivElement>(null)
  const aVista = useInView(raiz)
  const [medidas, setMedidas] = useState<{ palco: Caixa; centro: Centro } | null>(null)

  const parada = paused || Boolean(reduzir)
  const seguirMouse = parallax && !parada && !semHover
  const visiveis = useMemo(() => items.slice(0, count ?? items.length), [items, count])

  useLayoutEffect(() => {
    const palco = raiz.current
    const centro = miolo.current
    if (!palco || !centro) return
    const medir = () => {
      const novo = {
        palco: { width: palco.offsetWidth, height: palco.offsetHeight },
        centro: {
          width: centro.offsetWidth,
          height: centro.offsetHeight,
          x: centro.offsetLeft + centro.offsetWidth / 2,
          y: centro.offsetTop + centro.offsetHeight / 2,
        },
      }
      setMedidas((atual) => (atual && JSON.stringify(atual) === JSON.stringify(novo) ? atual : novo))
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(palco)
    observador.observe(centro)
    return () => observador.disconnect()
  }, [])

  const lugares = useMemo(
    () => (medidas && medidas.palco.width > 0 ? distribuir(visiveis, medidas.palco, medidas.centro, itemScale, insetTop) : null),
    [visiveis, medidas, itemScale, insetTop],
  )

  const ponteiroX = useMotionValue(0)
  const ponteiroY = useMotionValue(0)
  const mx = useSpring(ponteiroX, molaDoPonteiro)
  const my = useSpring(ponteiroY, molaDoPonteiro)
  const semDispersao = useMotionValue(0)

  useEffect(() => {
    if (!seguirMouse || !aVista) {
      ponteiroX.set(0)
      ponteiroY.set(0)
      return
    }
    const seguir = (evento: PointerEvent) => {
      const palco = raiz.current
      if (!palco || evento.pointerType === 'touch') return
      const caixa = palco.getBoundingClientRect()
      ponteiroX.set(limitar(((evento.clientX - caixa.left) / caixa.width - 0.5) * 2, -1, 1))
      ponteiroY.set(limitar(((evento.clientY - caixa.top) / caixa.height - 0.5) * 2, -1, 1))
    }
    window.addEventListener('pointermove', seguir, { passive: true })
    return () => window.removeEventListener('pointermove', seguir)
  }, [seguirMouse, aVista, ponteiroX, ponteiroY])

  // Quanto os objetos andam ao dispersar: o bastante para sair de qualquer tela.
  const alcance = medidas ? Math.max(medidas.palco.width, medidas.palco.height) * 0.5 : 0

  return (
    <div ref={raiz} data-nuvem="" className={cn('relative isolate flex items-center justify-center', className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {lugares &&
          visiveis.map((item, indice) => (
            <Objeto
              key={item.id}
              item={item}
              lugar={lugares[indice]}
              indice={indice}
              mx={mx}
              my={my}
              dispersao={reduzir || !dispersion ? semDispersao : dispersion}
              alcance={alcance}
              escala={itemScale}
              parada={parada}
              ativa={aVista}
            />
          ))}
      </div>
      <div ref={miolo} className="relative z-10 max-w-full">
        {children}
      </div>
    </div>
  )
}

type ObjetoProps = {
  item: NuvemItem
  lugar: Lugar
  indice: number
  mx: MotionValue<number>
  my: MotionValue<number>
  dispersao: MotionValue<number>
  alcance: number
  escala: number
  parada: boolean
  ativa: boolean
}

function Objeto({ item, lugar, indice, mx, my, dispersao, alcance, escala, parada, ativa }: ObjetoProps) {
  const { d, ux, uy } = lugar
  const repouso = FUNDO + (FRENTE - FUNDO) * d
  const chegada = useMotionValue(parada ? 1 : 0)
  const flutua = useMotionValue(0)
  const [chegou, setChegou] = useState(parada)

  useEffect(() => {
    if (parada) {
      chegada.jump(1)
      return
    }
    if (!ativa || chegou) return
    const controle = animate(chegada, 1, { ...molaDoVoo, delay: 0.1 + indice * 0.035, onComplete: () => setChegou(true) })
    return () => controle.stop()
  }, [chegada, parada, ativa, chegou, indice])

  // Flutuação lenta, cada objeto no seu tempo. Para fora da tela, para não gastar quadros à toa.
  useEffect(() => {
    if (parada || !ativa) return
    const controle = animate(flutua, 1, {
      duration: 3.2 + halton(indice + 1, 3) * 2.6,
      delay: halton(indice + 1, 2) * 1.5,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'mirror',
    })
    return () => controle.stop()
  }, [flutua, parada, ativa, indice])

  // Os da frente começam a fugir antes; os do fundo têm mais caminho até a câmera.
  const local = (p: number) => trecho(p, (1 - d) * 0.3, 1) ** 1.5
  const z = useTransform<number, number>([chegada, dispersao], ([c, p]) => repouso + (1 - c) * CHEGADA + local(p) * (PASSAGEM - repouso))
  // O deslocamento é pensado na tela: divide pela escala da perspectiva para não crescer junto com ela.
  const naTela = (zAtual: number) => (CAMERA - zAtual) / CAMERA
  const paralaxe = 4 + 30 * d ** 1.5
  const x = useTransform<number, number>([mx, dispersao, z], ([m, p, zAtual]) => (m * paralaxe + ux * local(p) * alcance) * naTela(zAtual))
  const y = useTransform<number, number>(
    [my, dispersao, z, flutua],
    ([m, p, zAtual, f]) => (m * paralaxe + uy * local(p) * alcance + (f - 0.5) * (4 + 6 * d)) * naTela(zAtual),
  )
  // Os do fundo ficam mais apagados, como numa névoa.
  const presenca = 0.7 + 0.3 * Math.min(1, d * 1.8)
  const opacity = useTransform<number, number>([chegada, dispersao], ([c, p]) => Math.min(1, c * 1.6) * presenca * (1 - trecho(local(p), 0.25, 0.8)))

  return (
    <div className="absolute w-max -translate-x-1/2 -translate-y-1/2" style={{ left: `${lugar.left}%`, top: `${lugar.top}%`, zIndex: Math.round(d * 100) }}>
      <motion.div
        data-nuvem-item={item.id}
        data-profundidade={d.toFixed(2)}
        className="w-max will-change-transform"
        style={{
          transformPerspective: CAMERA,
          x,
          y,
          z,
          scale: escala,
          rotateX: lugar.rotateX,
          rotateY: lugar.rotateY,
          rotateZ: lugar.rotateZ,
          opacity,
        }}
      >
        {item.node}
      </motion.div>
    </div>
  )
}

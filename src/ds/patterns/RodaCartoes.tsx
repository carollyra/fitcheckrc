import { motion, motionValue, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, type MotionValue } from 'framer-motion'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { CartaoMini, type CartaoMiniCor, type CartaoMiniConteudo } from '../components/CartaoMini'

export type RodaItem = CartaoMiniConteudo & { color?: CartaoMiniCor }

export type RodaCartoesProps = {
  id?: string
  /** Título no centro. A segunda linha costuma ir num <span className="ds-destaque">. */
  title: ReactNode
  description?: ReactNode
  /** Cards da roda, na ordem em que giram. */
  items: RodaItem[]
  /** Segundos de uma volta completa, em velocidade constante. */
  lapSeconds?: number
  /** Os cards inclinam na direção do cursor e o movimento dele empurra o giro. */
  interactive?: boolean
  headingLevel?: 'h2' | 'h3'
  className?: string
}

/* Medidas do desenho em 1240px ou mais; abaixo disso tudo encolhe na mesma proporção. */
const LARGURA_CHEIA = 1240
const ALTURA = 900
const RAIO_X = 600
const RAIO_Y = 318
/* Abaixo desta largura a roda vira duas faixas. */
const LARGURA_FAIXAS = 768
const VELOCIDADE_FAIXA = 28

const MOLA = { stiffness: 120, damping: 20 }
const INCLINACAO_MAXIMA = 14
/* Distância, em px, em que a inclinação chega ao máximo, e a partir da qual o card quase não reage. */
const ALCANCE_INCLINACAO = 260
const ALCANCE_PROXIMIDADE = 340
/* Quanto o movimento horizontal do cursor soma ao giro, em rad/s, no máximo. */
const EMPURRAO_MAXIMO = 0.26
const VELOCIDADE_DE_REFERENCIA = 1400

const bordas: Record<CartaoMiniCor, string> = {
  papel: 'bg-[#d6cebf]',
  vinho: 'bg-[#3a121b]',
  tinta: 'bg-[#120f0d]',
}

const limitar = (valor: number, minimo = -1, maximo = 1) => Math.min(maximo, Math.max(minimo, valor))

type Peca = {
  x: MotionValue<number>
  y: MotionValue<number>
  escala: MotionValue<number>
  camada: MotionValue<number>
  giroX: MotionValue<number>
  giroY: MotionValue<number>
  brilhoX: MotionValue<string>
  brilhoY: MotionValue<string>
  brilho: MotionValue<number>
  /** Leve rotação própria de cada card, em graus. */
  giroZ: number
}

function criarPeca(indice: number): Peca {
  return {
    x: motionValue(0),
    y: motionValue(0),
    escala: motionValue(1),
    camada: motionValue(0),
    giroX: motionValue(0),
    giroY: motionValue(0),
    brilhoX: motionValue('0%'),
    brilhoY: motionValue('0%'),
    brilho: motionValue(0),
    giroZ: (((indice * 37) % 7) - 3) * 0.9,
  }
}

function Texto({ title, description, Titulo, className }: Pick<RodaCartoesProps, 'title' | 'description'> & { Titulo: 'h2' | 'h3'; className?: string }) {
  return (
    <div className={cn('text-center', className)}>
      <Titulo className="m-0 text-[length:calc(46px*var(--fator,1))] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ds-strong">{title}</Titulo>
      {description && (
        <p className="mx-auto mt-[22px] mb-0 max-w-[480px] text-[length:max(15px,calc(17px*var(--fator,1)))] leading-normal text-balance text-ds-subtle">
          {description}
        </p>
      )}
    </div>
  )
}

function Faixa({ items, sentido, parada }: { items: RodaItem[]; sentido: 1 | -1; parada: boolean }) {
  const trilho = useRef<HTMLDivElement>(null)
  const deslocamento = useRef(0)

  useAnimationFrame((_, delta) => {
    const elemento = trilho.current
    if (!elemento || parada) return
    const metade = elemento.scrollWidth / 2
    if (!metade) return
    deslocamento.current = (deslocamento.current + (Math.min(delta, 64) / 1000) * VELOCIDADE_FAIXA) % metade
    const x = sentido === 1 ? -deslocamento.current : deslocamento.current - metade
    elemento.style.transform = `translate3d(${x}px,0,0)`
  })

  const lista = parada ? items : [...items, ...items]
  return (
    <div aria-hidden="true" className={cn('overflow-hidden', !parada && 'mask-[linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]')}>
      <div ref={trilho} className={cn('flex w-max gap-28 pt-16 pr-28 pb-48 will-change-transform', parada && 'mx-auto')}>
        {lista.map((item, indice) => (
          <CartaoMini key={indice} size="md" {...item} className={cn(indice % 2 === 1 && 'translate-y-[22px]')} />
        ))}
      </div>
    </div>
  )
}

/** Um card da roda como objeto: a posição vem da órbita, e a inclinação, a espessura e o reflexo, do cursor. */
function Objeto({ item, peca, oculto }: { item: RodaItem; peca: Peca; oculto: boolean }) {
  const cor = item.kind === 'curriculo' ? 'papel' : (item.color ?? 'papel')
  return (
    <motion.div
      style={{ x: peca.x, y: peca.y, scale: peca.escala, zIndex: peca.camada, opacity: oculto ? 0 : 1, transformStyle: 'preserve-3d' }}
      className="absolute top-1/2 left-1/2 -mt-[63px] -ml-[96px] will-change-transform"
    >
      <motion.div style={{ rotateX: peca.giroX, rotateY: peca.giroY, rotateZ: peca.giroZ, transformStyle: 'preserve-3d' }} className="relative">
        <div className={cn('absolute inset-0 rounded-[18px] [transform:translateZ(-6px)]', bordas[cor])} />
        <div className={cn('absolute inset-0 rounded-[18px] [transform:translateZ(-3px)]', bordas[cor])} />
        <CartaoMini {...item} />
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[18px]">
          <motion.div
            style={{ x: peca.brilhoX, y: peca.brilhoY, opacity: peca.brilho }}
            className="absolute -inset-1/2 bg-[linear-gradient(115deg,transparent_38%,rgb(255_255_255/0.28)_50%,transparent_62%)]"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}

/**
 * Cards girando numa elipse em volta de um texto central, em velocidade constante, com escala e camada pela profundidade.
 * Cada card é um objeto com espessura: inclina na direção do cursor, mais quanto mais perto dele, e o movimento
 * horizontal do cursor empurra o giro para aquele lado. A roda encolhe com a largura; abaixo de 768px vira duas
 * faixas deslizando, acima e abaixo do texto. Com movimento reduzido, fica parada e sem inclinação.
 */
export function RodaCartoes({ id, title, description, items, lapSeconds = 30, interactive = true, headingLevel = 'h2', className }: RodaCartoesProps) {
  const reduzir = useReducedMotion() ?? false
  const orbita = useRef<HTMLDivElement>(null)
  const [largura, setLargura] = useState<number | null>(null)
  const pecas = useMemo(() => items.map((_, indice) => criarPeca(indice)), [items])

  const angulo = useRef(0)
  const ponteiro = useRef({ x: 0, y: 0, tempo: 0 })
  const cursorX = useMotionValue(0)
  const cursorY = useMotionValue(0)
  const presenca = useMotionValue(0)
  const empurrao = useMotionValue(0)
  const cursorXSuave = useSpring(cursorX, MOLA)
  const cursorYSuave = useSpring(cursorY, MOLA)
  const presencaSuave = useSpring(presenca, MOLA)
  const empurraoSuave = useSpring(empurrao, MOLA)

  useEffect(() => {
    const elemento = orbita.current
    if (!elemento) return
    const observador = new ResizeObserver(([entrada]) => setLargura(entrada.contentRect.width))
    observador.observe(elemento)
    return () => observador.disconnect()
  }, [])

  const emFaixas = largura !== null && largura < LARGURA_FAIXAS
  const fator = largura === null ? 1 : Math.min(1, largura / LARGURA_CHEIA)
  const reage = interactive && !reduzir && !emFaixas

  useEffect(() => {
    if (!reage) return
    const mover = (evento: PointerEvent) => {
      if (evento.pointerType !== 'mouse') return
      const caixa = orbita.current?.getBoundingClientRect()
      if (!caixa) return
      const dentro = evento.clientY >= caixa.top && evento.clientY <= caixa.bottom
      presenca.set(dentro ? 1 : 0)
      cursorX.set(evento.clientX - (caixa.left + caixa.width / 2))
      cursorY.set(evento.clientY - (caixa.top + caixa.height / 2))
      const anterior = ponteiro.current
      const intervalo = evento.timeStamp - anterior.tempo
      if (dentro && intervalo > 0 && intervalo < 120) {
        const velocidade = ((evento.clientX - anterior.x) / intervalo) * 1000
        empurrao.set(limitar(velocidade / VELOCIDADE_DE_REFERENCIA) * EMPURRAO_MAXIMO)
      }
      ponteiro.current = { x: evento.clientX, y: evento.clientY, tempo: evento.timeStamp }
    }
    const sair = () => {
      presenca.set(0)
      empurrao.set(0)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    document.documentElement.addEventListener('pointerleave', sair)
    return () => {
      window.removeEventListener('pointermove', mover)
      document.documentElement.removeEventListener('pointerleave', sair)
      sair()
    }
  }, [reage, cursorX, cursorY, presenca, empurrao])

  const posicionar = (delta: number) => {
    if (largura === null || emFaixas) return
    const segundos = Math.min(delta, 64) / 1000
    /* O giro de base leva os cards da frente para a esquerda; o cursor indo para a direita empurra no outro sentido. */
    angulo.current += segundos * ((Math.PI * 2) / lapSeconds - empurraoSuave.get())
    /* Parado, o cursor deixa de empurrar e o giro volta sozinho à velocidade de base. */
    if (performance.now() - ponteiro.current.tempo > 90 && empurrao.get() !== 0) empurrao.set(0)

    const raioX = Math.min(largura * 0.42, RAIO_X)
    const raioY = RAIO_Y * fator
    const total = pecas.length
    const forca = reage ? presencaSuave.get() : 0
    const cx = cursorXSuave.get()
    const cy = cursorYSuave.get()

    pecas.forEach((peca, indice) => {
      const a = (indice / total) * Math.PI * 2 + angulo.current
      const profundidade = (Math.sin(a) + 1) / 2
      const x = Math.cos(a) * raioX
      const y = Math.sin(a) * raioY
      peca.x.set(x)
      peca.y.set(y)
      peca.escala.set((0.9 + 0.12 * profundidade) * fator)
      peca.camada.set(Math.round(profundidade * 100))

      const dx = cx - x
      const dy = cy - y
      const proximidade = 1 / (1 + (Math.hypot(dx, dy) / ALCANCE_PROXIMIDADE) ** 2)
      const peso = forca * (0.15 + 0.85 * proximidade)
      const paraX = limitar(dx / ALCANCE_INCLINACAO) * peso
      const paraY = limitar(dy / ALCANCE_INCLINACAO) * peso
      peca.giroY.set(paraX * INCLINACAO_MAXIMA)
      peca.giroX.set(-paraY * INCLINACAO_MAXIMA)
      peca.brilhoX.set(`${-paraX * 46}%`)
      peca.brilhoY.set(`${-paraY * 46}%`)
      peca.brilho.set(Math.min(1, Math.hypot(paraX, paraY) * 1.3))
    })
  }

  useAnimationFrame((_, delta) => {
    if (!reduzir) posicionar(delta)
  })

  useEffect(() => {
    if (reduzir) posicionar(0)
  })

  const metade = Math.ceil(items.length / 2)

  return (
    <section id={id} className={cn('overflow-hidden bg-ds-canvas py-40 font-ds-sans', className)}>
      <div
        ref={orbita}
        className="relative mx-auto max-w-[1440px]"
        style={emFaixas ? undefined : { height: ALTURA * fator, perspective: 1100, ['--fator' as string]: fator }}
      >
        {emFaixas ? (
          <>
            <Faixa items={items.slice(0, metade)} sentido={1} parada={reduzir} />
            <Texto title={title} description={description} Titulo={headingLevel} className="px-24 py-32 [--fator:0.74]" />
            <Faixa items={items.slice(metade)} sentido={-1} parada={reduzir} />
          </>
        ) : (
          <>
            <Texto
              title={title}
              description={description}
              Titulo={headingLevel}
              className="absolute top-1/2 left-1/2 w-[calc(760px*var(--fator,1))] -translate-1/2"
            />
            <div aria-hidden="true">
              {items.map((item, indice) => (
                <Objeto key={indice} item={item} peca={pecas[indice]} oculto={largura === null} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { CartaoMini, type CartaoMiniCor, type CartaoMiniConteudo } from '../components/CartaoMini'
import { limitar, suave, trecho } from './rolagem'

export type AglomeradoItem = CartaoMiniConteudo & { color?: CartaoMiniCor }

export type Aglomerado3DProps = {
  id?: string
  /** Título gigante no centro. Use <br /> para quebrar a linha. */
  title: ReactNode
  description?: ReactNode
  /** Cards do aglomerado. No desktop entram até 21; no celular, os 10 primeiros. */
  items: AglomeradoItem[]
  /** O bloco e os cards reagem ao cursor. No toque e com movimento reduzido fica desligado. */
  interactive?: boolean
  headingLevel?: 'h2' | 'h3'
  /** Sem o respiro de seção em cima e embaixo, para usar dentro de outra área. */
  compact?: boolean
  className?: string
}

/** Lugar de um card: centro em px a partir do meio do palco, camada (0 fundo, 1 meio, 2 frente) e rotação própria. */
type Lugar = { x: number; y: number; camada: 0 | 1 | 2; giro: number }

/* Desenho em 1440px. Abaixo disso, posições e cards encolhem na mesma proporção. */
const LARGURA_CHEIA = 1440
const ALTURA = 1000
const LUGARES: Lugar[] = [
  { x: -270, y: -252, camada: 2, giro: -4 },
  { x: 285, y: -246, camada: 2, giro: 3 },
  { x: -500, y: 15, camada: 2, giro: 2 },
  { x: 505, y: 40, camada: 2, giro: -3 },
  { x: -255, y: 240, camada: 2, giro: 3 },
  { x: 440, y: 215, camada: 2, giro: 2 },
  { x: 10, y: 350, camada: 2, giro: -2 },
  { x: -250, y: -372, camada: 1, giro: 2 },
  { x: 90, y: -385, camada: 1, giro: 3 },
  { x: 425, y: -330, camada: 1, giro: 4 },
  { x: -455, y: -190, camada: 1, giro: 3 },
  { x: 265, y: 225, camada: 1, giro: -3 },
  { x: -360, y: 345, camada: 1, giro: 4 },
  { x: 350, y: 350, camada: 1, giro: -4 },
  { x: -420, y: -345, camada: 0, giro: -3 },
  { x: -80, y: -360, camada: 0, giro: -2 },
  { x: 260, y: -350, camada: 0, giro: -1 },
  { x: 460, y: -140, camada: 0, giro: -2 },
  { x: -430, y: 185, camada: 0, giro: -2 },
  { x: -170, y: 365, camada: 0, giro: -3 },
  { x: 185, y: 370, camada: 0, giro: 2 },
]

/* No celular: dez cards menores, cinco acima e cinco abaixo do texto. */
const LARGURA_CELULAR = 768
const ALTURA_CELULAR = 800
const LUGARES_CELULAR: Lugar[] = [
  { x: -20, y: -225, camada: 2, giro: -2 },
  { x: 85, y: 205, camada: 2, giro: -3 },
  { x: -105, y: 330, camada: 2, giro: -4 },
  { x: 70, y: -320, camada: 1, giro: 2 },
  { x: -115, y: -190, camada: 1, giro: 3 },
  { x: -100, y: 215, camada: 1, giro: 2 },
  { x: 110, y: 310, camada: 1, giro: 3 },
  { x: -95, y: -300, camada: 0, giro: -3 },
  { x: 115, y: -205, camada: 0, giro: 4 },
  { x: -10, y: 290, camada: 0, giro: -2 },
]

/* Profundidade em três camadas: quanto mais ao fundo, menor, mais desfocado e mais parado. */
const CAMADAS = [
  { escala: 0.8, classe: 'z-0 opacity-70 blur-[6px]', sombra: 'shadow-ds-2', paralaxe: 8 },
  { escala: 0.92, classe: 'z-1 blur-[2px]', sombra: 'shadow-ds-3', paralaxe: 18 },
  { escala: 1, classe: 'z-3', sombra: 'shadow-ds-4', paralaxe: 32 },
] as const

const MOLA_BLOCO = { stiffness: 90, damping: 20 }
const MOLA_CARD = { stiffness: 120, damping: 20 }
const MOLA_ROLAGEM = { stiffness: 80, damping: 26, mass: 0.6 }
const GIRO_DO_BLOCO = 8
const INCLINACAO_MAXIMA = 14
/* Distância, em px, em que a inclinação chega ao máximo, e a partir da qual o card quase não reage. */
const ALCANCE_INCLINACAO = 240
const ALCANCE_PROXIMIDADE = 380

type Ponteiro = { x: MotionValue<number>; y: MotionValue<number>; ativo: MotionValue<number> }

type CardProps = {
  item: AglomeradoItem
  lugar: Lugar
  fator: number
  celular: boolean
  ponteiro: Ponteiro
  /** 0 espalhado, 1 no lugar. */
  entrada: MotionValue<number>
  /** 0 no lugar, 1 afastado. */
  saida: MotionValue<number>
  meio: { largura: number; altura: number }
  parado: boolean
}

/** Um card como objeto: chega voando pela rolagem, desloca com a camada e inclina para o cursor. */
function Card({ item, lugar, fator, celular, ponteiro, entrada, saida, meio, parado }: CardProps) {
  const camada = CAMADAS[lugar.camada]
  const cx = lugar.x * fator
  const cy = lugar.y * fator
  const distancia = Math.hypot(cx, cy) || 1
  const dx = cx / distancia
  const dy = cy / distancia
  /* De onde o card vem: de fora da tela, na direção em que ele está em relação ao centro. */
  const longe = Math.max(meio.largura, meio.altura) * 1.15

  const x = useTransform([entrada, saida], ([e, s]: number[]) => dx * ((1 - e) * longe + s * 160 * fator))
  const y = useTransform([entrada, saida], ([e, s]: number[]) => dy * ((1 - e) * longe + s * 160 * fator))
  const escala = useTransform([entrada, saida], ([e, s]: number[]) => camada.escala * fator * (celular ? 0.86 : 1) * (1 + (1 - e) * 0.9) * (1 - s * 0.22))
  const opacidade = useTransform([entrada, saida], ([e, s]: number[]) => trecho(e, 0, 0.35) * (1 - trecho(s, 0.2, 1)))

  /* Paralaxe: a camada da frente anda mais que a do fundo. */
  const paralaxeX = useSpring(useTransform([ponteiro.x, ponteiro.ativo], ([px, a]: number[]) => (a ? (px / (meio.largura || 1)) * camada.paralaxe : 0)), MOLA_CARD)
  const paralaxeY = useSpring(useTransform([ponteiro.y, ponteiro.ativo], ([py, a]: number[]) => (a ? (py / (meio.altura || 1)) * camada.paralaxe : 0)), MOLA_CARD)

  /* Inclinação: o card olha para o cursor, e quanto mais perto, mais inclina. */
  const alvo = useTransform([ponteiro.x, ponteiro.y, ponteiro.ativo], ([px, py, a]: number[]) => {
    if (!a) return { rx: 0, ry: 0, perto: 0 }
    const vx = px - cx
    const vy = py - cy
    const perto = 1 - limitar(Math.hypot(vx, vy) / ALCANCE_PROXIMIDADE)
    return {
      rx: -limitar(vy / ALCANCE_INCLINACAO, -1, 1) * INCLINACAO_MAXIMA * perto,
      ry: limitar(vx / ALCANCE_INCLINACAO, -1, 1) * INCLINACAO_MAXIMA * perto,
      perto,
    }
  })
  const giroX = useSpring(useTransform(alvo, (v) => v.rx), MOLA_CARD)
  const giroY = useSpring(useTransform(alvo, (v) => v.ry), MOLA_CARD)
  const brilho = useSpring(useTransform(alvo, (v) => v.perto * 0.9), MOLA_CARD)
  /* A espessura aparece do lado oposto à inclinação, e o reflexo anda com ela. */
  const bordaX = useTransform(giroY, (v) => -v * 0.28)
  const bordaY = useTransform(giroX, (v) => v * 0.28 + 3)
  const luzX = useTransform(giroY, (v) => `${50 + v * 3}%`)
  const luzY = useTransform(giroX, (v) => `${50 - v * 3}%`)
  const reflexo = useMotionTemplate`radial-gradient(circle at ${luzX} ${luzY}, color-mix(in srgb, var(--ds-sobre-midia) 34%, transparent), transparent 62%)`

  const cor = item.kind === 'curriculo' ? 'papel' : (item.color ?? 'papel')
  const tamanho = celular ? 'sm' : 'md'
  const base = { left: `calc(50% + ${cx}px)`, top: `calc(50% + ${cy}px)` }

  if (parado) {
    return (
      <div style={{ ...base, transform: `translate(-50%, -50%) scale(${camada.escala * fator * (celular ? 0.86 : 1)}) rotate(${lugar.giro}deg)` }} className={cn('absolute', camada.classe)}>
        <CartaoMini {...item} size={tamanho} className={camada.sombra} />
      </div>
    )
  }

  return (
    <div style={base} className={cn('absolute size-0', camada.classe)}>
      <motion.div style={{ x, y, scale: escala, opacity: opacidade }} className="absolute top-0 left-0 will-change-transform">
        <motion.div style={{ x: paralaxeX, y: paralaxeY }} className="-translate-x-1/2 -translate-y-1/2">
          <motion.div style={{ rotateX: giroX, rotateY: giroY, rotateZ: lugar.giro, transformPerspective: 900 }} className="relative will-change-transform">
            <motion.div
              aria-hidden="true"
              style={{ x: bordaX, y: bordaY }}
              className={cn(
                'absolute inset-0 rounded-[18px] brightness-75',
                cor === 'papel' ? 'bg-ds-line' : cor === 'vinho' ? 'bg-ds-brand-hover' : 'bg-ds-tinta-quente',
              )}
            />
            <CartaoMini {...item} size={tamanho} className={cn('relative', camada.sombra)} />
            <motion.div aria-hidden="true" style={{ backgroundImage: reflexo, opacity: brilho }} className="pointer-events-none absolute inset-0 rounded-[18px]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/**
 * Aglomerado de cards em três camadas de profundidade, em volta de um título gigante. Os cards chegam
 * voando conforme a seção entra na tela e se afastam quando ela sai; com o cursor, o bloco gira em 3D,
 * as camadas deslocam em paralaxe e os cards mais próximos inclinam. Com movimento reduzido, fica parado.
 */
export function Aglomerado3D({ id, title, description, items, interactive = true, headingLevel: Titulo = 'h2', compact = false, className }: Aglomerado3DProps) {
  const reduzir = useReducedMotion()
  const secao = useRef<HTMLElement>(null)
  const palco = useRef<HTMLDivElement>(null)
  const [largura, setLargura] = useState(LARGURA_CHEIA)
  const [fino, setFino] = useState(false)

  useEffect(() => {
    const elemento = palco.current
    if (!elemento) return
    const medir = () => setLargura(elemento.clientWidth)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(elemento)
    const consulta = window.matchMedia('(hover: hover) and (pointer: fine)')
    const ler = () => setFino(consulta.matches)
    ler()
    consulta.addEventListener('change', ler)
    return () => {
      observador.disconnect()
      consulta.removeEventListener('change', ler)
    }
  }, [])

  const celular = largura < LARGURA_CELULAR
  const fator = celular ? 1 : limitar(largura / LARGURA_CHEIA, 0.5, 1)
  const lugares = celular ? LUGARES_CELULAR : LUGARES
  const altura = celular ? ALTURA_CELULAR : ALTURA * fator
  const meio = { largura: largura / 2, altura: altura / 2 }
  const reage = interactive && fino && !celular && !reduzir

  const { scrollYProgress } = useScroll({ target: secao, offset: ['start end', 'end start'] })
  const rolagem = useSpring(scrollYProgress, MOLA_ROLAGEM)
  const entrada = useTransform(rolagem, (v) => suave(trecho(v, 0.08, 0.46)))
  const saida = useTransform(rolagem, (v) => trecho(v, 0.74, 1))
  const opacidadeTexto = useTransform(rolagem, (v) => trecho(v, 0.16, 0.4) * (1 - trecho(v, 0.8, 0.98)))
  const subidaTexto = useTransform(rolagem, (v) => (1 - suave(trecho(v, 0.16, 0.44))) * 24)

  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const ativo = useMotionValue(0)
  const giroX = useSpring(useTransform([py, ativo], ([y, a]: number[]) => (a ? -(y / (meio.altura || 1)) * GIRO_DO_BLOCO : 0)), MOLA_BLOCO)
  const giroY = useSpring(useTransform([px, ativo], ([x, a]: number[]) => (a ? (x / (meio.largura || 1)) * GIRO_DO_BLOCO : 0)), MOLA_BLOCO)

  const mover = (evento: PointerEvent<HTMLDivElement>) => {
    if (!reage || evento.pointerType !== 'mouse') return
    const caixa = evento.currentTarget.getBoundingClientRect()
    px.set(evento.clientX - caixa.left - caixa.width / 2)
    py.set(evento.clientY - caixa.top - caixa.height / 2)
    ativo.set(1)
  }

  const texto = (
    <>
      <Titulo className="m-0 text-ds-gigante text-balance text-ds-strong">
        {title}
      </Titulo>
      {description && <p className="mx-auto mt-24 mb-0 max-w-[520px] text-ds-texto-grande text-balance text-ds-subtle">{description}</p>}
    </>
  )
  /* No desktop o texto encolhe junto com os cards, para a proporção do desenho não mudar. */
  const escalaTexto = celular ? 1 : fator
  const cards = items.slice(0, lugares.length)

  return (
    <section id={id} ref={secao} className={cn('relative overflow-clip font-ds-sans', !compact && 'py-96 @tela-md:py-160', className)}>
      <div
        ref={palco}
        onPointerMove={mover}
        onPointerLeave={() => ativo.set(0)}
        style={{ height: altura, perspective: 1400 }}
        className="relative mx-auto w-full max-w-[1440px]"
      >
        <motion.div style={reage ? { rotateX: giroX, rotateY: giroY } : undefined} className="absolute inset-0 will-change-transform">
          <div aria-hidden="true">
            {cards.map((item, indice) => (
              <Card
                key={`${celular}-${indice}`}
                item={item}
                lugar={lugares[indice]}
                fator={fator}
                celular={celular}
                ponteiro={{ x: px, y: py, ativo }}
                entrada={entrada}
                saida={saida}
                meio={meio}
                parado={!!reduzir}
              />
            ))}
          </div>
          <motion.div
            style={reduzir ? { scale: escalaTexto } : { opacity: opacidadeTexto, y: subidaTexto, scale: escalaTexto }}
            className={cn('absolute top-1/2 left-1/2 z-2 -translate-x-1/2 -translate-y-1/2 px-24 text-center', celular ? 'w-full' : 'w-[900px]')}
          >
            {texto}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

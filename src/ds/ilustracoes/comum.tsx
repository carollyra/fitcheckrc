/* oxlint-disable react/only-export-components -- traços, texto e tempos são compartilhados pelas cenas junto com a moldura */
import { motion, useInView, useReducedMotion, type Transition, type Variant, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva } from '../tokens/motion'

export type IlustracaoSize = 'sm' | 'md' | 'lg'

/** `repouso`: desenho neutro. `vivo`: a cena rodando, ou parada no quadro final. */
export type Fase = 'repouso' | 'vivo'

export type Cena = {
  fase: Fase
  /** Sem transições: movimento reduzido ou `animated={false}`. */
  estatico: boolean
  /** Toda variante das cenas passa por aqui: parada, ela vira só o quadro final, sem quadros intermediários nem transição. */
  v: (variantes: Variants | undefined) => Variants | undefined
}

export type IlustracaoProps = {
  size?: IlustracaoSize
  /** Descrição para leitores de tela. Sem ela a ilustração é decorativa e fica fora da árvore de acessibilidade. */
  title?: string
  /** `false` congela o desenho: no repouso, ou no quadro final se `active`. */
  animated?: boolean
  /** Força o estado de hover, para controlar a cena por fora. */
  active?: boolean
  /** Roda sozinha, em loop com pausa, enquanto estiver visível. Sem ela, roda uma vez ao entrar na tela e a cada hover. */
  loop?: boolean
  /** Para largura fluida, passe `w-full`. */
  className?: string
}

/** Todas as cenas usam o mesmo quadro, para alinharem em grade. */
const QUADRO = { largura: 240, altura: 180 } as const

const larguras: Record<IlustracaoSize, number> = { sm: 160, md: 240, lg: 360 }

// Tempo parado no quadro final e, no loop, no repouso antes de recomeçar.
const PAUSA_FINAL = 1.4
const PAUSA_REPOUSO = 0.9

export const traco = { fill: 'none', stroke: 'var(--ds-fg)', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
export const tracoSutil = { ...traco, stroke: 'var(--ds-fg-subtle)' } as const
export const tracoFraco = { ...traco, stroke: 'var(--ds-border-strong)' } as const
export const tracejado = { ...tracoFraco, strokeDasharray: '3 3' } as const

/** Texto das cenas: sempre mono e pequeno. */
export const mono = { className: 'font-ds-mono', fontSize: 9, fontWeight: 500, fill: 'var(--ds-fg-subtle)' } as const

/** Volta ao repouso: curta, para não competir com a próxima rodada. */
export const volta: Transition = { duration: 0.25, ease: curva }

/**
 * Opacidade de um elemento que só aparece entre `de` e `ate` (em segundos) numa cena de `total` segundos.
 * Sem `ate`, fica até o fim, e é isso que aparece no quadro final.
 */
export function janela(total: number, de: number, ate?: number): Variant {
  const corte = 0.05 / total
  const pontos: Array<[number, number]> = de <= 0 ? [[0, 1]] : [[0, 0], [de / total, 0], [de / total + corte, 1]]
  if (ate === undefined) pontos.push([1, 1])
  else pontos.push([ate / total, 1], [ate / total + corte, 0], [1, 0])
  return {
    opacity: pontos.map(([, valor]) => valor),
    transition: { duration: total, times: pontos.map(([tempo]) => Math.min(1, tempo)), ease: 'linear' },
  }
}

const comoEsta = (variantes: Variants | undefined) => variantes

/** Reduz cada variante ao seu último quadro. */
function quadroFinal(variantes: Variants | undefined): Variants | undefined {
  if (!variantes) return variantes
  const paradas: Variants = {}
  for (const [nome, variante] of Object.entries(variantes)) {
    if (typeof variante === 'function') continue
    const alvo: Record<string, unknown> = {}
    for (const [prop, valor] of Object.entries(variante)) {
      if (prop === 'transition') continue
      alvo[prop] = Array.isArray(valor) ? valor[valor.length - 1] : valor
    }
    paradas[nome] = alvo as Variant
  }
  return paradas
}

type MolduraProps = IlustracaoProps & {
  /** Duração da cena em segundos, para o loop saber quando pausar. */
  duracao: number
  /** Cena sem fim (indicador de carregamento): no loop fica viva o tempo todo, sem voltar ao repouso. */
  continuo?: boolean
  children: (cena: Cena) => ReactNode
}

/**
 * Moldura de toda ilustração: o SVG, a acessibilidade e a fase da cena.
 * Os filhos animam por variantes `repouso` e `vivo`, que descem daqui.
 */
export function Moldura({ size = 'md', title, animated = true, active = false, loop = false, className, duracao, continuo = false, children }: MolduraProps) {
  const reduzir = useReducedMotion()
  const ref = useRef<SVGSVGElement>(null)
  const naTela = useInView(ref, { amount: 0.4 })
  const [sobre, setSobre] = useState(false)
  const [tocando, setTocando] = useState(false)
  const estatico = !animated || Boolean(reduzir)

  useEffect(() => {
    if (estatico || !naTela) return
    let espera = 0
    const tocar = () => {
      setTocando(true)
      if (loop && continuo) return
      espera = window.setTimeout(() => {
        setTocando(false)
        if (loop) espera = window.setTimeout(tocar, PAUSA_REPOUSO * 1000)
      }, (duracao + PAUSA_FINAL) * 1000)
    }
    espera = window.setTimeout(tocar, 250)
    return () => {
      window.clearTimeout(espera)
      setTocando(false)
    }
  }, [estatico, naTela, loop, continuo, duracao])

  // Com movimento reduzido o quadro final é o mais legível; parada a pedido, fica no repouso até alguém ativar.
  const fase: Fase = reduzir ? 'vivo' : estatico ? (active ? 'vivo' : 'repouso') : active || sobre || tocando ? 'vivo' : 'repouso'
  const largura = larguras[size]

  return (
    <motion.svg
      ref={ref}
      // Parada, a troca de fase remonta o desenho já no quadro certo, sem transição.
      key={estatico ? fase : 'viva'}
      initial={estatico ? fase : 'repouso'}
      // Sem `animate` quando parada: as variantes com quadros rodariam mesmo partindo do quadro final.
      animate={estatico ? undefined : fase}
      onPointerEnter={() => setSobre(true)}
      onPointerLeave={() => setSobre(false)}
      viewBox={`0 0 ${QUADRO.largura} ${QUADRO.altura}`}
      width={largura}
      height={(largura * QUADRO.altura) / QUADRO.largura}
      fill="none"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={cn('block h-auto max-w-full shrink-0', className)}
    >
      {title && <title>{title}</title>}
      {/* Área de hover do quadro inteiro, não só dos traços. */}
      <rect width={QUADRO.largura} height={QUADRO.altura} fill="transparent" />
      {children({ fase, estatico, v: estatico ? quadroFinal : comoEsta })}
    </motion.svg>
  )
}

type EspectroProps = { id: string; x1?: number; y1?: number; x2?: number; y2?: number }

/** Gradiente do espectro em coordenadas do desenho, para valer também em linhas retas (que não têm caixa). */
export function Espectro({ id, x1 = 20, y1 = 0, x2 = 220, y2 = 0 }: EspectroProps) {
  return (
    <defs>
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
        <stop offset="0" stopColor="var(--ds-espectro-ciano)" />
        <stop offset="0.25" stopColor="var(--ds-espectro-azul)" />
        <stop offset="0.5" stopColor="var(--ds-espectro-violeta)" />
        <stop offset="0.75" stopColor="var(--ds-espectro-rosa)" />
        <stop offset="1" stopColor="var(--ds-espectro-laranja)" />
      </linearGradient>
    </defs>
  )
}

const DOBRA = 12
const CANTO = 4

type FolhaProps = {
  x: number
  y: number
  w: number
  h: number
  /** Moldura tracejada, para documento que ainda não existe. */
  tracejada?: boolean
  stroke?: string
  fill?: string
}

/** Folha de documento com o canto dobrado. */
export function Folha({ x, y, w, h, tracejada = false, stroke = 'var(--ds-fg)', fill = 'var(--ds-surface)' }: FolhaProps) {
  const direita = x + w
  const base = y + h
  const contorno =
    `M${x + CANTO} ${y}H${direita - DOBRA}L${direita} ${y + DOBRA}V${base - CANTO}` +
    `Q${direita} ${base} ${direita - CANTO} ${base}H${x + CANTO}Q${x} ${base} ${x} ${base - CANTO}V${y + CANTO}Q${x} ${y} ${x + CANTO} ${y}Z`
  return (
    <>
      <path {...traco} stroke={stroke} fill={fill} strokeDasharray={tracejada ? '3 3' : undefined} d={contorno} />
      <path {...traco} stroke={stroke} d={`M${direita - DOBRA} ${y}V${y + DOBRA}H${direita}`} />
    </>
  )
}

type FeixeProps = { x1: number; x2: number; y: number; espectro: string }

/** Feixe de leitura: a linha em espectro e um halo largo e fraco por trás. */
export function Feixe({ x1, x2, y, espectro }: FeixeProps) {
  const linha = `M${x1} ${y}H${x2}`
  return (
    <>
      <path d={linha} stroke={`url(#${espectro})`} strokeWidth="7" strokeLinecap="round" strokeOpacity="0.16" />
      <path d={linha} stroke={`url(#${espectro})`} strokeWidth="1.5" strokeLinecap="round" />
    </>
  )
}

/** Marcas de registro nos quatro cantos de uma área. */
export function MarcasRegistro({ x, y, w, h, braco = 6 }: { x: number; y: number; w: number; h: number; braco?: number }) {
  const direita = x + w
  const base = y + h
  return (
    <path
      {...tracoFraco}
      d={
        `M${x} ${y - braco}V${y + braco}M${x - braco} ${y}H${x + braco}` +
        `M${direita} ${y - braco}V${y + braco}M${direita - braco} ${y}H${direita + braco}` +
        `M${x} ${base - braco}V${base + braco}M${x - braco} ${base}H${x + braco}` +
        `M${direita} ${base - braco}V${base + braco}M${direita - braco} ${base}H${direita + braco}`
      }
    />
  )
}

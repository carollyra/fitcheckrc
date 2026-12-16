import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type CartaoFinish = 'papel' | 'linho' | 'indigo' | 'holografico' | 'costurado'
export type CartaoSize = 'sm' | 'md' | 'lg'

/** O cartão é desenhado sempre nesta medida e depois escalado, para as camadas manterem a proporção. */
const LARGURA = 280
const ALTURA = 392
const RAIO = 18

const larguras: Record<CartaoSize, number> = { sm: 200, md: 280, lg: 360 }

/** Inclinação máxima em graus, em cada eixo. */
const GIRO_X = 13
const GIRO_Y = 16

const MOLA_PONTEIRO = { stiffness: 140, damping: 18, mass: 0.7 }
const MOLA_ROLAGEM = { stiffness: 90, damping: 22, mass: 0.6 }

type Material = {
  fundo: string
  /** Trama ou grão por cima do fundo. */
  textura?: string
  verso: string
  beirada: string
  tinta: string
  tintaSuave: string
  barra: string
  etiquetaFundo: string
  etiquetaTinta: string
  acento: string
  trilho: string
  /** Mancha de luz que anda com a inclinação. Sem ela, a folha fica lisa. */
  luz?: string
  luzMistura: CSSProperties['mixBlendMode']
  /** Faixa de brilho que atravessa o cartão, de 0 a 1. */
  faixa: number
  /** Cor da sombra projetada. Sem ela, vale a sombra padrão. */
  sombra?: string
}

/** Grão fino de papel: ruído em SVG tingido com a cor dada (canais de 0 a 1). */
const grao = (cor: [number, number, number], opacidade: number) => {
  const [r, g, b] = cor
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='g'>` +
    `<feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/>` +
    `<feColorMatrix values='0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  0 0 0 ${opacidade} 0'/>` +
    `</filter><rect width='100%' height='100%' filter='url(#g)'/></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const LUZ_CLARA =
  'radial-gradient(circle at center, rgb(255 255 255 / 0.95) 0%, rgb(255 255 255 / 0) 30%, rgb(24 24 48 / 0) 42%, rgb(24 24 48 / 0.1) 72%)'

const materiais: Record<CartaoFinish, Material> = {
  papel: {
    fundo: '#ffffff',
    verso: '#e8e8ed',
    beirada: '#e8e8ed',
    tinta: 'var(--ds-gray-900)',
    tintaSuave: 'var(--ds-gray-600)',
    barra: 'rgb(29 29 31 / 0.1)',
    etiquetaFundo: 'var(--ds-indigo-50)',
    etiquetaTinta: 'var(--ds-indigo-600)',
    acento: 'var(--ds-indigo-500)',
    trilho: 'rgb(29 29 31 / 0.08)',
    luzMistura: 'normal',
    faixa: 0,
    sombra: 'rgb(29 29 31 / 0.16)',
  },
  linho: {
    fundo: '#faf8f3',
    textura: [
      'repeating-linear-gradient(0deg, rgb(120 108 84 / 0.018) 0 1px, transparent 1px 4px)',
      'repeating-linear-gradient(90deg, rgb(120 108 84 / 0.014) 0 1px, transparent 1px 4px)',
      grao([0.45, 0.4, 0.32], 0.012),
    ].join(', '),
    verso: '#e6e2d8',
    beirada: 'rgb(96 84 60 / 0.1)',
    tinta: 'var(--ds-gray-900)',
    tintaSuave: 'var(--ds-gray-600)',
    barra: 'rgb(60 52 36 / 0.1)',
    etiquetaFundo: 'rgb(255 255 255 / 0.8)',
    etiquetaTinta: 'var(--ds-indigo-600)',
    acento: 'var(--ds-indigo-600)',
    trilho: 'rgb(60 52 36 / 0.09)',
    luz: 'radial-gradient(circle at center, rgb(255 255 255 / 0.8) 0%, rgb(255 255 255 / 0) 32%, rgb(60 52 36 / 0) 42%, rgb(60 52 36 / 0.02) 72%)',
    luzMistura: 'normal',
    faixa: 0,
  },
  indigo: {
    fundo: 'linear-gradient(155deg, var(--ds-indigo-600) 0%, var(--ds-indigo-800) 52%, var(--ds-indigo-900) 100%)',
    textura: grao([1, 1, 1], 0.07),
    verso: '#14143a',
    beirada: 'rgb(255 255 255 / 0.14)',
    tinta: '#ffffff',
    tintaSuave: 'rgb(255 255 255 / 0.68)',
    barra: 'rgb(255 255 255 / 0.16)',
    etiquetaFundo: 'rgb(255 255 255 / 0.12)',
    etiquetaTinta: '#ffffff',
    acento: 'var(--ds-linha)',
    trilho: 'rgb(255 255 255 / 0.16)',
    luz: 'radial-gradient(circle at center, rgb(190 190 255 / 0.55) 0%, rgb(160 160 255 / 0.12) 28%, rgb(8 8 40 / 0) 44%, rgb(8 8 40 / 0.32) 74%)',
    luzMistura: 'normal',
    faixa: 0.7,
  },
  holografico: {
    fundo: 'linear-gradient(165deg, #f7f7fc 0%, #e4e4ee 100%)',
    textura: grao([0.3, 0.3, 0.4], 0.12),
    verso: '#c3c3d2',
    beirada: 'rgb(255 255 255 / 0.7)',
    tinta: 'var(--ds-gray-900)',
    tintaSuave: '#4d4d57',
    barra: 'rgb(29 29 31 / 0.13)',
    etiquetaFundo: 'rgb(255 255 255 / 0.66)',
    etiquetaTinta: 'var(--ds-indigo-700)',
    acento: 'var(--ds-indigo-600)',
    trilho: 'rgb(29 29 31 / 0.1)',
    luz: 'radial-gradient(circle at center, rgb(255 255 255 / 0.9) 0%, rgb(255 255 255 / 0) 30%)',
    luzMistura: 'normal',
    faixa: 0.8,
  },
  costurado: {
    fundo: 'linear-gradient(165deg, #f8f7f4 0%, #eeece6 100%)',
    textura: grao([0.2, 0.2, 0.2], 0.2),
    verso: '#cfccc3',
    beirada: 'rgb(29 29 31 / 0.08)',
    tinta: 'var(--ds-gray-900)',
    tintaSuave: 'var(--ds-gray-600)',
    barra: 'rgb(29 29 31 / 0.1)',
    etiquetaFundo: '#ffffff',
    etiquetaTinta: 'var(--ds-indigo-600)',
    acento: 'var(--ds-indigo-500)',
    trilho: 'rgb(29 29 31 / 0.08)',
    luz: LUZ_CLARA,
    luzMistura: 'normal',
    faixa: 0.2,
  },
}

const PELICULA_ARCO_IRIS =
  'repeating-linear-gradient(115deg, #ff9ec7 0%, #ffe08f 9%, #a4f0c4 18%, #8fd0ff 27%, #bca6ff 36%, #ff9ec7 45%)'
const PELICULA_RAIOS =
  'repeating-conic-gradient(from 0deg at 50% 50%, rgb(255 255 255 / 0) 0deg, rgb(255 255 255 / 0.9) 14deg, rgb(120 220 255 / 0.5) 24deg, rgb(255 255 255 / 0) 40deg, rgb(255 170 230 / 0.45) 58deg, rgb(255 255 255 / 0) 72deg)'

const semHoverConsulta = '(hover: none)'
const assinarSemHover = (avisar: () => void) => {
  const consulta = window.matchMedia(semHoverConsulta)
  consulta.addEventListener('change', avisar)
  return () => consulta.removeEventListener('change', avisar)
}
const lerSemHover = () => window.matchMedia(semHoverConsulta).matches

const limitar = (valor: number, minimo = -0.5, maximo = 0.5) => Math.min(maximo, Math.max(minimo, valor))
const aFrente = (z: number): CSSProperties => ({ transform: `translateZ(${z}px)` })

export type CartaoCurriculo3DProps = {
  /** Acabamento do material do cartão. */
  finish?: CartaoFinish
  /** Largura máxima de 200, 280 ou 360px. O cartão encolhe junto se o contêiner for menor. */
  size?: CartaoSize
  name?: string
  role?: string
  /** Nota de aderência, de 0 a 100. */
  score?: number
  tags?: string[]
  /** Inclinação fixa, de -1 a 1 em cada eixo. Desliga o mouse e o scroll. */
  tilt?: { x: number; y: number }
  className?: string
  /** Substitui o mini currículo. Fica numa camada à frente da folha, dentro de um contexto 3D. */
  children?: ReactNode
}

/**
 * Cartão-currículo que inclina em perspectiva seguindo o mouse; sem hover (toque), a inclinação vem
 * da posição do cartão na janela. A luz, a película e a sombra derivam dos mesmos valores da inclinação.
 */
export function CartaoCurriculo3D({
  finish = 'papel',
  size = 'md',
  name = 'Júlia Andrade',
  role = 'Designer de produto sênior',
  score = 92,
  tags = ['Figma', 'Pesquisa', 'Design system'],
  tilt,
  className,
  children,
}: CartaoCurriculo3DProps) {
  const reduzir = useReducedMotion()
  const semHover = useSyncExternalStore(assinarSemHover, lerSemHover, () => false)
  const palco = useRef<HTMLDivElement>(null)
  const [escala, setEscala] = useState(larguras[size] / LARGURA)
  const material = materiais[finish]

  const ponteiroX = useMotionValue(0)
  const ponteiroY = useMotionValue(0)
  const molaX = useSpring(ponteiroX, MOLA_PONTEIRO)
  const molaY = useSpring(ponteiroY, MOLA_PONTEIRO)
  const { scrollYProgress } = useScroll({ target: palco, offset: ['start end', 'end start'] })
  const rolagem = useSpring(scrollYProgress, MOLA_ROLAGEM)
  /** 0: segue o ponteiro (ou a inclinação fixa); 1: segue a rolagem. */
  const fonte = useMotionValue(0)

  const fixo = tilt !== undefined
  const fixoX = tilt?.x ?? 0
  const fixoY = tilt?.y ?? 0
  const porRolagem = semHover && !fixo && !reduzir

  useEffect(() => {
    fonte.set(porRolagem ? 1 : 0)
    if (reduzir) {
      ponteiroX.jump(0)
      ponteiroY.jump(0)
    } else if (fixo) {
      ponteiroX.set(limitar(fixoX / 2))
      ponteiroY.set(limitar(fixoY / 2))
    }
  }, [fonte, ponteiroX, ponteiroY, porRolagem, reduzir, fixo, fixoX, fixoY])

  useEffect(() => {
    const no = palco.current
    if (!no) return
    const observador = new ResizeObserver(([entrada]) => setEscala(entrada.contentRect.width / LARGURA))
    observador.observe(no)
    return () => observador.disconnect()
  }, [])

  // Inclinação normalizada de -0.5 a 0.5. Tudo o mais (giro, luz, película, sombra) sai daqui.
  const inclX = useTransform<number, number>([molaX, rolagem, fonte], ([x, r, f]) => (f ? limitar((r - 0.5) * -0.45) : x))
  const inclY = useTransform<number, number>([molaY, rolagem, fonte], ([y, r, f]) => (f ? limitar((r - 0.5) * 1.5) : y))

  const rotateX = useTransform(inclY, (y) => y * -2 * GIRO_X)
  const rotateY = useTransform(inclX, (x) => x * 2 * GIRO_Y)
  const forca = useTransform<number, number>([inclX, inclY], ([x, y]) => Math.min(1, Math.hypot(x, y) * 2))

  const luzX = useTransform(inclX, (x) => (x - 0.22) * LARGURA * 1.3)
  const luzY = useTransform(inclY, (y) => (y - 0.26) * ALTURA * 1.3)
  const luzOpacidade = useTransform(forca, (f) => 0.55 + f * 0.45)
  const faixaX = useTransform<number, number>([inclX, inclY], ([x, y]) => (x * 1.6 + y * 0.8) * -LARGURA * 1.5)
  const faixaOpacidade = useTransform(forca, (f) => f * material.faixa)
  const peliculaX = useTransform(inclX, (x) => x * -220)
  const peliculaY = useTransform(inclY, (y) => y * -260)
  const raiosGiro = useTransform<number, number>([inclX, inclY], ([x, y]) => x * 70 + y * 45)
  const peliculaOpacidade = useTransform(forca, (f) => 0.3 + f * 0.26)
  const raiosOpacidade = useTransform(forca, (f) => 0.2 + f * 0.5)
  const sombraX = useTransform(inclX, (x) => x * -34)
  const sombraY = useTransform(inclY, (y) => 16 + y * -26)

  const seguir = (evento: PointerEvent<HTMLDivElement>) => {
    if (reduzir || fixo || porRolagem || evento.pointerType === 'touch') return
    const caixa = evento.currentTarget.getBoundingClientRect()
    ponteiroX.set(limitar((evento.clientX - caixa.left) / caixa.width - 0.5))
    ponteiroY.set(limitar((evento.clientY - caixa.top) / caixa.height - 0.5))
  }

  const soltar = () => {
    if (fixo) return
    ponteiroX.set(0)
    ponteiroY.set(0)
  }

  const camada = 'pointer-events-none absolute'
  const centro: CSSProperties = { top: '50%', left: '50%' }

  return (
    <div
      ref={palco}
      role={children ? undefined : 'img'}
      aria-label={children ? undefined : `Currículo de ${name}, ${role}. Aderência de ${score}%.`}
      onPointerMove={seguir}
      onPointerLeave={soltar}
      className={cn('relative w-full select-none', className)}
      style={{ maxWidth: larguras[size], aspectRatio: `${LARGURA} / ${ALTURA}` }}
    >
      <div
        aria-hidden={children ? undefined : true}
        className="absolute top-0 left-0 font-ds-sans"
        style={{ width: LARGURA, height: ALTURA, transform: `scale(${escala})`, transformOrigin: 'top left', perspective: 900 }}
      >
        <motion.div
          className={camada}
          style={{
            inset: '6% 7% 2%',
            borderRadius: RAIO * 2,
            background: material.sombra ?? 'rgb(22 22 50 / 0.3)',
            filter: 'blur(22px)',
            x: sombraX,
            y: sombraY,
          }}
        />

        <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}>
          {/* Verso um pouco atrás: aparece na beirada quando o cartão inclina e dá espessura. */}
          <div className={cn(camada, 'inset-0')} style={{ borderRadius: RAIO, background: material.verso, transform: 'translateZ(-3px)' }} />

          {/* A folha é chata e recorta os materiais; o conteúdo fica fora dela para poder ter profundidade. */}
          <div className="absolute inset-0 isolate overflow-hidden" style={{ borderRadius: RAIO, background: material.fundo }}>
            {material.textura && (
              // A trama é desenhada na medida final e sem escala, para os fios caírem em pixels inteiros.
              <div
                className={cn(camada, 'top-0 left-0')}
                style={{
                  width: LARGURA * escala,
                  height: ALTURA * escala,
                  transform: `scale(${1 / escala})`,
                  transformOrigin: 'top left',
                  backgroundImage: material.textura,
                }}
              />
            )}

            {finish === 'holografico' && (
              <>
                <motion.div
                  className={camada}
                  style={{
                    ...centro,
                    width: LARGURA * 3.4,
                    height: ALTURA * 3.4,
                    marginLeft: LARGURA * -1.7,
                    marginTop: ALTURA * -1.7,
                    backgroundImage: PELICULA_ARCO_IRIS,
                    mixBlendMode: 'multiply',
                    x: peliculaX,
                    y: peliculaY,
                    opacity: peliculaOpacidade,
                  }}
                />
                <motion.div
                  className={camada}
                  style={{
                    // O centro dos raios fica fora da folha, para o ponto de encontro nunca aparecer.
                    top: '-22%',
                    left: '118%',
                    width: ALTURA * 4,
                    height: ALTURA * 4,
                    marginLeft: ALTURA * -2,
                    marginTop: ALTURA * -2,
                    backgroundImage: PELICULA_RAIOS,
                    mixBlendMode: 'soft-light',
                    rotate: raiosGiro,
                    opacity: raiosOpacidade,
                  }}
                />
              </>
            )}

            {material.luz && (
              <motion.div
                className={camada}
                style={{
                  ...centro,
                  width: ALTURA * 3,
                  height: ALTURA * 3,
                  marginLeft: ALTURA * -1.5,
                  marginTop: ALTURA * -1.5,
                  backgroundImage: material.luz,
                  mixBlendMode: material.luzMistura,
                  x: luzX,
                  y: luzY,
                  opacity: luzOpacidade,
                }}
              />
            )}

            {material.faixa > 0 && (
              <motion.div
                className={camada}
                style={{
                  ...centro,
                  width: LARGURA * 5,
                  height: ALTURA * 2,
                  marginLeft: LARGURA * -2.5,
                  marginTop: -ALTURA,
                  backgroundImage:
                    'linear-gradient(105deg, rgb(255 255 255 / 0) 44%, rgb(255 255 255 / 0.5) 49.5%, rgb(255 255 255 / 0.08) 52%, rgb(255 255 255 / 0.28) 54%, rgb(255 255 255 / 0) 59%)',
                  x: faixaX,
                  opacity: faixaOpacidade,
                }}
              />
            )}

            <div className={cn(camada, 'inset-0')} style={{ borderRadius: RAIO, boxShadow: `inset 0 0 0 1px ${material.beirada}, inset 0 1px 0 rgb(255 255 255 / 0.35)` }} />
          </div>

          {finish === 'costurado' && (
            <div
              className={camada}
              style={{
                inset: 9,
                borderRadius: RAIO - 6,
                border: '1.5px dashed var(--ds-indigo-400)',
                boxShadow: '0 1px 0 rgb(255 255 255 / 0.8)',
                transform: 'translateZ(3px)',
              }}
            />
          )}

          <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', color: material.tinta }}>
            {children ? (
              <div className="absolute inset-0" style={aFrente(24)}>
                {children}
              </div>
            ) : (
              <MiniCurriculo material={material} name={name} role={role} score={score} tags={tags} recuo={finish === 'costurado' ? 28 : 24} />
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

type MiniCurriculoProps = { material: Material; name: string; role: string; score: number; tags: string[]; recuo: number }

const rotulo: CSSProperties = { fontSize: 7.5, lineHeight: '10px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }

function MiniCurriculo({ material, name, role, score, tags, recuo }: MiniCurriculoProps) {
  const nota = Math.round(Math.min(100, Math.max(0, score)))
  const iniciais = name
    .split(/\s+/)
    .filter(Boolean)
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
  const volta = 2 * Math.PI * 24

  const linhas = (larguras: number[]) =>
    larguras.map((largura, indice) => (
      <div key={indice} style={{ width: `${largura}%`, height: 5, borderRadius: 3, background: material.barra }} />
    ))

  return (
    <div className="absolute inset-0 flex flex-col" style={{ padding: recuo, transformStyle: 'preserve-3d' }}>
      <div className="flex items-start justify-between" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="flex items-center justify-center rounded-ds-full"
          style={{ ...aFrente(30), width: 40, height: 40, background: material.etiquetaFundo, color: material.etiquetaTinta, fontSize: 14, fontWeight: 600, letterSpacing: '-0.01em', boxShadow: `inset 0 0 0 1px ${material.trilho}` }}
        >
          {iniciais}
        </div>

        <div className="flex flex-col items-center" style={{ ...aFrente(52), gap: 4 }}>
          <div className="relative" style={{ width: 56, height: 56 }}>
            <svg viewBox="0 0 56 56" width="56" height="56" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="28" cy="28" r="24" fill="none" stroke={material.trilho} strokeWidth="4" />
              <circle
                cx="28"
                cy="28"
                r="24"
                fill="none"
                stroke={material.acento}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${(nota / 100) * volta} ${volta}`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center" style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }}>
              {nota}
            </span>
          </div>
          <span style={{ ...rotulo, color: material.tintaSuave }}>Aderência</span>
        </div>
      </div>

      <div className="flex flex-col" style={{ ...aFrente(34), gap: 2, marginTop: -6 }}>
        <span className="truncate" style={{ fontSize: 19, lineHeight: '24px', fontWeight: 600, letterSpacing: '-0.02em' }}>
          {name}
        </span>
        <span className="truncate" style={{ fontSize: 11.5, lineHeight: '15px', color: material.tintaSuave }}>
          {role}
        </span>
      </div>

      <div
        style={{
          ...aFrente(12),
          height: 1,
          margin: '16px 0',
          backgroundImage: `linear-gradient(to right, ${material.barra} 5px, transparent 5px)`,
          backgroundSize: '9px 1px',
        }}
      />

      <div className="flex flex-col" style={{ ...aFrente(14), gap: 7 }}>
        <span style={{ ...rotulo, color: material.tintaSuave, marginBottom: 2 }}>Experiência</span>
        {linhas([100, 88, 94, 62])}
      </div>

      <div className="flex flex-col" style={{ ...aFrente(14), gap: 7, marginTop: 18 }}>
        <span style={{ ...rotulo, color: material.tintaSuave, marginBottom: 2 }}>Formação</span>
        {linhas([76, 48])}
      </div>

      <div className="mt-auto flex flex-wrap" style={{ ...aFrente(40), gap: 5 }}>
        {tags.map((etiqueta) => (
          <span
            key={etiqueta}
            className="inline-flex items-center rounded-ds-full"
            style={{
              gap: 5,
              height: 22,
              padding: '0 9px 0 7px',
              fontSize: 10,
              fontWeight: 500,
              background: material.etiquetaFundo,
              color: material.etiquetaTinta,
              boxShadow: `inset 0 0 0 1px ${material.trilho}`,
            }}
          >
            {/* Furinho da etiqueta. */}
            <span className="rounded-ds-full" style={{ width: 5, height: 5, boxShadow: `inset 0 0 0 1px ${material.etiquetaTinta}`, opacity: 0.55 }} />
            {etiqueta}
          </span>
        ))}
      </div>
    </div>
  )
}

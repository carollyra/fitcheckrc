import { motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Nuvem3D } from './Nuvem3D'
import type { NuvemItem } from './nuvemItens'
import { MOLA_ROLAGEM, trecho, vaiEVolta } from './rolagem'

type Porte = 'mobile' | 'tablet' | 'desktop'

const consultas = { tablet: '(min-width: 768px)', desktop: '(min-width: 1024px)' }

const assinarPorte = (avisar: () => void) => {
  const listas = Object.values(consultas).map((consulta) => window.matchMedia(consulta))
  listas.forEach((lista) => lista.addEventListener('change', avisar))
  return () => listas.forEach((lista) => lista.removeEventListener('change', avisar))
}
const lerPorte = (): Porte =>
  window.matchMedia(consultas.desktop).matches ? 'desktop' : window.matchMedia(consultas.tablet).matches ? 'tablet' : 'mobile'

/** Escala dos objetos da nuvem em cada porte de tela. */
const escalas: Record<Porte, number> = { mobile: 0.72, tablet: 0.85, desktop: 1 }

export type AberturaNuvemProps = {
  /** Conteúdo do centro (título, campo). Some subindo quando a rolagem começa. */
  children: ReactNode
  /** Mídia que cresce do centro. Recebe `true` enquanto está aparecendo, para o vídeo só tocar quando visível. */
  media: (active: boolean) => ReactNode
  /** Legenda da mídia, em mono. */
  caption?: ReactNode
  /** Proporção da mídia (largura dividida pela altura). */
  mediaRatio?: number
  /** Objetos da nuvem. Por padrão, a lista do universo da análise. */
  items?: NuvemItem[]
  /** Quantos objetos entram em cada porte de tela. */
  counts?: Record<Porte, number>
  /** Comprimento do trilho de rolagem, em % da altura da janela. */
  length?: number
  /** Espaço reservado no topo, em px, para uma barra de navegação fixa. */
  offsetTop?: number
  /** Fundo do palco (grade, aura). Fica atrás de tudo. */
  background?: ReactNode
  className?: string
}

const CONTAGENS: Record<Porte, number> = { mobile: 12, tablet: 20, desktop: 36 }

/**
 * Abertura de página: uma nuvem 3D em volta do conteúdo central. Ao rolar, a nuvem passa pela
 * câmera, o centro some e uma mídia cresce do meio até quase a largura da tela. Tudo deriva da
 * rolagem e volta pelo mesmo caminho. Com movimento reduzido, a nuvem fica parada e a mídia vem logo abaixo.
 */
export function AberturaNuvem(props: AberturaNuvemProps) {
  const reduzir = useReducedMotion()
  return reduzir ? <Parada {...props} /> : <Rolagem {...props} />
}

function Rolagem({
  children,
  media,
  caption,
  mediaRatio = 16 / 9,
  items,
  counts = CONTAGENS,
  length = 280,
  offsetTop = 0,
  background,
  className,
}: AberturaNuvemProps) {
  const porte = useSyncExternalStore(assinarPorte, lerPorte, () => 'desktop' as Porte)
  const trilho = useRef<HTMLDivElement>(null)
  const aVista = useInView(trilho)
  const { scrollYProgress } = useScroll({ target: trilho, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, MOLA_ROLAGEM)

  const dispersao = useTransform(p, (v) => trecho(v, 0, 0.6))
  const centroOpacidade = useTransform(p, (v) => 1 - trecho(v, 0.02, 0.2))
  const centroY = useTransform(p, (v) => -140 * trecho(v, 0, 0.24))
  // Invisível, o centro deixa de segurar cliques, mas continua alcançável pelo teclado (ver `aoFocar`).
  const centroToque = useTransform(centroOpacidade, (o) => (o < 0.5 ? 'none' : 'auto'))
  const midiaEscala = useTransform(p, (v) => 0.12 + 0.88 * vaiEVolta(trecho(v, 0.1, 0.82)))
  const midiaOpacidade = useTransform(p, (v) => trecho(v, 0.1, 0.26))
  const legendaOpacidade = useTransform(p, (v) => trecho(v, 0.72, 0.88))

  const [midiaAtiva, setMidiaAtiva] = useState(false)
  useMotionValueEvent(p, 'change', (v) => setMidiaAtiva(v > 0.1))

  // Foco num campo do centro com a abertura já rolada (teclado ou um atalho da página): volta ao começo,
  // onde o centro está visível. A posição preso do palco engana a rolagem automática do navegador.
  const aoFocar = () => {
    const el = trilho.current
    if (!el || scrollYProgress.get() < 0.02) return
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
  }

  return (
    <div ref={trilho} data-abertura="" className={cn('relative', className)} style={{ height: `${length}vh` }}>
      <div className="sticky top-0 overflow-hidden" style={{ height: '100svh' }}>
        {background}

        <Nuvem3D items={items} count={counts[porte]} parallax={porte !== 'mobile'} dispersion={dispersao} itemScale={escalas[porte]} insetTop={offsetTop} className="size-full">
          <motion.div
            data-abertura-centro=""
            onFocus={aoFocar}
            className="will-change-transform"
            style={{ opacity: centroOpacidade, y: centroY, pointerEvents: centroToque, marginTop: offsetTop }}
          >
            {children}
          </motion.div>
        </Nuvem3D>

        <motion.figure
          data-abertura-midia=""
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-16 will-change-transform"
          style={{ opacity: midiaOpacidade, scale: midiaEscala, paddingTop: offsetTop }}
        >
          <div
            className="overflow-hidden rounded-ds-xl border border-ds-border bg-ds-bg-muted shadow-ds-4 md:rounded-ds-2xl"
            style={{ width: `min(92vw, calc((100svh - ${offsetTop + 96}px) * ${mediaRatio}))`, aspectRatio: mediaRatio }}
          >
            {media(midiaAtiva && aVista)}
          </div>
          {caption && (
            <motion.figcaption className="ds-rotulo" style={{ opacity: legendaOpacidade }}>
              {caption}
            </motion.figcaption>
          )}
        </motion.figure>
      </div>
    </div>
  )
}

/** Com movimento reduzido: sem trilho nem palco preso. A nuvem fica parada e a mídia aparece embaixo. */
function Parada({ children, media, caption, mediaRatio = 16 / 9, items, counts = CONTAGENS, offsetTop = 0, background, className }: AberturaNuvemProps) {
  const porte = useSyncExternalStore(assinarPorte, lerPorte, () => 'desktop' as Porte)
  return (
    <div data-abertura="" className={cn('relative', className)}>
      <div className="relative flex overflow-hidden" style={{ minHeight: '100svh' }}>
        {background}
        <Nuvem3D items={items} count={counts[porte]} paused itemScale={escalas[porte]} insetTop={offsetTop} className="w-full">
          <div data-abertura-centro="" style={{ marginTop: offsetTop }}>
            {children}
          </div>
        </Nuvem3D>
      </div>
      <figure data-abertura-midia="" className="mx-auto flex w-full max-w-ds-conteudo flex-col items-center gap-16 px-20 pb-80 md:px-32">
        <div className="w-full overflow-hidden rounded-ds-xl border border-ds-border bg-ds-bg-muted shadow-ds-3 md:rounded-ds-2xl" style={{ aspectRatio: mediaRatio }}>
          {media(false)}
        </div>
        {caption && <figcaption className="ds-rotulo">{caption}</figcaption>}
      </figure>
    </div>
  )
}

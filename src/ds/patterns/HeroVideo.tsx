import { motion, useMotionTemplate, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type HeroVideoFonte = { src: string; type: string }

export type HeroVideoProps = {
  id?: string
  /** Fontes do vídeo, na ordem de preferência. */
  sources: HeroVideoFonte[]
  /** Imagem mostrada enquanto o vídeo carrega e no lugar dele com movimento reduzido. */
  poster: string
  /** Título, em branco sobre o vídeo. Use <br /> para quebrar a linha. */
  title: ReactNode
  description?: ReactNode
  /** Chamada abaixo do texto, normalmente um Button `light`. */
  action?: ReactNode
  /** Legenda manuscrita que aparece quando o vídeo já virou card. */
  caption?: ReactNode
  /** Id do título, para `aria-labelledby` de fora. */
  titleId?: string
  className?: string
}

const limitar = (valor: number, minimo = 0, maximo = 1) => Math.min(maximo, Math.max(minimo, valor))
const trecho = (valor: number, inicio: number, fim: number) => limitar((valor - inicio) / (fim - inicio))
const assentar = (valor: number) => 1 - Math.pow(1 - valor, 3)

/* O trilho tem 230vh e o palco fica preso por 130vh; o vídeo termina de encolher em 110vh. */
const ALTURA_TRILHO = 2.3
const FIM_DO_ENCOLHER = 1.1
const MOLA = { stiffness: 170, damping: 30, mass: 0.4 }

function alturaDaJanela() {
  return typeof window === 'undefined' ? 800 : window.innerHeight
}

/**
 * Abertura em vídeo de tela cheia. Na rolagem, o vídeo encolhe até virar um card de cantos
 * arredondados, o texto sobe e some, e a legenda aparece. Tudo acompanha a rolagem, com mola.
 * Com movimento reduzido, fica só o poster parado, com o texto por cima.
 */
export function HeroVideo({ id, sources, poster, title, description, action, caption, titleId, className }: HeroVideoProps) {
  const reduzir = useReducedMotion()
  const trilho = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [altura, setAltura] = useState(alturaDaJanela)

  useEffect(() => {
    const medir = () => setAltura(window.innerHeight)
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  const { scrollYProgress } = useScroll({ target: trilho, offset: ['start start', 'end end'] })
  const suave = useSpring(scrollYProgress, MOLA)
  const progresso = useTransform(suave, (valor) => trecho(valor * (ALTURA_TRILHO - 1), 0, FIM_DO_ENCOLHER))
  const encolher = useTransform(progresso, assentar)

  const escala = useTransform(encolher, (valor) => 1 - 0.3 * valor)
  const descida = useTransform(encolher, (valor) => valor * 0.04 * altura)
  const transformacao = useMotionTemplate`scale(${escala}) translateY(${descida}px)`
  const raio = useTransform(encolher, (valor) => valor * 36)
  const opacidadeTexto = useTransform(progresso, (valor) => 1 - trecho(valor, 0, 0.45))
  const subidaTexto = useTransform(progresso, (valor) => -valor * 80)
  const eventosTexto = useTransform(opacidadeTexto, (valor) => (valor < 0.05 ? 'none' : 'auto'))
  const opacidadeLegenda = useTransform(progresso, (valor) => trecho(valor, 0.6, 0.9))

  /* O vídeo só roda enquanto o palco aparece. */
  useEffect(() => {
    const elemento = video.current
    const alvo = trilho.current
    if (!elemento || !alvo || reduzir) return
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) void elemento.play().catch(() => {})
      else elemento.pause()
    })
    observador.observe(alvo)
    return () => observador.disconnect()
  }, [reduzir])

  const texto = (
    <>
      <h1 id={titleId} className="m-0 text-[36px] text-ds-gray-0 leading-none font-semibold tracking-[-0.035em] text-balance @tela-md:text-[64px] @tela-lg:text-ds-display">
        {title}
      </h1>
      {description && <p className="mx-auto mt-[22px] mb-[30px] max-w-[560px] text-ds-body text-ds-gray-0 opacity-90 @tela-md:text-ds-lead">{description}</p>}
      {action}
    </>
  )
  const sombra = <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0.25),rgb(0_0_0/0.45))]" />

  if (reduzir) {
    return (
      <section id={id} aria-labelledby={titleId} className={cn('relative grid h-svh place-items-center overflow-hidden font-ds-sans', className)}>
        <div className="absolute inset-0">
          <img src={poster} alt="" className="size-full object-cover" />
          {sombra}
        </div>
        <div className="relative z-2 max-w-[980px] px-24 text-center text-ds-gray-0">{texto}</div>
      </section>
    )
  }

  return (
    <section id={id} ref={trilho} aria-labelledby={titleId} className={cn('relative h-[230vh] font-ds-sans', className)}>
      <div className="sticky top-0 grid h-screen place-items-center overflow-hidden">
        <motion.div style={{ transform: transformacao, borderRadius: raio }} className="absolute inset-0 overflow-hidden will-change-transform">
          <video ref={video} poster={poster} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" className="size-full object-cover">
            {sources.map((fonte) => (
              <source key={fonte.src} src={fonte.src} type={fonte.type} />
            ))}
          </video>
          {sombra}
        </motion.div>
        <motion.div
          style={{ opacity: opacidadeTexto, y: subidaTexto, pointerEvents: eventosTexto }}
          className="relative z-2 max-w-[980px] px-24 text-center text-ds-gray-0"
        >
          {texto}
        </motion.div>
        {caption && (
          <motion.p
            style={{ opacity: opacidadeLegenda }}
            className="absolute bottom-[7vh] left-1/2 z-3 m-0 w-max max-w-[calc(100%-48px)] -translate-x-1/2 text-center font-ds-manuscrita text-[22px] leading-normal font-semibold text-ds-fg @tela-md:text-[30px]"
          >
            {caption}
          </motion.p>
        )}
      </div>
    </section>
  )
}

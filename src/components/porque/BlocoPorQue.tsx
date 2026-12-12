import { motion, type Variants } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { porque } from '../../data/porque'
import { useCountUp } from '../../hooks/useCountUp'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Pill } from '../ui/Pill'
import { classesBloco } from './layout'

const ease = [0.22, 1, 0.36, 1] as const
const viewport = { once: true, amount: 0.3 }
const PASSO = 0.1
/** Ordem de entrada dos blocos: quando aparecem juntos, entram um depois do outro. */
const ORDEM = { cabecalho: 0, video: 1, legenda: 2, numeros: 3 }
/** Zoom leve da coluna de número no hover, só com mouse. */
const ZOOM_COLUNA = { scale: 1.04 }
const MOLA_COLUNA = { type: 'spring', stiffness: 260, damping: 24 } as const

type Entrada = Record<'bloco' | 'video', Variants>

/** Entrada (uma vez): fade com subida de 16px; o vídeo também cresce de leve. Com movimento reduzido, só fade. */
function criarEntrada(reduzir: boolean): Entrada {
  const visivel = (extra: object) => (indice: number) => ({
    opacity: 1,
    ...extra,
    transition: { duration: 0.6, delay: indice * PASSO, ease },
  })
  if (reduzir) {
    const fade: Variants = { oculto: { opacity: 0 }, visivel: visivel({}) }
    return { bloco: fade, video: fade }
  }
  return {
    bloco: { oculto: { opacity: 0, y: 16 }, visivel: visivel({ y: 0 }) },
    video: { oculto: { opacity: 0, y: 16, scale: 0.98 }, visivel: visivel({ y: 0, scale: 1 }) },
  }
}

export function BlocoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  const temHover = useMediaQuery('(hover: hover) and (pointer: fine)')
  const zoom = temHover && !reduzirMovimento ? ZOOM_COLUNA : undefined
  const entrada = useMemo(() => criarEntrada(reduzirMovimento), [reduzirMovimento])
  const [contar, setContar] = useState(false)
  const [linha1, linha2] = porque.titulo
  const animar = { initial: 'oculto', whileInView: 'visivel', viewport } as const

  return (
    <section aria-labelledby="porque-titulo" className={classesBloco}>
      <motion.div
        {...animar}
        variants={entrada.bloco}
        custom={ORDEM.cabecalho}
        className="flex flex-col items-center gap-16 text-center"
      >
        <Pill variant="branca">
          <span aria-hidden="true" className="text-primary-600">
            ✦
          </span>
          &nbsp;{porque.rotulo}
        </Pill>
        <h2 id="porque-titulo" className="font-display text-h1-sm tracking-titulo md:text-h1">
          <span className="block text-neutral-900">{linha1}</span>
          <span className="block text-neutral-400">{linha2}</span>
        </h2>
      </motion.div>

      <motion.div
        {...animar}
        variants={entrada.video}
        custom={ORDEM.video}
        role="img"
        aria-label={porque.video.alt}
        className="porque-video"
      >
        <Video parado={reduzirMovimento} />
      </motion.div>

      <motion.p
        {...animar}
        variants={entrada.bloco}
        custom={ORDEM.legenda}
        className="w-full text-legenda text-grafite-400 md:max-w-legenda-porque md:self-start"
      >
        <span className="font-semibold text-grafite-900">{porque.legenda.destaque}</span> {porque.legenda.texto}
      </motion.p>

      <motion.ul
        {...animar}
        role="list"
        variants={entrada.bloco}
        custom={ORDEM.numeros}
        onViewportEnter={() => setContar(true)}
        className="flex w-full flex-col gap-40 border-t border-grafite-200 pt-56 text-center md:flex-row md:items-start md:gap-0"
      >
        {porque.numeros.map((item) => (
          <motion.li
            key={item.rotulo}
            whileHover={zoom}
            transition={MOLA_COLUNA}
            className="flex flex-1 flex-col items-center gap-4"
          >
            <span className="text-rotulo-numero text-grafite-500">{item.rotulo}</span>
            <span className="font-display text-numero tracking-numero text-grafite-900">
              {item.contar === undefined ? item.valor : <Contagem valor={item.contar} sufixo={item.sufixo} ativa={contar} />}
            </span>
            <span className="max-w-frase-numero text-frase-numero text-grafite-500">{item.frase}</span>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}

/**
 * Vídeo decorativo, sem controles: pausa fora da tela e retoma quando volta. Com movimento
 * reduzido o vídeo nem é carregado; fica só a imagem parada.
 */
function Video({ parado }: { parado: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        // Garante o autoplay em navegadores que só respeitam `muted` via propriedade.
        video.muted = true
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    })
    observador.observe(video)
    return () => observador.disconnect()
  }, [parado])

  if (parado) {
    return <img src={porque.video.poster} alt="" loading="lazy" decoding="async" />
  }

  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      poster={porque.video.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
    >
      <source src={porque.video.webm} type="video/webm" />
      <source src={porque.video.mp4} type="video/mp4" />
    </video>
  )
}

/** Número que corre de 0 até o valor, uma vez, depois que a linha começa a aparecer. */
function Contagem({ valor: alvo, sufixo, ativa }: { valor: number; sufixo: string; ativa: boolean }) {
  const [iniciou, setIniciou] = useState(false)
  const valor = Math.round(useCountUp(iniciou ? alvo : 0, 800))

  useEffect(() => {
    if (!ativa) return
    const espera = window.setTimeout(() => setIniciou(true), ORDEM.numeros * PASSO * 1000)
    return () => window.clearTimeout(espera)
  }, [ativa])

  return (
    <>
      <span aria-hidden="true">
        {valor}
        {sufixo}
      </span>
      <span className="sr-only">
        {alvo}
        {sufixo}
      </span>
    </>
  )
}

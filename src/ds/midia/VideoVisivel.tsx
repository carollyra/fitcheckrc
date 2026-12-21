import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'

export type VideoVisivelProps = {
  /** Fontes do vídeo, na ordem de preferência. */
  sources: { src: string; type: string }[]
  /** Imagem mostrada antes de o vídeo carregar e no lugar dele com movimento reduzido. */
  poster: string
  /** Descrição do que o vídeo mostra, para leitores de tela. */
  alt: string
  /** Medidas do vídeo em px: reservam o espaço antes de ele carregar. */
  width?: number
  height?: number
  /** Trava externa: com `false` o vídeo fica pausado mesmo estando na tela (coberto ou transparente, por exemplo). */
  active?: boolean
  className?: string
}

/**
 * Vídeo de ambiente: mudo, em laço e sem controles, que só toca enquanto está à vista.
 * Com movimento reduzido vira a imagem do poster.
 */
export function VideoVisivel({ sources, poster, alt, width = 1280, height = 720, active = true, className }: VideoVisivelProps) {
  const reduzir = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const aVista = useInView(video, { amount: 0.25 })
  const tocar = aVista && active

  useEffect(() => {
    const no = video.current
    if (!no) return
    if (tocar) {
      // Alguns navegadores só liberam o autoplay com `muted` definido pela propriedade.
      no.muted = true
      no.play().catch(() => {})
    } else {
      no.pause()
    }
  }, [tocar])

  const forma = cn('block size-full object-cover', className)

  if (reduzir) return <img src={poster} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={forma} />

  return (
    <video
      ref={video}
      aria-label={alt}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      data-tocando={tocar || undefined}
      className={forma}
    >
      {sources.map((fonte) => (
        <source key={fonte.src} src={fonte.src} type={fonte.type} />
      ))}
    </video>
  )
}

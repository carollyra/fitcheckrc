import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { ModalLimite } from '../components/ModalLimite'
import { PromptBox } from '../components/PromptBox'
import { resultadoAnalise } from '../data/analise'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useAuth } from '../state/useAuth'
import { useLimite } from '../state/useLimite'
import { useVaga } from '../state/useVaga'

export function Hero() {
  const navigate = useNavigate()
  const { vaga, setVaga, cargo, empresa } = useVaga()
  const { usuario, atualizar } = useAuth()
  const { registrarAnalise } = useLimite()
  const [limiteAberto, setLimiteAberto] = useState(false)

  return (
    <section aria-labelledby="hero-title" className="relative isolate px-20 pt-160 pb-140 md:pt-hero-offset">
      <HeroBackground />

      <div className="mx-auto flex max-w-prompt flex-col items-center gap-80">
        <div className="flex max-w-title flex-col items-center gap-12 text-center">
          <h1 id="hero-title" className="font-display text-h2 font-medium text-neutral-900">
            Veja como seu currículo se sai nessa vaga
          </h1>
          <p className="text-body-md text-neutral-500">
            Cole a vaga, anexe seu currículo e receba uma análise com nota, lacunas e sugestões
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-16">
          <PromptBox
            placeholder="Cole aqui a descrição da vaga"
            label="Descrição da vaga"
            defaultValue={vaga}
            emptyError="Cole a descrição da vaga para continuar."
            onSubmit={({ text }) => {
              setVaga(text)
              if (!registrarAnalise()) {
                setLimiteAberto(true)
                return
              }
              // Logado, a análise fica salva no histórico da conta.
              if (usuario) {
                const nova = { id: `analise-${Date.now()}`, cargo, empresa, nota: resultadoAnalise.nota, criadaEm: new Date().toISOString() }
                atualizar({ analises: [nova, ...usuario.analises] })
              }
              navigate('/analisando')
            }}
          />
          <p className="text-center text-body-sm text-neutral-700">
            Dados pessoais removidos antes do envio · Sem cadastro · 3 análises grátis por dia
          </p>
        </div>
      </div>

      <ModalLimite aberto={limiteAberto} onFechar={() => setLimiteAberto(false)} />
    </section>
  )
}

/**
 * Vídeo de fundo dissolvendo no branco da página sem linha de corte. Com movimento reduzido,
 * ou se o vídeo não carregar, entra a imagem fixa.
 */
function HeroBackground() {
  const reduzirMovimento = usePrefersReducedMotion()
  const [falhou, setFalhou] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const usarVideo = !reduzirMovimento && !falhou

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    // Garante o autoplay em navegadores que só respeitam `muted` via propriedade.
    video.muted = true
    video.play().catch(() => {})
  }, [usarVideo])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-hero overflow-hidden">
      {usarVideo ? (
        <video
          ref={videoRef}
          className="size-full object-cover"
          src="/fitcheck_hero.mp4"
          poster="/fitcheck_hero_poster.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setFalhou(true)}
        />
      ) : (
        <img src="/fundo-hero.webp" alt="" decoding="async" className="size-full object-cover" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-hero-fade bg-linear-to-b from-neutral-0/0 to-neutral-0" />
    </div>
  )
}

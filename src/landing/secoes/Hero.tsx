import { useNavigate } from 'react-router'
import { Button } from '../../ds/components/Button'
import { HeroVideo } from '../../ds/patterns/HeroVideo'
import { ROTA_ANALISE } from '../rotas'

const fontes = [
  { src: '/hero-video.webm', type: 'video/webm' },
  { src: '/hero-video.mp4', type: 'video/mp4' },
]

export function Hero() {
  const navigate = useNavigate()

  return (
    <HeroVideo
      id="inicio"
      titleId="hero-titulo"
      sources={fontes}
      poster="/hero-video-poster.webp"
      title={
        <>
          Seu currículo,
          <br />
          na medida da vaga.
        </>
      }
      description="Cole a vaga, envie seu currículo e veja o que pesa na triagem. Depois ajuste conversando, sem inventar nada."
      action={
        <Button variant="light" size="lg" onClick={() => navigate(ROTA_ANALISE)}>
          Analisar meu currículo grátis
        </Button>
      }
      caption="“Recebemos seu currículo e gostaríamos de conversar.”"
    />
  )
}

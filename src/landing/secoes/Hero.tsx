import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ModalLimite } from '../../components/ModalLimite'
import { resultadoAnalise } from '../../data/analise'
import { porque } from '../../data/porque'
import { CampoAnalise } from '../../ds/components/CampoAnalise'
import { FundoAura } from '../../ds/fundos/FundoAura'
import { FundoGrade } from '../../ds/fundos/FundoGrade'
import { VideoVisivel } from '../../ds/midia/VideoVisivel'
import { AberturaNuvem } from '../../ds/patterns/AberturaNuvem'
import { molaSuave } from '../../ds/tokens/motion'
import { LIMITE_DIARIO } from '../../state/limite-context'
import { useAuth } from '../../state/useAuth'
import { useLimite } from '../../state/useLimite'
import { useVaga } from '../../state/useVaga'
import { ID_CAMPO_VAGA } from '../foco'

const video = porque.entrevista.video
const FONTES = [
  { src: video.webm, type: 'video/webm' },
  { src: video.mp4, type: 'video/mp4' },
]

/** Espaço reservado no topo do palco para a barra de navegação, que fica por cima dele. */
const ALTURA_DA_NAVEGACAO = 72

export function Hero() {
  const reduzir = useReducedMotion()
  const navigate = useNavigate()
  const { vaga, setVaga, cargo, empresa } = useVaga()
  const { usuario, atualizar } = useAuth()
  const { registrarAnalise } = useLimite()
  const [limiteAberto, setLimiteAberto] = useState(false)

  // Título, subtítulo e campo entram em sequência; com movimento reduzido já nascem no lugar.
  const entrada = (ordem: number) =>
    reduzir
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { ...molaSuave, delay: 0.05 + ordem * 0.09 },
        }

  const analisar = (texto: string) => {
    setVaga(texto)
    if (!registrarAnalise()) {
      setLimiteAberto(true)
      return
    }
    // Logado, a análise fica salva no histórico da conta.
    if (usuario) {
      const nova = {
        id: `analise-${Date.now()}`,
        cargo,
        empresa,
        nota: resultadoAnalise.nota,
        criadaEm: new Date().toISOString(),
      }
      atualizar({ analises: [nova, ...usuario.analises] })
    }
    navigate('/analisando')
  }

  return (
    // A navegação ocupa 64px no fluxo: o hero sobe por baixo dela, para o palco preso ter a altura inteira da janela.
    <section id="inicio" aria-labelledby="hero-titulo" className="-mt-64">
      <AberturaNuvem
        offsetTop={ALTURA_DA_NAVEGACAO}
        caption="Da vaga à entrevista."
        background={
          <>
            <FundoGrade fade="radial" />
            <FundoAura intensity="sutil" position="top" fade="bottom" />
          </>
        }
        media={(ativa) => (
          <VideoVisivel
            sources={FONTES}
            poster={video.poster}
            active={ativa}
            alt="Pessoa candidata conversando com quem recruta, numa entrevista de emprego."
          />
        )}
      >
        {/* A folga lateral no desktop abre espaço para o título em display, mais largo que o campo. */}
        <div className="xl:px-40">
          <div className="flex w-screen max-w-ds-prosa flex-col items-center gap-28 px-20 text-center md:gap-36 md:px-0">
            <div className="flex flex-col items-center gap-16 md:gap-20">
              <motion.p {...entrada(0)} className="ds-rotulo">
                Análise de currículo × vaga
              </motion.p>
              <motion.h1
                {...entrada(1)}
                id="hero-titulo"
                className="text-ds-h4 text-ds-fg sm:text-ds-h3 md:text-ds-h1 md:whitespace-nowrap xl:-mx-40 xl:text-ds-display"
              >
                Seu currículo, <br />
                <span className="ds-destaque">na medida da vaga.</span>
              </motion.h1>
              <motion.p {...entrada(2)} className="max-w-full text-ds-callout text-ds-fg-muted md:text-ds-body">
                Cole a vaga, anexe seu currículo e receba uma análise com nota, lacunas e sugestões.
              </motion.p>
            </div>

            <motion.div {...entrada(3)} className="flex w-full flex-col items-center gap-14">
              <CampoAnalise
                id={ID_CAMPO_VAGA}
                label="Link ou descrição da vaga"
                placeholder="Cole o link ou o texto da vaga"
                submitLabel="Analisar"
                defaultValue={vaga}
                emptyError="Cole a descrição da vaga para continuar."
                attach
                onSubmit={({ text }) => analisar(text)}
              />
              <p className="font-ds-mono text-ds-caption1 text-ds-fg-muted">
                {LIMITE_DIARIO} análises grátis por dia · Sem cadastro · Dados pessoais removidos antes do envio
              </p>
            </motion.div>
          </div>
        </div>
      </AberturaNuvem>

      <ModalLimite aberto={limiteAberto} onFechar={() => setLimiteAberto(false)} />
    </section>
  )
}

import { AnimatePresence, LayoutGroup, motion, useInView, type Transition, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { sugestoes, type IdMudanca, type IdSugestao, type StatusSugestao } from '../../data/curriculo'
import { porque } from '../../data/porque'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { tomDaNota } from '../../lib/nota'
import { focarCampoDaVaga } from '../../lib/prompt'
import { ChipAderencia } from '../ChipAderencia'
import { ListaSugestoes } from '../chat/ListaSugestoes'
import { MensagemAssistente } from '../chat/Mensagens'
import { FolhaCurriculo } from '../curriculo/FolhaCurriculo'
import { EtapaAnalise, type StatusEtapa } from '../EtapaAnalise'
import { PastaAnalise } from '../historico/PastaAnalise'
import { Button } from '../ui/Button'
import { Pill } from '../ui/Pill'

/** Tempo de cada etapa no avanço automático. */
const INTERVALO_MS = 4000
const TOTAL = porque.etapas.length
const ease = 'easeOut' as const

const semMudancas: ReadonlySet<IdMudanca> = new Set()
const comFigma: ReadonlySet<IdMudanca> = new Set(['figma'])

/**
 * "Por que o Fitcheck": as etapas avançam sozinhas a cada 4 s (ou pelo clique) e o
 * painel, a nota do chip e as pastas mostram o que acontece em cada uma.
 */
export function BlocoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  const blocoRef = useRef<HTMLElement>(null)
  const emVista = useInView(blocoRef, { amount: 0.4 })
  const [atual, setAtual] = useState(0)
  const [mouseEmCima, setMouseEmCima] = useState(false)
  const [focoPeloTeclado, setFocoPeloTeclado] = useState(false)
  const etapa = porque.etapas[atual].id
  // Com movimento reduzido não há avanço automático: só o clique troca a etapa.
  const pausado = reduzirMovimento || mouseEmCima || focoPeloTeclado || !emVista

  useEffect(() => {
    if (pausado) return
    const timer = window.setTimeout(() => setAtual((indice) => (indice + 1) % TOTAL), INTERVALO_MS)
    return () => window.clearTimeout(timer)
  }, [atual, pausado])

  const ajustada = etapa !== 'analisa'
  const nota = ajustada ? porque.nota.ajustada : porque.nota.inicial
  const statusSugestoes: Record<IdSugestao, StatusSugestao> = {
    figma: ajustada ? 'aplicado' : 'padrao',
    resumo: 'padrao',
    experiencia: 'padrao',
  }

  const t = (transicao: Transition): Transition => (reduzirMovimento ? { duration: 0 } : transicao)
  const entrada = {
    esquerda: {
      oculto: { opacity: 0, y: 24 },
      visivel: { opacity: 1, y: 0, transition: t({ duration: 0.6, ease }) },
    },
    painel: {
      oculto: { opacity: 0, x: 48 },
      visivel: { opacity: 1, x: 0, transition: t({ duration: 0.7, delay: 0.15, ease }) },
    },
    foto: {
      oculto: { opacity: 0, y: 24 },
      visivel: { opacity: 1, y: 0, transition: t({ duration: 0.6, delay: 0.4, ease }) },
    },
    chip: {
      oculto: { opacity: 0, y: 8 },
      visivel: { opacity: 1, y: 0, transition: t({ duration: 0.5, delay: 0.65, ease }) },
    },
  } satisfies Record<string, Variants>
  const troca = t({ duration: 0.25, ease })

  const statusDa = (indice: number): StatusEtapa =>
    indice < atual ? 'concluida' : indice === atual ? 'ativa' : 'pendente'

  const aoFocar = (event: FocusEvent<HTMLElement>) => {
    if (event.target.matches(':focus-visible')) setFocoPeloTeclado(true)
  }
  const aoSairDoFoco = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setFocoPeloTeclado(false)
  }

  const [linha1, linha2] = porque.titulo

  return (
    <motion.section
      ref={blocoRef}
      aria-labelledby="porque-titulo"
      initial={reduzirMovimento ? false : 'oculto'}
      whileInView="visivel"
      viewport={{ once: true, amount: 0.3 }}
      onMouseEnter={() => setMouseEmCima(true)}
      onMouseLeave={() => setMouseEmCima(false)}
      onFocus={aoFocar}
      onBlur={aoSairDoFoco}
      className="porque-bloco mx-auto w-full max-w-porque"
    >
      <div aria-hidden="true" className="porque-halftone pointer-events-none absolute inset-0 -z-10" />

      <motion.div variants={entrada.esquerda} className="porque-esquerda flex flex-col gap-32">
        <div className="flex flex-col items-start gap-16">
          <Pill variant="vidro">{porque.rotulo}</Pill>
          <h2 id="porque-titulo" className="font-display text-h2 text-neutral-0">
            {linha1} <br className="max-md:hidden" />
            {linha2}
          </h2>
        </div>

        <div className="w-full max-w-etapas rounded-xl border border-neutral-0/35 bg-neutral-0/16 p-8 backdrop-blur-etapas">
          <LayoutGroup id="porque-etapas">
            <ol aria-label="Como o Fitcheck funciona" className="flex flex-col gap-4">
              {porque.etapas.map((item, indice) => (
                <EtapaAnalise
                  key={item.id}
                  variante="vidro"
                  titulo={item.titulo}
                  detalhe={item.detalhe}
                  status={statusDa(indice)}
                  onClick={() => setAtual(indice)}
                  fundo={
                    indice === atual && (
                      <motion.span
                        layoutId="porque-etapa-ativa"
                        transition={t({ type: 'spring', bounce: 0.15, duration: 0.5 })}
                        className="absolute inset-0 rounded-lg border border-primary-500 bg-neutral-0 shadow-etapa"
                      />
                    )
                  }
                />
              ))}
            </ol>
          </LayoutGroup>
        </div>

        <Button variant="branco" className="self-start" onClick={() => focarCampoDaVaga(reduzirMovimento)}>
          {porque.cta}
        </Button>
      </motion.div>

      {/* Ilustração do produto: o texto das etapas já descreve o que ela mostra. */}
      <motion.div variants={entrada.painel} aria-hidden="true" inert className="porque-painel">
        <div className="porque-coluna-chat">
          <AnimatePresence mode="wait" initial={false}>
            {etapa === 'organiza' ? (
              <motion.div
                key="pastas"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={troca}
                className="flex flex-col gap-16"
              >
                <MensagemAssistente>{porque.mensagens.pastas}</MensagemAssistente>
                <ul className="grid grid-cols-3 gap-8">
                  {porque.pastas.map((pasta, indice) => (
                    <li
                      key={pasta.cargo}
                      className={cn(
                        'flex min-w-0 flex-col gap-8 rounded-lg p-6',
                        indice === 0 && 'animate-pop-in bg-primary-50 ring-1 ring-primary-500/30',
                      )}
                    >
                      <PastaAnalise nota={pasta.nota} tom={tomDaNota(pasta.nota)} />
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate text-caption font-medium text-neutral-900">{pasta.cargo}</span>
                        <span className="truncate text-caption text-neutral-500">{pasta.empresa}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : (
              <motion.div
                key="sugestoes"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={troca}
                className="flex flex-col gap-12"
              >
                <MensagemAssistente>{porque.mensagens.analise}</MensagemAssistente>
                <ListaSugestoes compacta sugestoes={sugestoes} status={statusSugestoes} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="porque-coluna-curriculo bg-linear-125 from-primary-100 from-4% to-mint-200 to-96%">
          <FolhaCurriculo aplicadas={ajustada ? comFigma : semMudancas} destacar />
        </div>
      </motion.div>

      <motion.div variants={entrada.foto} className="porque-foto">
        <img
          src={porque.foto.src}
          width={porque.foto.largura}
          height={porque.foto.altura}
          alt={porque.foto.alt}
          loading="lazy"
          decoding="async"
          className="size-full rounded-2xl border-6 border-neutral-0 object-cover shadow-lg"
        />
        <motion.div variants={entrada.chip} className="porque-chip">
          <ChipAderencia valor={nota} apoio={ajustada ? `era ${porque.nota.inicial}` : 'média'} />
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

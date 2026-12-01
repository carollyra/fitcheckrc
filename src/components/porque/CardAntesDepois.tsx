import { Refresh, TickCircle } from 'iconsax-react'
import { motion, type Transition, type Variants } from 'framer-motion'
import { Fragment, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { porque } from '../../data/porque'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

/** Status da sugestão, compartilhado com o chip de nota do card da foto. */
export type StatusSugestao = 'inicial' | 'aplicado' | 'descartado'

/**
 * `inicio`: só o texto antigo. `sequencia`: risco, divisor, texto novo e botões, em ordem.
 * `aplicado` e `descartado`: a escolha feita depois da sequência.
 */
type Fase = 'inicio' | 'sequencia' | Exclude<StatusSugestao, 'inicial'>

/** Momento (em segundos) em que cada passo da sequência começa. */
const TEMPO = {
  risco: 0.6,
  divisor: 1.4,
  depois: 1.9,
  palavras: 2.15,
  /** Intervalo entre uma palavra e a próxima do texto novo. */
  passo: 0.045,
  botoes: 3.1,
}

const ease = 'easeOut' as const

type CardAntesDepoisProps = {
  status: StatusSugestao
  onStatusChange: (status: StatusSugestao) => void
  reduzirMovimento: boolean
}

export function CardAntesDepois({ status, onStatusChange, reduzirMovimento }: CardAntesDepoisProps) {
  const { antes, depois, titulo, texto } = porque.antesDepois
  const { nota } = porque
  const tituloId = useId()
  const cardRef = useRef<HTMLElement>(null)
  const aplicarRef = useRef<HTMLButtonElement>(null)
  const descartarRef = useRef<HTMLButtonElement>(null)
  // A sequência roda quando o card entra na tela; com movimento reduzido, já começa no estado final.
  const [tocando, setTocando] = useState(reduzirMovimento)
  const fase: Fase = status === 'inicial' ? (tocando ? 'sequencia' : 'inicio') : status
  const [rodada, setRodada] = useState(0)
  const [pronto, setPronto] = useState(false)
  const [aviso, setAviso] = useState('')
  const palavras = depois.split(' ')

  /** Sem movimento, cada passo vai direto para o estado final. */
  const t = (transicao: Transition): Transition => (reduzirMovimento ? { duration: 0 } : transicao)
  const recolher = { height: 0, opacity: 0, transition: t({ duration: 0.45, ease }) }
  const aberto = { height: 'auto', opacity: 1, transition: t({ duration: 0.45, ease }) }

  const v = {
    risco: {
      inicio: { backgroundSize: '0% 1px' },
      sequencia: { backgroundSize: '100% 1px', transition: t({ delay: TEMPO.risco, duration: 0.8, ease }) },
      aplicado: { backgroundSize: '100% 1px', transition: t({ duration: 0.4, ease }) },
      descartado: { backgroundSize: '0% 1px', transition: t({ duration: 0.4, ease }) },
    },
    textoAntes: {
      inicio: { color: 'var(--color-neutral-700)' },
      sequencia: { color: 'var(--color-neutral-400)', transition: t({ delay: TEMPO.risco, duration: 0.8, ease }) },
      aplicado: { color: 'var(--color-neutral-400)', transition: t({ duration: 0.4, ease }) },
      descartado: { color: 'var(--color-neutral-700)', transition: t({ duration: 0.4, ease }) },
    },
    blocoAntes: { inicio: aberto, sequencia: aberto, aplicado: recolher, descartado: aberto },
    blocoSugestao: { inicio: aberto, sequencia: aberto, aplicado: aberto, descartado: recolher },
    linha: {
      inicio: { scaleX: 0 },
      sequencia: { scaleX: 1, transition: t({ delay: TEMPO.divisor, duration: 0.5, ease }) },
      aplicado: { scaleX: 1 },
      descartado: { scaleX: 1 },
    },
    rotuloDivisor: {
      inicio: { opacity: 0 },
      sequencia: { opacity: 1, transition: t({ delay: TEMPO.divisor + 0.1, duration: 0.3, ease }) },
      aplicado: { opacity: 1 },
      descartado: { opacity: 1 },
    },
    brilho: {
      inicio: { scale: 0.6, filter: 'drop-shadow(0 0 0px currentColor)' },
      sequencia: {
        scale: [0.6, 1.25, 1],
        filter: ['drop-shadow(0 0 0px currentColor)', 'drop-shadow(0 0 6px currentColor)', 'drop-shadow(0 0 0px currentColor)'],
        transition: t({ delay: TEMPO.divisor + 0.1, duration: 0.7, ease }),
      },
      aplicado: { scale: 1, filter: 'drop-shadow(0 0 0px currentColor)' },
      descartado: { scale: 1, filter: 'drop-shadow(0 0 0px currentColor)' },
    },
    depois: {
      inicio: { opacity: 0, y: 8 },
      sequencia: { opacity: 1, y: 0, transition: t({ delay: TEMPO.depois, duration: 0.4, ease }) },
      aplicado: { opacity: 1, y: 0 },
      descartado: { opacity: 1, y: 0 },
    },
    palavra: {
      inicio: { opacity: 0 },
      sequencia: (indice: number) => ({
        opacity: 1,
        transition: t({ delay: TEMPO.palavras + indice * TEMPO.passo, duration: 0.25, ease }),
      }),
      aplicado: { opacity: 1 },
      descartado: { opacity: 1 },
    },
    confirmado: {
      inicio: { opacity: 0, scale: 0.6 },
      sequencia: { opacity: 0, scale: 0.6 },
      aplicado: { opacity: 1, scale: 1, transition: t({ delay: 0.2, duration: 0.35, ease }) },
      descartado: { opacity: 0, scale: 0.6 },
    },
    escolha: {
      inicio: { opacity: 0 },
      sequencia: { opacity: 1, transition: t({ delay: TEMPO.botoes, duration: 0.4, ease }) },
      aplicado: { opacity: 1 },
      descartado: { opacity: 1 },
    },
    // Depois de escolher, some só o botão da escolha feita: dá para mudar de ideia.
    aplicar: {
      inicio: { opacity: 1 },
      sequencia: { opacity: 1 },
      aplicado: { opacity: 0, transition: t({ duration: 0.25, ease }) },
      descartado: { opacity: 1, transition: t({ duration: 0.25, ease }) },
    },
    descartar: {
      inicio: { opacity: 1 },
      sequencia: { opacity: 1 },
      aplicado: { opacity: 1, transition: t({ duration: 0.25, ease }) },
      descartado: { opacity: 0, transition: t({ duration: 0.25, ease }) },
    },
    verDeNovo: {
      inicio: { opacity: 0 },
      sequencia: { opacity: 1, transition: t({ delay: TEMPO.botoes, duration: 0.4, ease }) },
      aplicado: { opacity: 1 },
      descartado: { opacity: 1 },
    },
  } satisfies Record<string, Variants>

  const decidir = (escolha: 'aplicado' | 'descartado') => {
    const estavaAplicada = status === 'aplicado'
    // Renderiza a escolha antes de mover o foco: o botão que recebe o foco deixa de estar inerte.
    flushSync(() => onStatusChange(escolha))
    if (escolha === 'aplicado') {
      setAviso(`Sugestão aplicada. A aderência subiu de ${nota.inicial.valor} para ${nota.aplicada.valor}.`)
      descartarRef.current?.focus()
    } else {
      setAviso(
        estavaAplicada
          ? `Sugestão descartada. O resumo voltou ao texto original e a aderência, para ${nota.inicial.valor}.`
          : 'Sugestão descartada. O resumo voltou ao texto original.',
      )
      aplicarRef.current?.focus()
    }
  }

  const verDeNovo = () => {
    setRodada((n) => n + 1)
    setPronto(false)
    setAviso('')
    setTocando(true)
    onStatusChange('inicial')
    cardRef.current?.focus()
  }

  return (
    <motion.article
      ref={cardRef}
      tabIndex={-1}
      aria-labelledby={tituloId}
      onViewportEnter={() => setTocando(true)}
      viewport={{ once: true, amount: 0.5 }}
      className="flex flex-col justify-between gap-32 rounded-2xl border border-neutral-100 bg-neutral-0 p-24 outline-none md:p-32"
    >
      <motion.div key={rodada} initial="inicio" animate={fase} className="flex flex-col">
        <motion.div variants={v.blocoAntes} className="overflow-hidden">
          <p className="text-caption tracking-eyebrow text-neutral-400">RESUMO · ANTES</p>
          <motion.p variants={v.textoAntes} className="mt-12 text-body-sm">
            <motion.span variants={v.risco} className="risco">
              {antes}
            </motion.span>
          </motion.p>
        </motion.div>

        <motion.div variants={v.blocoSugestao} className="overflow-hidden">
          <div className="flex items-center gap-8 pt-12">
            <motion.span variants={v.linha} aria-hidden="true" className="h-px flex-1 origin-right bg-neutral-100" />
            <motion.span variants={v.rotuloDivisor} className="text-caption text-primary-500">
              <motion.span variants={v.brilho} aria-hidden="true" className="inline-block">
                ✦
              </motion.span>{' '}
              sugestão do Fitcheck
            </motion.span>
            <motion.span variants={v.linha} aria-hidden="true" className="h-px flex-1 origin-left bg-neutral-100" />
          </div>

          <motion.div variants={v.depois} className="flex flex-col gap-12 pt-12">
            <p className="text-caption text-neutral-400">DEPOIS</p>
            <div className="relative rounded-lg bg-green-100 p-12 pr-40">
              <p className="text-body-sm text-neutral-900">
                <span className="sr-only">{depois}</span>
                <span aria-hidden="true">
                  {palavras.map((palavra, indice) => (
                    <Fragment key={indice}>
                      {indice > 0 && ' '}
                      <motion.span variants={v.palavra} custom={indice}>
                        {palavra}
                      </motion.span>
                    </Fragment>
                  ))}
                </span>
              </p>
              <motion.span
                variants={v.confirmado}
                aria-hidden="true"
                className="absolute top-12 right-12 flex text-green-700"
              >
                <Icon icon={TickCircle} />
              </motion.span>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex items-center gap-8 pt-20">
          <motion.div
            variants={v.escolha}
            onAnimationComplete={(definicao) => {
              if (definicao === 'sequencia') setPronto(true)
            }}
            inert={!pronto}
            className="flex items-center gap-8"
          >
            <motion.div variants={v.aplicar} inert={status === 'aplicado'}>
              <Button ref={aplicarRef} onClick={() => decidir('aplicado')}>
                Aplicar
              </Button>
            </motion.div>
            <motion.div variants={v.descartar} inert={status === 'descartado'}>
              <Button ref={descartarRef} variant="muted" onClick={() => decidir('descartado')}>
                Descartar
              </Button>
            </motion.div>
          </motion.div>
          <motion.div variants={v.verDeNovo} inert={!pronto} className="ml-auto">
            <Button variant="ghost" size="sm" onClick={verDeNovo}>
              <Icon icon={Refresh} />
              Ver de novo
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4 text-neutral-900">
        <h3 id={tituloId} className="font-display text-title">
          {titulo}
        </h3>
        <p className="text-body-sm">{texto}</p>
      </div>

      <p aria-live="polite" className="sr-only">
        {aviso}
      </p>
    </motion.article>
  )
}

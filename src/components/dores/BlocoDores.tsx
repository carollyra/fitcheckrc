import { motion, type Transition, type Variants } from 'framer-motion'
import { MagicStar } from 'iconsax-react'
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { dores, linhasDores, type Dor } from '../../data/dores'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { focarCampoDaVaga } from '../../lib/prompt'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Pill } from '../ui/Pill'

const ease = 'easeOut' as const
const viewport = { once: true, amount: 0.3 }
const PASSO = 0.08
/** As linhas começam quando a última bolha termina de entrar; a bolha central, depois das linhas. */
const INICIO_LINHAS = dores.itens.length * PASSO + 0.3
const INICIO_RESPOSTA = INICIO_LINHAS + linhasDores.length * PASSO + 0.45
const FLUTUACAO = [0, -4, 0, 4, 0]
const MOLA_HOVER: Transition = { type: 'spring', stiffness: 300, damping: 22 }
const MOLA_RESPOSTA: Transition = { type: 'spring', stiffness: 260, damping: 24 }
/** Na saída do hover, a bolha de comentário e a do Fitcheck voltam juntas, com a mesma mola. */
const MOLA_VOLTA = MOLA_RESPOSTA
/** Janela, em ms, em que entrar em outra bolha retoma a resposta do Fitcheck sem esperar os pontos. */
const JANELA_RETOMADA = 400
const TRACEJADO = [1.96, 5.86]
const PERIODO_TRACEJADO = TRACEJADO[0] + TRACEJADO[1]
/** Tempo que os pontos levam para acender da bolha até o centro, e para apagar de volta. */
const ACENDIMENTO = 0.8
const APAGAMENTO = 0.4
/** Faixa de brilho que corre pelos pontos acesos: cobre 2 pontos a cada 6 e avança um ciclo por vez. */
const CICLO_FLUXO = PERIODO_TRACEJADO * 6
const FAIXA_FLUXO = `${PERIODO_TRACEJADO * 2} ${PERIODO_TRACEJADO * 4}`

type Entrada = Record<'cabecalho' | 'bolha' | 'linha' | 'resposta', Variants>

/**
 * Entrada (uma vez, quando a seção aparece): bolhas em sequência, linhas se desenhando até o
 * centro e, por último, a bolha do Fitcheck. Com movimento reduzido, só um fade.
 */
function criarEntrada(reduzir: boolean): Entrada {
  const fade: Variants = { oculto: { opacity: 0 }, visivel: { opacity: 1, transition: { duration: 0.4, ease } } }
  if (reduzir) return { cabecalho: fade, bolha: fade, linha: fade, resposta: fade }

  return {
    cabecalho: {
      oculto: { opacity: 0, y: 12 },
      visivel: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
    },
    bolha: {
      oculto: { opacity: 0, y: 12 },
      visivel: (indice: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.45, delay: indice * PASSO, ease },
      }),
    },
    linha: {
      oculto: { pathLength: 0, opacity: 0 },
      visivel: (indice: number) => ({
        pathLength: 1,
        opacity: 1,
        transition: { duration: 0.6, delay: INICIO_LINHAS + indice * PASSO, ease: 'easeInOut' },
      }),
    },
    resposta: {
      oculto: { opacity: 0, y: 12, scale: 0.96 },
      visivel: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 220, damping: 20, delay: INICIO_RESPOSTA },
      },
    },
  }
}

export function BlocoDores() {
  const reduzirMovimento = usePrefersReducedMotion()
  const entrada = useMemo(() => criarEntrada(reduzirMovimento), [reduzirMovimento])
  // As bolhas só começam a flutuar depois que a entrada termina.
  const [assentou, setAssentou] = useState(false)
  const flutuar = assentou && !reduzirMovimento
  // Bolha sob o mouse (só com mouse: no toque não há hover).
  const [ativa, setAtiva] = useState<number | null>(null)
  // A bolha do Fitcheck fica ampliada e acesa enquanto houver uma bolha conectada.
  const [respondendo, setRespondendo] = useState(false)
  const [linha1, linha2] = dores.titulo

  const espera = useRef(0)
  const soltouEm = useRef(-Infinity)
  useEffect(() => () => window.clearTimeout(espera.current), [])

  // Na entrada, o Fitcheck só responde quando os pontos chegam ao centro. Vindo direto de
  // outra bolha, ele retoma na hora, sem esperar os pontos de novo.
  const entrar = (indice: number, tipo: string) => {
    if (tipo !== 'mouse') return
    window.clearTimeout(espera.current)
    setAtiva(indice)
    if (reduzirMovimento || performance.now() - soltouEm.current < JANELA_RETOMADA) {
      setRespondendo(true)
    } else {
      espera.current = window.setTimeout(() => setRespondendo(true), ACENDIMENTO * 1000)
    }
  }

  // Na saída, a bolha de comentário e a do Fitcheck começam a voltar no mesmo instante.
  const sair = () => {
    window.clearTimeout(espera.current)
    soltouEm.current = respondendo ? performance.now() : -Infinity
    setAtiva(null)
    setRespondendo(false)
  }

  return (
    <motion.section
      aria-labelledby="dores-titulo"
      initial="oculto"
      whileInView="visivel"
      viewport={viewport}
      className="dores"
    >
      <Mancha respirar={!reduzirMovimento} />
      <Linhas entrada={entrada} ativa={ativa} reduzir={reduzirMovimento} />

      <motion.div variants={entrada.cabecalho} className="dores-cabecalho flex flex-col items-center gap-16 text-center">
        <Pill variant="branca">
          <span aria-hidden="true" className="text-primary-600">
            ✦
          </span>
          &nbsp;{dores.rotulo}
        </Pill>
        <h2 id="dores-titulo" className="font-display text-h1-sm tracking-titulo md:text-h1">
          <span className="block text-neutral-900">{linha1}</span>
          <span className="block text-neutral-400">{linha2}</span>
        </h2>
      </motion.div>

      <ul role="list" className="dores-bolhas">
        {dores.itens.map((dor, indice) => (
          <li key={dor.id} className={cn('dores-bolha', `dores-bolha-${dor.id}`)}>
            <motion.div variants={entrada.bolha} custom={indice}>
              <motion.div
                initial={false}
                animate={ativa === indice && !reduzirMovimento ? { scale: 1.04, y: -2 } : { scale: 1, y: 0 }}
                transition={ativa === indice ? MOLA_HOVER : MOLA_VOLTA}
                onPointerEnter={(evento) => entrar(indice, evento.pointerType)}
                onPointerLeave={sair}
                className="cursor-default"
              >
                <Bolha
                  quem={dor.quem}
                  fala={dor.fala}
                  ciclo={dor.ciclo}
                  fase={dor.fase}
                  flutuar={flutuar}
                  emHover={ativa === indice}
                  esmaecida={ativa !== null && ativa !== indice}
                >
                  <Avatar id={dor.id} />
                </Bolha>
              </motion.div>
            </motion.div>
          </li>
        ))}
        <li className="dores-bolha dores-bolha-fitcheck">
          <motion.div
            variants={entrada.resposta}
            onAnimationComplete={(definicao) => definicao === 'visivel' && setAssentou(true)}
          >
            <motion.div
              initial={false}
              animate={{ scale: respondendo && !reduzirMovimento ? 1.04 : 1 }}
              transition={respondendo ? MOLA_RESPOSTA : MOLA_VOLTA}
            >
              <Bolha
                {...dores.resposta}
                flutuar={flutuar}
                destaque
                anel={
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{ opacity: respondendo ? 1 : 0 }}
                    transition={reduzirMovimento ? { duration: 0.2, ease } : respondendo ? MOLA_RESPOSTA : MOLA_VOLTA}
                    className="pointer-events-none absolute inset-0 rounded-3xl shadow-brilho-fitcheck xl:rounded-full"
                  />
                }
              >
                <span className="flex size-32 shrink-0 items-center justify-center rounded-full bg-primary-500 text-neutral-0">
                  <Icon icon={MagicStar} />
                </span>
              </Bolha>
            </motion.div>
          </motion.div>
        </li>
      </ul>

      <div className="dores-botao">
        <Button size="largo" onClick={() => focarCampoDaVaga(reduzirMovimento)}>
          {dores.botao}
        </Button>
      </div>
    </motion.section>
  )
}

function Avatar({ id }: { id: Dor['id'] }) {
  return (
    <img
      src={`/avatares/${id}.webp`}
      width={32}
      height={32}
      alt=""
      loading="lazy"
      decoding="async"
      className="size-32 shrink-0 rounded-full object-cover"
    />
  )
}

/** Bolha de comentário: avatar, quem fala e a frase. `destaque` é a bolha central do Fitcheck. */
function Bolha({
  quem,
  fala,
  ciclo,
  fase,
  flutuar,
  destaque = false,
  emHover = false,
  esmaecida = false,
  anel,
  children,
}: {
  quem: string
  fala: string
  ciclo: number
  fase: number
  flutuar: boolean
  destaque?: boolean
  emHover?: boolean
  esmaecida?: boolean
  anel?: ReactNode
  children: ReactNode
}) {
  const transicao: Transition = {
    y: flutuar ? { duration: ciclo, delay: fase, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3, ease },
    opacity: { duration: 0.2, ease },
  }

  return (
    <motion.div
      initial={false}
      animate={{ y: flutuar ? FLUTUACAO : 0, opacity: esmaecida ? 0.7 : 1 }}
      transition={transicao}
      className={cn(
        'relative flex items-center gap-10 rounded-3xl border bg-neutral-0/90 px-14 py-10 backdrop-blur-bolha transition-shadow duration-300 xl:rounded-full',
        destaque ? 'border-primary-500/25 shadow-bolha-fitcheck' : 'border-black/5',
        !destaque && (emHover ? 'shadow-bolha-hover' : 'shadow-sm'),
      )}
    >
      {anel}
      {children}
      <p className="flex flex-col gap-2 text-left">
        <span className={cn('text-caption', destaque ? 'text-primary-500' : 'text-neutral-500')}>{quem}</span>
        <span className="text-fala text-neutral-900 xl:whitespace-nowrap">{fala}</span>
      </p>
    </motion.div>
  )
}

/** Mancha colorida atrás das bolhas: elipses desfocadas com ruído sutil por cima. */
function Mancha({ respirar }: { respirar: boolean }) {
  return (
    <div aria-hidden="true" className="dores-mancha">
      <motion.div
        initial={false}
        animate={respirar ? { scale: [1, 1.04, 1] } : { scale: 1 }}
        transition={respirar ? { duration: 12, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }}
        className="absolute inset-0 will-change-transform"
      >
        <span className="dores-nuvem dores-nuvem-lilas" />
        <span className="dores-nuvem dores-nuvem-pessego" />
        <span className="dores-nuvem dores-nuvem-azul" />
        <span className="dores-nuvem dores-nuvem-amarela" />
        <span className="dores-nuvem dores-nuvem-nucleo" />
        <span className="dores-ruido" />
      </motion.div>
    </div>
  )
}

/**
 * Linhas tracejadas entre as bolhas e o centro (só no palco de desktop). O tracejado fica fixo
 * e uma máscara com a mesma linha, contínua, é que se desenha. Por cima, a conexão da bolha
 * sob o mouse: os próprios pontos do tracejado acendem em sequência até o centro.
 */
function Linhas({ entrada, ativa, reduzir }: { entrada: Entrada; ativa: number | null; reduzir: boolean }) {
  const id = useId()

  return (
    <svg aria-hidden="true" viewBox="0 0 1208 800" fill="none" className="dores-linhas">
      {linhasDores.map(([x1, y1, x2, y2], indice) => (
        <g key={indice}>
          <mask id={`${id}-${indice}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1208" height="800">
            <motion.line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              variants={entrada.linha}
              custom={indice}
              strokeWidth="6"
              strokeLinecap="round"
              className="stroke-neutral-0"
            />
          </mask>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            mask={`url(#${id}-${indice})`}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={TRACEJADO.join(' ')}
            className="stroke-primary-500/35"
          />
          <Conexao id={`${id}-${indice}`} pontos={[x1, y1, x2, y2]} acesa={ativa === indice} reduzir={reduzir} />
        </g>
      ))}
    </svg>
  )
}

/**
 * Pontos acesos entre uma bolha e o centro: uma cópia do tracejado, no mesmo lugar, revelada
 * por uma máscara que avança da bolha para o centro. Enquanto fica acesa, uma faixa de brilho
 * corre pelos pontos, que não saem do lugar. Com movimento reduzido, só aparece e some.
 */
function Conexao({
  id,
  pontos,
  acesa,
  reduzir,
}: {
  id: string
  pontos: readonly number[]
  acesa: boolean
  reduzir: boolean
}) {
  const [x1, y1, x2, y2] = pontos
  // A máscara passa 1px de cada ponta para cobrir as pontas arredondadas do primeiro e do último ponto.
  const comprimento = Math.hypot(x2 - x1, y2 - y1)
  const [dx, dy] = [(x2 - x1) / comprimento, (y2 - y1) / comprimento]
  const reta = { x1: x1 - dx, y1: y1 - dy, x2: x2 + dx, y2: y2 + dy }
  const tracejado = {
    x1,
    y1,
    x2,
    y2,
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeDasharray: TRACEJADO.join(' '),
  }
  const area = { maskUnits: 'userSpaceOnUse' as const, x: 0, y: 0, width: 1208, height: 800 }

  return (
    <>
      <mask id={`${id}-revelar`} {...area}>
        <motion.line
          {...reta}
          strokeWidth="10"
          initial={false}
          animate={{ pathLength: reduzir || acesa ? 1 : 0 }}
          transition={reduzir ? { duration: 0 } : { duration: acesa ? ACENDIMENTO : APAGAMENTO, ease }}
          className="stroke-neutral-0"
        />
      </mask>
      {!reduzir && (
        <mask id={`${id}-fluxo`} {...area}>
          <motion.line
            {...reta}
            strokeWidth="10"
            strokeDasharray={FAIXA_FLUXO}
            initial={false}
            animate={{ strokeDashoffset: acesa ? [0, -CICLO_FLUXO] : 0 }}
            transition={acesa ? { duration: 1.2, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
            className="stroke-neutral-0"
          />
        </mask>
      )}
      {/* O brilho fica fora das máscaras, para contornar só os pontos revelados sem ser recortado. */}
      <motion.g
        initial={false}
        animate={{ opacity: reduzir && !acesa ? 0 : 1 }}
        transition={{ duration: 0.2, ease }}
        className="stroke-primary-500"
      >
        <g className="dores-pontos-acesos">
          <line {...tracejado} mask={`url(#${id}-revelar)`} />
        </g>
        {!reduzir && (
          <g className="dores-pontos-fluxo">
            <g mask={`url(#${id}-revelar)`}>
              <line {...tracejado} mask={`url(#${id}-fluxo)`} />
            </g>
          </g>
        )}
      </motion.g>
    </>
  )
}

import { motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '../../lib/cn'
import { limitar, passagem, usePresenca, useProgressoRolagem } from './rolagem'

export type EtapaPalco = {
  id: string
  /** Título curto da etapa, mostrado na coluna de títulos. */
  title: string
  /** Chamada da legenda, embaixo do card. */
  heading?: ReactNode
  /** Texto da legenda. */
  description?: ReactNode
}

export type ContextoEtapaPalco = {
  /** Quanto da própria etapa já foi rolado, de 0 a 1. Tudo o que se move no card deriva daqui. */
  progress: MotionValue<number>
  /** A etapa está à vista no card (inclui a passagem de entrada e de saída). */
  active: boolean
  /** Versão empilhada, sem rolagem guiada (movimento reduzido): `progress` fica parado em 1. */
  static: boolean
  /** Rola até um ponto da própria etapa, de 0 a 1. Sem efeito na versão empilhada. */
  goTo: (local: number) => void
}

export type PalcoRolagemProps = {
  steps: EtapaPalco[]
  /** Conteúdo do card em cada etapa. Recebe o progresso local da etapa como MotionValue. */
  renderCard: (step: EtapaPalco, index: number, context: ContextoEtapaPalco) => ReactNode
  /** Quanto de rolagem cada etapa ocupa, em % da altura da janela. */
  stepLength?: number
  /** Altura do card: px ou qualquer medida de CSS. */
  cardHeight?: number | string
  /** Contorno do card: hairline ou o espectro, para quando o card mostra o Fitcheck agindo. */
  border?: 'hairline' | 'espectro'
  /** Fundo do palco: grade técnica esmaecida ou nada. */
  backdrop?: 'grade' | 'nenhum'
  /** Contêiner com rolagem própria. Sem ele, vale a rolagem da janela. */
  scrollContainer?: RefObject<HTMLElement | null>
  /** Espaço reservado no topo do palco preso, em px, para uma barra de navegação fixa. */
  offsetTop?: number
  /** Nome da lista de etapas para leitores de tela. */
  label?: string
  className?: string
}

/** Altura de cada título na coluna, em px. A lista anda exatamente uma linha por etapa. */
const LINHA = 56
/** Faixas em que a lista de títulos some aos poucos, em cima e embaixo, em px. */
const SOME_EM_CIMA = 72
const SOME_EMBAIXO = 24
const ALTURA_PADRAO = 'clamp(380px, calc(100svh - 300px), 440px)'

const doisDigitos = (numero: number) => String(numero).padStart(2, '0')

/**
 * Palco de rolagem: um trilho alto com o palco preso na tela. À esquerda os títulos das etapas
 * deslizam; à direita um card fixo troca de conteúdo. Nada anda por tempo: tudo deriva da rolagem.
 * Com movimento reduzido, as etapas aparecem empilhadas e já no estado final.
 */
export function PalcoRolagem(props: PalcoRolagemProps) {
  const reduzir = useReducedMotion()
  return reduzir ? <Empilhado {...props} /> : <Rolagem {...props} />
}

function Rolagem({
  steps,
  renderCard,
  stepLength = 125,
  cardHeight = ALTURA_PADRAO,
  border = 'hairline',
  backdrop = 'grade',
  scrollContainer,
  offsetTop = 0,
  label = 'Etapas',
  className,
}: PalcoRolagemProps) {
  const n = steps.length
  const trilho = useRef<HTMLDivElement>(null)
  const conteudo = useRef<HTMLDivElement>(null)
  const p = useProgressoRolagem({ target: trilho, container: scrollContainer, steps: n })
  /** Etapa em foco nos títulos e nos pontos: troca em volta da divisa entre duas etapas. */
  const foco = useTransform(p, (v) => limitar(v - 0.5, 0, n - 1))
  const lista = useTransform(foco, (v) => -v * LINHA)
  const progresso = useTransform(p, (v) => v / n)

  const [etapa, setEtapa] = useState(0)
  /** A etapa seguinte já começou a aparecer por baixo da atual. */
  const [chegando, setChegando] = useState(false)
  const aVista = useInView(trilho)

  useMotionValueEvent(p, 'change', (v) => {
    const atual = Math.min(n - 1, Math.floor(v))
    setEtapa(atual)
    setChegando(v - atual > 0.9)
  })

  // Altura do conteúdo do palco e, com rolagem própria, a do contêiner: servem para tirar a sobra
  // de cima e de baixo do palco preso, que tem a altura da janela e centraliza o conteúdo.
  const [altura, setAltura] = useState(0)
  const [janela, setJanela] = useState<number | null>(null)
  useLayoutEffect(() => {
    const medir = () => {
      setAltura(conteudo.current?.offsetHeight ?? 0)
      setJanela(scrollContainer?.current ? scrollContainer.current.clientHeight : null)
    }
    medir()
    const observador = new ResizeObserver(medir)
    if (conteudo.current) observador.observe(conteudo.current)
    if (scrollContainer?.current) observador.observe(scrollContainer.current)
    return () => observador.disconnect()
  }, [scrollContainer])

  const rolarAte = (posicao: number) => {
    const el = trilho.current
    if (!el) return
    const rolavel = scrollContainer?.current
    const caixa = el.getBoundingClientRect()
    const destino = (percurso: number, topo: number) => topo + (percurso * limitar(posicao, 0, n)) / n
    if (rolavel) {
      const topo = caixa.top - rolavel.getBoundingClientRect().top + rolavel.scrollTop
      rolavel.scrollTo({ top: destino(el.offsetHeight - rolavel.clientHeight, topo), behavior: 'smooth' })
    } else {
      window.scrollTo({ top: destino(el.offsetHeight - window.innerHeight, caixa.top + window.scrollY), behavior: 'smooth' })
    }
  }

  const alturaJanela = janela === null ? '100svh' : `${janela}px`
  const sobra = (sinal: 1 | -1) => (altura ? `min(0px, calc((${altura + sinal * offsetTop}px - ${alturaJanela}) / 2))` : undefined)

  return (
    <div className={cn('@container w-full', className)}>
      <div
        ref={trilho}
        className="relative"
        style={{
          height: janela === null ? `${n * stepLength}vh` : (janela * n * stepLength) / 100,
          marginTop: sobra(-1),
          marginBottom: sobra(1),
        }}
      >
        {/* O palco não segura cliques: nas sobras ele fica por cima do que vem antes e depois. */}
        <div className="pointer-events-none sticky top-0 flex items-center" style={{ height: alturaJanela, paddingTop: offsetTop }}>
          <div
            ref={conteudo}
            className="pointer-events-auto relative mx-auto flex w-full max-w-ds-conteudo items-start gap-48 px-20 md:px-32 @min-[1200px]:gap-64"
          >
            {backdrop === 'grade' && <Grade />}

            <div className="relative hidden w-1/3 shrink-0 flex-col gap-32 @min-[800px]:flex">
              <div
                className="overflow-hidden"
                style={{
                  height: LINHA * n + SOME_EM_CIMA + SOME_EMBAIXO,
                  marginTop: -SOME_EM_CIMA,
                  marginBottom: -SOME_EMBAIXO,
                  paddingTop: SOME_EM_CIMA,
                  maskImage: `linear-gradient(to bottom, transparent, black ${SOME_EM_CIMA}px, black calc(100% - ${SOME_EMBAIXO}px), transparent)`,
                }}
              >
                <motion.ol role="list" aria-label={label} style={{ y: lista }}>
                  {steps.map((item, indice) => (
                    <li key={item.id} style={{ height: LINHA }}>
                      <BotaoEtapa foco={foco} indice={indice} texto={item.title} atual={indice === etapa} onClick={() => rolarAte(indice + 0.55)} />
                    </li>
                  ))}
                </motion.ol>
              </div>
              <div className="flex items-center gap-12">
                <div className="h-2 w-full max-w-200 min-w-0 overflow-hidden rounded-ds-full bg-ds-border">
                  <motion.span style={{ scaleX: progresso }} className="block h-full origin-left bg-ds-fg" />
                </div>
                <span aria-hidden="true" className="ds-rotulo shrink-0 whitespace-nowrap tabular-nums">
                  {doisDigitos(etapa + 1)} / {doisDigitos(n)}
                </span>
              </div>
            </div>

            <div className="relative flex min-w-0 flex-1 flex-col gap-20 @min-[800px]:gap-24">
              <div aria-hidden="true" className="flex flex-col gap-10 @min-[800px]:hidden">
                <div className="flex items-center gap-12">
                  <div className="flex gap-6">
                    {steps.map((item, indice) => (
                      <Ponto key={item.id} foco={foco} indice={indice} />
                    ))}
                  </div>
                  <span className="ds-rotulo tabular-nums">
                    {doisDigitos(etapa + 1)} / {doisDigitos(n)}
                  </span>
                </div>
                <div className="grid text-ds-title2 text-ds-fg">
                  {steps.map((item, indice) => (
                    <Passagem key={item.id} p={p} indice={indice} total={n} margem={0.04} className="col-start-1 row-start-1">
                      {item.title}
                    </Passagem>
                  ))}
                </div>
              </div>

              <Moldura border={border} height={cardHeight}>
                {steps.map((item, indice) => (
                  <Cena key={item.id} p={p} indice={indice} total={n}>
                    {(t) =>
                      renderCard(item, indice, {
                        progress: t,
                        active: aVista && (indice === etapa || (chegando && indice === etapa + 1)),
                        static: false,
                        goTo: (local) => rolarAte(indice + limitar(local)),
                      })
                    }
                  </Cena>
                ))}
              </Moldura>

              <div className="grid">
                {steps.map((item, indice) => (
                  <Passagem key={item.id} p={p} indice={indice} total={n} margem={0.04} sobe={8} className="col-start-1 row-start-1">
                    <Legenda etapa={item} indice={indice} total={n} />
                  </Passagem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Grade técnica atrás do palco, esmaecida nas bordas para não virar um fundo. */
function Grade() {
  return (
    <span
      aria-hidden="true"
      className="ds-grade pointer-events-none absolute -inset-x-20 -inset-y-64 -z-10 opacity-70"
      style={{ maskImage: 'radial-gradient(ellipse 62% 58% at 62% 46%, black 20%, transparent 100%)' }}
    />
  )
}

function Moldura({ border, height, children }: { border: PalcoRolagemProps['border']; height: number | string; children: ReactNode }) {
  return (
    <div
      className={cn('relative rounded-ds-xl shadow-ds-2', border === 'espectro' ? 'ds-espectro-borda' : 'border border-ds-border bg-ds-surface')}
      style={{ height }}
    >
      {/* O raio de dentro desconta a borda, para o conteúdo acompanhar o contorno. */}
      <div className="@container relative isolate size-full overflow-hidden" style={{ borderRadius: 'calc(var(--radius-ds-xl) - 1px)' }}>
        {children}
      </div>
    </div>
  )
}

function Legenda({ etapa, indice, total }: { etapa: EtapaPalco; indice: number; total: number }) {
  return (
    <div className="flex max-w-ds-prosa flex-col gap-6">
      {/* Fora do desktop o título visível é decorativo; aqui ele chega aos leitores de tela. */}
      <p className="sr-only">
        Etapa {indice + 1} de {total}: {etapa.title}
      </p>
      {etapa.heading && <h3 className="text-ds-headline text-ds-fg @min-[800px]:text-ds-title3">{etapa.heading}</h3>}
      {etapa.description && <p className="text-ds-subheadline text-ds-fg-muted @min-[800px]:text-ds-callout">{etapa.description}</p>}
    </div>
  )
}

function Passagem({
  p,
  indice,
  total,
  margem,
  sobe = 0,
  className,
  children,
}: {
  p: MotionValue<number>
  indice: number
  total: number
  margem: number
  sobe?: number
  className?: string
  children: ReactNode
}) {
  const opacity = useTransform(p, (v) => passagem(v, indice, total, margem))
  const y = useTransform(opacity, (o) => (1 - o) * sobe)
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  )
}

/** Conteúdo de uma etapa dentro do card: a que sai some subindo 10px enquanto a nova entra por baixo. */
function Cena({ p, indice, total, children }: { p: MotionValue<number>; indice: number; total: number; children: (t: MotionValue<number>) => ReactNode }) {
  const opacity = useTransform(p, (v) => passagem(v, indice, total, 0.07))
  const y = useTransform(p, (v) => (1 - passagem(v, indice, total, 0.07)) * (v - indice < 0.5 ? 10 : -10))
  // Fora de cena, o conteúdo sai também do teclado e dos leitores de tela.
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'))
  const t = useTransform(p, (v) => limitar(v - indice))
  return (
    <motion.div style={{ opacity, y, visibility }} className="absolute inset-0">
      {children(t)}
    </motion.div>
  )
}

function BotaoEtapa({
  foco,
  indice,
  texto,
  atual,
  onClick,
}: {
  foco: MotionValue<number>
  indice: number
  texto: string
  atual: boolean
  onClick: () => void
}) {
  const opacity = usePresenca(foco, indice)
  return (
    <button
      type="button"
      aria-current={atual ? 'step' : undefined}
      onClick={onClick}
      className="ds-foco group/etapa relative flex h-44 cursor-pointer items-baseline gap-12 rounded-ds-sm text-left text-ds-title3 whitespace-nowrap text-ds-fg-disabled @min-[960px]:text-ds-title2 @min-[1200px]:text-ds-title1"
    >
      <span className="ds-rotulo w-20 shrink-0 tabular-nums">{doisDigitos(indice + 1)}</span>
      <span className="relative">
        <span className="transition-colors duration-200 ease-ds group-hover/etapa:text-ds-fg-subtle">{texto}</span>
        {/* A cor cheia fica por cima, com a opacidade vinda da distância até a etapa em foco. */}
        <motion.span aria-hidden="true" style={{ opacity }} className="absolute inset-0 text-ds-fg">
          {texto}
        </motion.span>
      </span>
    </button>
  )
}

function Ponto({ foco, indice }: { foco: MotionValue<number>; indice: number }) {
  const opacity = usePresenca(foco, indice)
  return (
    <span className="relative size-6 rounded-ds-full bg-ds-border-strong">
      <motion.span style={{ opacity }} className="absolute inset-0 rounded-ds-full bg-ds-fg" />
    </span>
  )
}

/** Com movimento reduzido: sem palco preso, as etapas empilhadas e já no estado final. */
function Empilhado({ steps, renderCard, cardHeight = ALTURA_PADRAO, border = 'hairline', label = 'Etapas', className }: PalcoRolagemProps) {
  const fim = useMotionValue(1)
  const n = steps.length
  return (
    <div className={cn('@container w-full', className)}>
      <ol role="list" aria-label={label} className="mx-auto flex w-full max-w-ds-prosa flex-col gap-64 px-20 md:px-32">
        {steps.map((item, indice) => (
          <li key={item.id} className="flex flex-col gap-20">
            <div className="flex items-baseline gap-12">
              <span aria-hidden="true" className="ds-rotulo tabular-nums">
                {doisDigitos(indice + 1)} / {doisDigitos(n)}
              </span>
              <h3 className="text-ds-title2 text-ds-fg md:text-ds-title1">{item.title}</h3>
            </div>
            <Moldura border={border} height={cardHeight}>
              <div className="absolute inset-0">{renderCard(item, indice, { progress: fim, active: false, static: true, goTo: () => {} })}</div>
            </Moldura>
            <div className="flex max-w-ds-prosa flex-col gap-6">
              {item.heading && <p className="text-ds-headline text-ds-fg">{item.heading}</p>}
              {item.description && <p className="text-ds-subheadline text-ds-fg-muted">{item.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

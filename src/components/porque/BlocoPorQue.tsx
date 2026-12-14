import {
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useRef, useState, type ReactNode } from 'react'
import { porque } from '../../data/porque'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { CenaEntrevista, CenaTriagem, CenaValoriza, CenaVersoes } from './cenas'
import { limitar, trecho, usePresenca, vaiEVolta } from './rolagem'

const ETAPAS = porque.etapas
const N = ETAPAS.length
/** Amortece a rolagem: mesmo com a roda do mouse andando em degraus, nada pula. */
const MOLA = { stiffness: 80, damping: 26, mass: 0.6 }
/** Cores dos dois brilhos de fundo, uma por etapa. */
const BRILHOS = [
  ['porque-brilho-lilas', 'porque-brilho-pessego'],
  ['porque-brilho-indigo', 'porque-brilho-azul'],
  ['porque-brilho-azul', 'porque-brilho-verde'],
  ['porque-brilho-verde', 'porque-brilho-azul'],
]

export function BlocoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  return reduzirMovimento ? <Empilhada /> : <Rolagem />
}

function Titulo() {
  const [linha1, linha2] = porque.titulo
  return (
    <h2 id="porque-titulo" className="porque-titulo font-display text-h1-sm md:text-titulo-rolagem">
      <span className="block text-neutral-900">{linha1}</span>
      <span className="block text-neutral-400">{linha2}</span>
    </h2>
  )
}

function Legenda({ chamada, texto }: { chamada: string; texto: string }) {
  return (
    <>
      <h3 className="text-legenda-titulo-sm tracking-titulo md:text-legenda-titulo text-grafite-900">{chamada}</h3>
      <p className="text-legenda-texto tracking-titulo text-grafite-500">{texto}</p>
    </>
  )
}

/**
 * Palco preso na tela enquanto o trilho (bem mais alto) passa por trás: `p` vai de 0 a 4 com a
 * rolagem e cada etapa ocupa uma unidade. Tudo o que se move deriva de `p`, então anda, volta e
 * para junto com a rolagem. Só o vídeo e o giro da borda do card correm por conta própria.
 */
function Rolagem() {
  const trilho = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: trilho, offset: ['start start', 'end end'] })
  const amortecido = useSpring(scrollYProgress, MOLA)
  const p = useTransform(amortecido, (v) => limitar(v) * N)
  /** Etapa em foco na lista de títulos e nos brilhos: troca em volta da divisa entre duas etapas. */
  const foco = useTransform(p, (v) => limitar(v - 0.5, 0, N - 1))
  const [etapa, setEtapa] = useState(0)
  const [noVideo, setNoVideo] = useState(false)
  const aVista = useInView(trilho)

  useMotionValueEvent(p, 'change', (v) => {
    setEtapa(Math.min(N - 1, Math.floor(v)))
    setNoVideo(v > N - 1.1)
  })

  const lista = useTransform(foco, (v) => `${(-v / N) * 100}%`)
  const progresso = useTransform(p, (v) => v / N)
  const borda = useTransform(p, (v) => 1 - trecho(v, N - 1.06, N - 0.94))

  const irPara = (indice: number) => {
    const el = trilho.current
    if (!el) return
    const percurso = el.offsetHeight - window.innerHeight
    const topo = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: topo + (percurso * (indice + 0.55)) / N, behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="porque-titulo" className="porque">
      <Titulo />
      <div ref={trilho} className="porque-trilho">
        <div className="porque-palco">
          <div className="porque-grade">
            <div aria-hidden="true" className="porque-brilhos">
              {[0, 1].map((qual) => (
                <div key={qual} className={qual === 0 ? 'porque-brilho-direita' : 'porque-brilho-esquerda'}>
                  {BRILHOS.map((cores, indice) => (
                    <Brilho key={indice} foco={foco} indice={indice} className={cores[qual]} />
                  ))}
                </div>
              ))}
            </div>

            <div className="porque-coluna">
              <div className="porque-janela">
                <motion.ol role="list" style={{ y: lista }} className="porque-lista">
                  {ETAPAS.map((item, indice) => (
                    <li key={item.id}>
                      <BotaoEtapa
                        foco={foco}
                        indice={indice}
                        texto={item.titulo}
                        atual={indice === etapa}
                        onClick={() => irPara(indice)}
                      />
                    </li>
                  ))}
                </motion.ol>
              </div>
              <div className="porque-progresso">
                <motion.span style={{ scaleX: progresso }} />
              </div>
            </div>

            <div className="porque-lado">
              <div aria-hidden="true" className="porque-topo-compacto">
                <div className="flex gap-6">
                  {ETAPAS.map((item, indice) => (
                    <Ponto key={item.id} foco={foco} indice={indice} />
                  ))}
                </div>
                <div className="grid font-display text-title tracking-titulo text-grafite-900">
                  {ETAPAS.map((item, indice) => (
                    <Passagem key={item.id} p={p} indice={indice} margem={0.04} className="col-start-1 row-start-1">
                      {item.titulo}
                    </Passagem>
                  ))}
                </div>
              </div>

              <div aria-hidden="true" className="porque-moldura">
                <motion.span style={{ opacity: borda }} className="porque-borda" />
                <div className="porque-card">
                  <Cena p={p} indice={0}>
                    {(t) => <CenaTriagem t={t} />}
                  </Cena>
                  <Cena p={p} indice={1}>
                    {(t) => <CenaValoriza t={t} />}
                  </Cena>
                  <Cena p={p} indice={2}>
                    {(t) => <CenaVersoes t={t} />}
                  </Cena>
                  <Cena p={p} indice={3}>
                    {(t) => <CenaEntrevista t={t} tocando={noVideo && aVista} />}
                  </Cena>
                </div>
              </div>

              <div className="porque-legendas">
                {ETAPAS.map((item, indice) => (
                  <Passagem key={item.id} p={p} indice={indice} margem={0.04} sobe={8} className="porque-legenda">
                    <Legenda chamada={item.chamada} texto={item.texto} />
                  </Passagem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Presença de uma etapa ao longo de `p`: entra um pouco antes de a etapa começar e sai um pouco
 * depois de ela acabar, para a troca entre duas etapas ser sempre uma passagem sobreposta.
 */
function usePassagem(p: MotionValue<number>, indice: number, margem: number) {
  return useTransform(p, (v) => {
    const d = v - indice
    let presenca = 1
    if (indice > 0) presenca = Math.min(presenca, trecho(d, -margem, margem * 2))
    if (indice < N - 1) presenca = Math.min(presenca, 1 - trecho(d, 1 - margem * 2, 1 + margem))
    return presenca
  })
}

function Passagem({
  p,
  indice,
  margem,
  sobe = 0,
  className,
  children,
}: {
  p: MotionValue<number>
  indice: number
  margem: number
  sobe?: number
  className?: string
  children: ReactNode
}) {
  const opacity = usePassagem(p, indice, margem)
  const y = useTransform(opacity, (o) => (1 - o) * sobe)
  return (
    <motion.div style={{ opacity, y }} className={className}>
      {children}
    </motion.div>
  )
}

/** Conteúdo de uma etapa dentro do card: a que sai some subindo 10px enquanto a nova entra por baixo. */
function Cena({ p, indice, children }: { p: MotionValue<number>; indice: number; children: (t: MotionValue<number>) => ReactNode }) {
  const opacity = usePassagem(p, indice, 0.07)
  const y = useTransform(p, (v) => (1 - opacity.get()) * (v - indice < 0.5 ? 10 : -10))
  const visibility = useTransform(opacity, (o) => (o > 0 ? 'visible' : 'hidden'))
  const t = useTransform(p, (v) => limitar(v - indice))
  return (
    <motion.div style={{ opacity, y, visibility }} className="porque-cena">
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
    <button type="button" aria-current={atual ? 'step' : undefined} onClick={onClick} className="porque-etapa font-display text-etapa tracking-titulo">
      {texto}
      <motion.span aria-hidden="true" style={{ opacity }} className="porque-etapa-ativa">
        {texto}
      </motion.span>
    </button>
  )
}

function Ponto({ foco, indice }: { foco: MotionValue<number>; indice: number }) {
  const opacity = usePresenca(foco, indice)
  return (
    <span className="porque-ponto">
      <motion.span style={{ opacity }} />
    </span>
  )
}

/** Uma das cores de um brilho: as camadas se somam, então a passagem de uma cor para a outra é contínua. */
function Brilho({ foco, indice, className }: { foco: MotionValue<number>; indice: number; className: string }) {
  const opacity = useTransform(foco, (v) => {
    const base = Math.min(N - 2, Math.floor(v))
    const mistura = vaiEVolta(v - base)
    if (indice === base) return 1 - mistura
    if (indice === base + 1) return mistura
    return 0
  })
  return <motion.span style={{ opacity }} className={cn('porque-brilho', className)} />
}

/** Com movimento reduzido: sem palco preso, as quatro etapas empilhadas e já no estado final. */
function Empilhada() {
  const fim = useMotionValue(1)
  const cenas = [
    <CenaTriagem key="triagem" t={fim} />,
    <CenaValoriza key="valoriza" t={fim} />,
    <CenaVersoes key="versoes" t={fim} />,
    <CenaEntrevista key="entrevista" t={fim} parado />,
  ]

  return (
    <section aria-labelledby="porque-titulo" className="porque porque-empilhada">
      <Titulo />
      <ol role="list" className="porque-pilha">
        {ETAPAS.map((item, indice) => (
          <li key={item.id} className="porque-lado">
            <p className="font-display text-title tracking-titulo text-grafite-900 md:text-h2">{item.titulo}</p>
            <div aria-hidden="true" className="porque-moldura">
              {indice < N - 1 && <span className="porque-borda" />}
              <div className="porque-card">
                <div className="porque-cena">{cenas[indice]}</div>
              </div>
            </div>
            <div className="porque-legenda">
              <Legenda chamada={item.chamada} texto={item.texto} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useLarguraElemento } from '../../hooks/useLarguraElemento'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { TelaAnalise } from '../../screens/TelaAnalise'
import { TelaAnalisando } from '../../screens/TelaAnalisando'
import { TelaChat } from '../../screens/TelaChat'
import { TelaHistorico } from '../../screens/TelaHistorico'
import { Icon } from '../ui/Icon'
import { Pill } from '../ui/Pill'
import { SegmentedControl } from '../ui/SegmentedControl'
import { FundoPalco } from './FundoPalco'
import { TelaEmEscala } from './TelaEmEscala'

type IdSlide = 'analisando' | 'analise' | 'chat' | 'historico'

type Slide = {
  id: IdSlide
  rotulo: string
  frase: string
  /** `chave` muda sempre que o slide volta a ficar ativo (reinicia as animações). */
  tela: (ativo: boolean, chave: string) => ReactNode
}

const slides: Slide[] = [
  {
    id: 'analisando',
    rotulo: 'Analisando',
    frase: 'Cole a vaga e o currículo',
    tela: (ativo, chave) => <TelaAnalisando key={chave} ativo={ativo} className="h-full" />,
  },
  {
    id: 'analise',
    rotulo: 'Análise',
    frase: 'Veja sua nota e o que pesa nela',
    tela: (_ativo, chave) => <TelaAnalise key={chave} className="h-full" />,
  },
  {
    id: 'chat',
    rotulo: 'Chat',
    frase: 'Ajuste o currículo conversando',
    tela: () => <TelaChat className="h-full" />,
  },
  {
    id: 'historico',
    rotulo: 'Histórico',
    frase: 'Cada vaga na sua pasta',
    tela: () => <TelaHistorico className="h-full" />,
  },
]

/** Cores da pílula "Como funciona", combinando com o degradê de cada slide. */
const corPilula: Record<IdSlide, string> = {
  analisando: 'bg-primary-50 text-primary-600',
  analise: 'bg-green-100 text-green-700',
  chat: 'bg-ice-100 text-ice-700',
  historico: 'bg-yellow-100 text-yellow-800',
}

const TOTAL = slides.length
const opcoesRotulo = slides.map(({ id, rotulo }) => ({ value: id, label: rotulo }))
const idsRotulo = Object.fromEntries(
  slides.map(({ id }) => [id, { aba: `carrossel-aba-${id}`, painel: `carrossel-slide-${id}` }]),
) as Record<IdSlide, { aba: string; painel: string }>

/** Posição relativa ao slide atual, de -2 a 1 (o carrossel dá a volta). */
const posicao = (indice: number, atual: number) => ((indice - atual + TOTAL + 2) % TOTAL) - 2

const transicaoSlide = { duration: 0.6, ease: [0.32, 0.72, 0, 1] as const }
const transicaoFrase = { duration: 0.25 }
const semMovimento = { duration: 0 }

/** Tamanho dos slides vizinhos em relação ao principal. */
const ESCALA_VIZINHO = 0.8
/** Vão entre a moldura e o vizinho, onde ficam as setas (16 + 48 + 16). */
const VAO_VIZINHO = 80

export function CarrosselProduto() {
  const [atual, setAtual] = useState(0)
  const [anterior, setAnterior] = useState(0)
  const [emVista, setEmVista] = useState(false)
  const [ativacoes, setAtivacoes] = useState<number[]>(() => slides.map(() => 0))
  const telaLarga = useMediaQuery('(min-width: 768px)')
  const molduraRef = useRef<HTMLDivElement>(null)
  const larguraMoldura = useLarguraElemento(molduraRef)
  const reduzirMovimento = usePrefersReducedMotion()

  const irPara = (indice: number) => {
    const destino = (indice + TOTAL) % TOTAL
    if (destino === atual) return
    setAnterior(atual)
    setAtual(destino)
    setAtivacoes((lista) => lista.map((n, i) => (i === destino ? n + 1 : n)))
  }

  const aoEntrarNaTela = () => {
    setEmVista(true)
    setAtivacoes((lista) => lista.map((n, i) => (i === atual ? n + 1 : n)))
  }

  const aoTeclar = (event: KeyboardEvent<HTMLElement>) => {
    if (event.defaultPrevented) return
    const alvo = event.target as HTMLElement
    if (alvo.closest('input, textarea, select, [contenteditable="true"]')) return
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      irPara(atual + 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      irPara(atual - 1)
    }
  }

  return (
    <motion.section
      aria-roledescription="carousel"
      aria-labelledby="como-funciona-titulo"
      onKeyDown={aoTeclar}
      onViewportEnter={aoEntrarNaTela}
      onViewportLeave={() => setEmVista(false)}
      viewport={{ amount: 0.4 }}
      className={cn(
        'relative isolate mx-auto flex w-full max-w-palco flex-col items-center gap-24 overflow-hidden',
        'rounded-2xl py-48 md:gap-32 md:rounded-3xl',
      )}
    >
      <FundoPalco atual={slides[atual].id} anterior={slides[anterior].id} />

      <div className="flex flex-col items-center gap-12 px-24 text-center">
        <Pill variant="palco" className={corPilula[slides[atual].id]}>
          Como funciona
        </Pill>
        <h2 id="como-funciona-titulo" className="font-display text-h2 text-neutral-900">
          Do currículo à vaga, em poucos passos
        </h2>
        <p className="text-body-md text-neutral-700">
          Cole a vaga, anexe seu currículo e ajuste tudo até ele ficar pronto para enviar
        </p>
      </div>

      <div aria-live="polite" className="flex min-h-64 items-center px-24 text-center md:min-h-32">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={atual}
            initial={{ opacity: 0, y: reduzirMovimento ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduzirMovimento ? 0 : -6 }}
            transition={reduzirMovimento ? semMovimento : transicaoFrase}
            className="font-display text-title text-neutral-900"
          >
            {slides[atual].frase}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="flex w-full flex-col items-center gap-24 px-16 md:gap-32 md:px-0">
        <motion.div
          className="relative w-full"
          style={{ touchAction: 'pan-y' }}
          onPanEnd={(event, info) => {
            if ((event as PointerEvent).pointerType !== 'touch') return
            if (info.offset.x < -48) irPara(atual + 1)
            else if (info.offset.x > 48) irPara(atual - 1)
          }}
        >
          <div ref={molduraRef} aria-hidden="true" className="moldura-carrossel mx-auto aspect-app" />

          {slides.map((slide, indice) => {
            const pos = posicao(indice, atual)
            const ehAtual = pos === 0
            const vizinho = telaLarga && Math.abs(pos) === 1
            const visivel = ehAtual || vizinho
            // Centro do vizinho: meia moldura + vão das setas + meio vizinho (reduzido a 80%).
            const passo = telaLarga ? larguraMoldura * (0.5 + ESCALA_VIZINHO / 2) + VAO_VIZINHO : larguraMoldura + 16
            const deslocamento = pos === -2 ? 0 : pos * passo

            return (
              <motion.div
                key={slide.id}
                id={idsRotulo[slide.id].painel}
                role="tabpanel"
                aria-roledescription="slide"
                aria-labelledby={idsRotulo[slide.id].aba}
                aria-hidden={!ehAtual || undefined}
                initial={false}
                animate={{
                  x: deslocamento,
                  scale: ehAtual ? 1 : pos === -2 ? 0.7 : ESCALA_VIZINHO,
                  opacity: ehAtual ? 1 : vizinho ? 0.5 : 0,
                }}
                transition={reduzirMovimento ? semMovimento : transicaoSlide}
                className={cn(
                  'moldura-carrossel absolute top-0 left-1/2 -translate-x-1/2',
                  ehAtual ? 'z-20' : pos === -2 ? 'z-0' : 'z-10',
                  !visivel && 'pointer-events-none',
                )}
              >
                <div inert={!ehAtual}>
                  <TelaEmEscala>
                    {slide.tela(ehAtual && emVista, `${slide.id}-${ativacoes[indice]}`)}
                  </TelaEmEscala>
                </div>
                {vizinho && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={() => irPara(indice)}
                    className="absolute inset-0 cursor-pointer rounded-lg"
                  />
                )}
              </motion.div>
            )
          })}

          <div className="moldura-carrossel pointer-events-none absolute inset-y-0 left-1/2 z-30 -translate-x-1/2">
            <BotaoSeta direcao="anterior" onClick={() => irPara(atual - 1)} />
            <BotaoSeta direcao="proxima" onClick={() => irPara(atual + 1)} />
          </div>
        </motion.div>

        <SegmentedControl
          variante="translucido"
          semantica="tabs"
          label="Telas do produto"
          options={opcoesRotulo}
          value={slides[atual].id}
          onChange={(id) => irPara(slides.findIndex((s) => s.id === id))}
          ids={idsRotulo}
        />
      </div>
    </motion.section>
  )
}

function BotaoSeta({ direcao, onClick }: { direcao: 'anterior' | 'proxima'; onClick: () => void }) {
  const anterior = direcao === 'anterior'
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={anterior ? 'Tela anterior' : 'Próxima tela'}
      className={cn(
        'pointer-events-auto absolute top-1/2 flex size-48 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-neutral-0 text-neutral-900 shadow-md',
        'transition-shadow duration-200 ease-apple hover:shadow-lg',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
        // No celular ficam sobre a moldura; a partir do tablet, do lado de fora.
        anterior ? 'left-8 md:-left-64' : 'right-8 md:-right-64',
      )}
    >
      <Icon icon={anterior ? ArrowLeft2 : ArrowRight2} />
    </button>
  )
}

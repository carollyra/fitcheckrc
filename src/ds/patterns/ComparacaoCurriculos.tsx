import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { Progress } from '../components/Progress'
import { TagEtiqueta, type TagEtiquetaState } from '../components/TagEtiqueta'

export type ComparacaoCurriculosProps = {
  /** Palavras-chave da vaga, as mesmas nos dois lados. */
  keywords: string[]
  /** Quais delas o currículo genérico já traz. */
  genericMatches: string[]
  genericTitle?: string
  fitcheckTitle?: string
  genericDescription?: string
  fitcheckDescription?: string
  /** Metadado em mono acima de cada título, como o ID e a versão do arquivo. */
  genericMeta?: string
  fitcheckMeta?: string
  /** O feixe de leitura varre um painel e depois o outro quando a comparação entra na tela, uma única vez. */
  animated?: boolean
  className?: string
}

/** Tempo de leitura de cada palavra, em ms. */
const PASSO = 280
/** Pausa antes de a leitura começar, em ms. */
const ESPERA = 400

type Leitura = 'fila' | 'lendo' | 'pronta'

/**
 * O mesmo currículo, duas leituras: o genérico cobre poucas palavras da vaga e é barrado;
 * a versão ajustada cobre todas e passa.
 */
export function ComparacaoCurriculos({
  keywords,
  genericMatches,
  genericTitle = 'Currículo genérico',
  fitcheckTitle = 'Com o Fitcheck',
  genericDescription = 'O mesmo arquivo para todas as vagas.',
  fitcheckDescription = 'Uma versão ajustada para esta vaga.',
  genericMeta = 'Versão base',
  fitcheckMeta = 'Versão da vaga',
  animated = false,
  className,
}: ComparacaoCurriculosProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { once: true, amount: 0.4 })
  const animar = animated && !reduzir

  const total = keywords.length
  // A leitura percorre todas as palavras do lado genérico e depois todas as do ajustado.
  const fim = total * 2
  const [passo, setPasso] = useState(0)

  useEffect(() => {
    if (!animar || !naTela || passo >= fim) return
    const espera = window.setTimeout(() => setPasso((atual) => atual + 1), passo === 0 ? ESPERA : PASSO)
    return () => window.clearTimeout(espera)
  }, [animar, naTela, passo, fim])

  const atual = animar ? passo : fim
  const lidasNoGenerico = Math.min(atual, total)
  const lidasNoFitcheck = Math.max(0, atual - total)
  const achadasNoGenerico = keywords.slice(0, lidasNoGenerico).filter((palavra) => genericMatches.includes(palavra)).length

  const leituraDoGenerico: Leitura = lidasNoGenerico >= total ? 'pronta' : animar && naTela ? 'lendo' : 'fila'
  const leituraDoFitcheck: Leitura = lidasNoFitcheck >= total ? 'pronta' : lidasNoGenerico >= total ? 'lendo' : 'fila'

  return (
    <div ref={raiz} className={cn('@container w-full', className)}>
      <div className="flex flex-col gap-20 @min-[680px]:flex-row @min-[680px]:items-stretch @min-[680px]:gap-24">
        {/* Cada painel fica dentro de uma coluna sem preenchimento, para as duas dividirem a largura por igual. */}
        <div className="flex min-w-0 flex-1">
          <Card padding="lg" className="w-full">
            <Lado
              meta={genericMeta}
              titulo={genericTitle}
              descricao={genericDescription}
              palavras={keywords}
              estado={(palavra, indice) => (indice >= lidasNoGenerico ? 'apagada' : genericMatches.includes(palavra) ? 'acesa' : 'faltando')}
              encontradas={achadasNoGenerico}
              leitura={leituraDoGenerico}
              // O genérico só passa se já trouxer todas as palavras.
              aprovado={genericMatches.filter((palavra) => keywords.includes(palavra)).length >= total}
              duracao={(ESPERA + PASSO * (total - 1)) / 1000}
            />
          </Card>
        </div>

        {/* O divisor acompanha a disposição: deitado quando os painéis empilham, em pé quando ficam lado a lado. */}
        <div aria-hidden="true" className="ds-costura w-full @min-[680px]:hidden" />
        <div aria-hidden="true" className="ds-costura-vertical hidden @min-[680px]:block" />

        <div className="flex min-w-0 flex-1">
          <Card variant="destaque" padding="lg" className="w-full">
            <Lado
              meta={fitcheckMeta}
              titulo={fitcheckTitle}
              descricao={fitcheckDescription}
              palavras={keywords}
              estado={(_, indice) => (indice < lidasNoFitcheck ? 'acesa' : 'apagada')}
              encontradas={lidasNoFitcheck}
              leitura={leituraDoFitcheck}
              aprovado
              duracao={(PASSO * total) / 1000}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}

type LadoProps = {
  meta: string
  titulo: string
  descricao: string
  palavras: string[]
  estado: (palavra: string, indice: number) => TagEtiquetaState
  encontradas: number
  leitura: Leitura
  /** Resultado ao fim da leitura. */
  aprovado: boolean
  /** Tempo que o feixe leva para atravessar as palavras, em segundos. */
  duracao: number
}

function Lado({ meta, titulo, descricao, palavras, estado, encontradas, leitura, aprovado, duracao }: LadoProps) {
  const total = palavras.length
  const pronta = leitura === 'pronta'
  const veredito = pronta ? (aprovado ? 'Aprovado' : 'Barrado') : leitura === 'lendo' ? 'Lendo' : 'Na fila'

  return (
    <div className="flex h-full flex-col gap-20">
      <div className="flex flex-col gap-6">
        <p className="ds-rotulo">{meta}</p>
        <h3 className="text-ds-title3 text-ds-fg">{titulo}</h3>
        <p className="text-ds-subheadline text-ds-fg-muted">{descricao}</p>
      </div>

      <div className="flex flex-col gap-12">
        <p className="ds-rotulo">
          Palavras da vaga ·{' '}
          <span className="text-ds-fg">
            {encontradas}/{total}
          </span>
        </p>
        <div className="relative">
          <ul role="list" aria-label="Palavras-chave da vaga" className="flex flex-wrap gap-8">
            {palavras.map((palavra, indice) => (
              <li key={palavra} className="flex">
                <TagEtiqueta state={estado(palavra, indice)}>{palavra}</TagEtiqueta>
              </li>
            ))}
          </ul>
          <AnimatePresence>{leitura === 'lendo' && <Feixe duracao={duracao} />}</AnimatePresence>
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-16 pt-4">
        <Progress
          value={encontradas}
          max={total}
          size="sm"
          tone={!pronta ? 'neutral' : aprovado ? 'success' : 'danger'}
          aria-label={`Palavras-chave encontradas em ${titulo}`}
        />
        <div className="flex" aria-live="polite">
          <Badge variant={!pronta ? 'neutral' : aprovado ? 'success' : 'danger'} size="lg" dot className="font-ds-mono">
            {veredito} · {encontradas} de {total}
          </Badge>
        </div>
      </div>
    </div>
  )
}

/** Feixe de leitura: um fio em espectro que desce pelas palavras enquanto elas são lidas. */
function Feixe({ duracao }: { duracao: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-8 h-px bg-ds-espectro"
      initial={{ top: '0%', opacity: 0 }}
      animate={{ top: '100%', opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ top: { duration: duracao, ease: 'linear' }, opacity: { duration: 0.2 } }}
    >
      <span className="absolute inset-x-0 -top-2 h-4 bg-ds-espectro opacity-60 blur-ds-sm" />
    </motion.span>
  )
}

import { Add, ArrowRight, CloseCircle, MinusCirlce, TickCircle } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { Badge, type BadgeVariant } from '../components/Badge'
import { Button } from '../components/Button'
import type { Glifo } from '../components/Icon'
import { Meter } from '../components/Meter'
import { SkeletonLine } from '../components/SkeletonLine'

export type CardAnaliseKeywordState = 'tem' | 'parcial' | 'faltando' | 'sugerida'

export type CardAnaliseKeyword = {
  label: string
  /** `tem`: está no currículo. `parcial`: aparece em parte. `faltando`: a vaga pede e não está. `sugerida`: o Fitcheck propõe incluir. */
  state: CardAnaliseKeywordState
}

export type CardAnaliseImprovement = {
  id: string
  title: string
  description?: string
  /** Texto do botão da linha. */
  actionLabel?: string
}

export type CardAnaliseProps = {
  /** Nota de aderência, de 0 a 100. */
  score: number
  /** Cargo da vaga. */
  role: string
  company: string
  /** Identificador e versão da análise: "CV-0427 · v3". */
  analysisId?: string
  /** Quando a análise rodou, já formatado: "Atualizado há 2 min". */
  updatedAt?: string
  /** Como a nota aparece: régua (barra) ou anel. A variante compacta usa sempre o anel. */
  meter?: 'regua' | 'anel'
  keywords: CardAnaliseKeyword[]
  improvements?: CardAnaliseImprovement[]
  /** Clique na ação de um ponto a melhorar. Sem ele, os botões não aparecem. */
  onImprove?: (id: string) => void
  /** Clique numa palavra sugerida, para incluí-la no currículo. */
  onKeywordAdd?: (label: string) => void
  /** Versão de uma linha, para listas de análises. */
  compact?: boolean
  /** Mostra o esqueleto enquanto a análise não chega. */
  loading?: boolean
  /** Enche o medidor do zero até a nota quando o card entra na tela. */
  animateOnMount?: boolean
  className?: string
}

const grupos: Array<{ estado: CardAnaliseKeywordState; rotulo: string; tom: BadgeVariant; icone: Glifo }> = [
  { estado: 'tem', rotulo: 'Tem', tom: 'success', icone: TickCircle },
  { estado: 'parcial', rotulo: 'Parcial', tom: 'warning', icone: MinusCirlce },
  { estado: 'faltando', rotulo: 'Faltando', tom: 'danger', icone: CloseCircle },
  { estado: 'sugerida', rotulo: 'Sugeridas', tom: 'brand', icone: Add },
]

/** A leitura da nota segue os limites do Meter: abaixo de 50, de 50 a 74 e de 75 para cima. */
const leitura = (nota: number) =>
  nota >= 75
    ? { titulo: 'Aderência alta', texto: 'O currículo já fala a língua da vaga. Faltam ajustes finos.' }
    : nota >= 50
      ? { titulo: 'Aderência média', texto: 'Boa base. As palavras que faltam são o caminho mais curto para subir a nota.' }
      : { titulo: 'Aderência baixa', texto: 'A vaga pede coisas que o currículo ainda não mostra. Comece pelos pontos a melhorar.' }

const numero = (posicao: number) => String(posicao).padStart(2, '0')

const moldura = 'rounded-ds-lg border border-ds-hairline bg-ds-base'

/**
 * Resumo de uma análise de currículo contra uma vaga: nota, palavras da vaga e o que ajustar.
 * A disposição segue a largura do próprio card, não a da janela.
 */
export function CardAnalise({
  score,
  role,
  company,
  analysisId,
  updatedAt,
  meter = 'regua',
  keywords,
  improvements = [],
  onImprove,
  onKeywordAdd,
  compact = false,
  loading = false,
  animateOnMount = false,
  className,
}: CardAnaliseProps) {
  if (loading) return <Esqueleto compact={compact} className={className} />

  const nota = Math.round(Math.min(100, Math.max(0, score)))
  const resumo = leitura(nota)
  const daVaga = keywords.filter((palavra) => palavra.state !== 'sugerida')
  const encontradas = daVaga.filter((palavra) => palavra.state === 'tem').length
  const contagem = `${encontradas}/${daVaga.length}`
  const presentes = grupos
    .map((grupo) => ({ ...grupo, palavras: keywords.filter((palavra) => palavra.state === grupo.estado) }))
    .filter((grupo) => grupo.palavras.length > 0)

  if (compact) {
    /* No compacto cabem três palavras: as que faltam vêm primeiro, porque são as que pedem ação. */
    const urgentes = [...daVaga].sort((a, b) => ordemCompacta[a.state] - ordemCompacta[b.state]).slice(0, 3)
    return (
      <article aria-label={`Análise: ${role}, ${company}`} className={cn('@container w-full font-ds-sans text-ds-strong', className)}>
        <div className={cn(moldura, 'flex items-center gap-16 p-12')}>
          <Meter shape="ring" size="sm" value={nota} aria-label={`Aderência à vaga de ${role}`} animateOnView={animateOnMount} />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 className="truncate text-ds-corpo font-semibold text-ds-strong">{role}</h3>
            <p className="truncate text-ds-legenda text-ds-subtle">{[analysisId, company].filter(Boolean).join(' · ')}</p>
          </div>
          <ul role="list" aria-label="Palavras da vaga" className="hidden shrink-0 items-center gap-6 @min-[600px]:flex">
            {urgentes.map((palavra) => {
              const grupo = grupos.find((item) => item.estado === palavra.state) ?? grupos[0]
              return (
                <li key={palavra.label} className="flex">
                  <Badge variant={grupo.tom} icon={grupo.icone}>
                    <span className="sr-only">{grupo.rotulo}: </span>
                    {palavra.label}
                  </Badge>
                </li>
              )
            })}
          </ul>
          <p className="shrink-0 text-ds-legenda font-medium text-ds-default tabular-nums">
            {contagem}
            <span className="sr-only"> palavras da vaga encontradas</span>
          </p>
        </div>
      </article>
    )
  }

  return (
    <article aria-label={`Análise: ${role}, ${company}`} className={cn('@container w-full font-ds-sans text-ds-strong', className)}>
      <div className={cn(moldura, 'flex flex-col gap-24 p-20 @min-[600px]:p-32')}>
        <div className="flex flex-col gap-24 @min-[600px]:flex-row @min-[600px]:items-center @min-[600px]:justify-between">
          <div className="flex min-w-0 flex-col gap-8">
            <p className="ds-rotulo">{['Análise', analysisId].filter(Boolean).join(' · ')}</p>
            <h3 className="text-ds-texto-grande font-semibold text-ds-strong @min-[600px]:text-ds-titulo-card">{role}</h3>
            <p className="text-ds-legenda text-ds-subtle">{company}</p>
            {updatedAt && <p className="text-ds-pequeno text-ds-subtle">{updatedAt}</p>}
          </div>
          {meter === 'anel' && (
            <div className="flex shrink-0 justify-center @min-[600px]:justify-end">
              <Meter shape="ring" size="lg" value={nota} label="Aderência" animateOnView={animateOnMount} />
            </div>
          )}
        </div>

        <div className="flex flex-col gap-8">
          {meter === 'regua' && <Meter value={nota} size="lg" label={resumo.titulo} showValue animateOnView={animateOnMount} />}
          <p className="text-ds-legenda text-ds-subtle">
            {meter === 'anel' && <span className="font-medium text-ds-strong">{resumo.titulo}. </span>}
            {resumo.texto}
          </p>
        </div>

        <div aria-hidden="true" className="ds-line w-full" />

        <section aria-label="Palavras da vaga" className="flex flex-col gap-14">
          <h4 className="ds-rotulo">
            Palavras da vaga · <span className="text-ds-strong">{contagem}</span>
            <span className="sr-only"> encontradas</span>
          </h4>
          <div className="flex flex-col gap-12">
            {presentes.map((grupo) => (
              <div key={grupo.estado} className="flex flex-col gap-6 @min-[600px]:flex-row @min-[600px]:items-start @min-[600px]:gap-16">
                <p className="w-[88px] shrink-0 pt-2 text-ds-legenda font-medium text-ds-default">
                  {grupo.rotulo} <span className="text-ds-subtle tabular-nums">{grupo.palavras.length}</span>
                </p>
                <ul role="list" aria-label={grupo.rotulo} className="flex min-w-0 flex-wrap gap-6">
                  {grupo.palavras.map((palavra) => (
                    <li key={palavra.label} className="flex">
                      {grupo.estado === 'sugerida' && onKeywordAdd ? (
                        <Button variant="tertiary" size="sm" leftIcon={Add} onClick={() => onKeywordAdd(palavra.label)} aria-label={`Incluir ${palavra.label} no currículo`}>
                          {palavra.label}
                        </Button>
                      ) : (
                        <Badge variant={grupo.tom} size="lg" icon={grupo.estado === 'sugerida' ? undefined : grupo.icone}>
                          {palavra.label}
                        </Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {improvements.length > 0 && (
          <section aria-label="Pontos a melhorar" className="flex flex-col gap-4">
            <h4 className="ds-rotulo">
              Pontos a melhorar · <span className="text-ds-strong">{improvements.length}</span>
            </h4>
            <ol role="list" className="flex flex-col">
              {improvements.map((ponto, indice) => (
                <li
                  key={ponto.id}
                  className={cn(
                    'flex flex-col gap-12 py-14 @min-[600px]:flex-row @min-[600px]:items-center @min-[600px]:gap-16',
                    indice > 0 && 'border-t border-ds-hairline',
                  )}
                >
                  <div className="flex min-w-0 flex-1 gap-12">
                    <span aria-hidden="true" className="w-20 shrink-0 pt-2 text-ds-legenda font-medium text-ds-subtle tabular-nums">
                      {numero(indice + 1)}
                    </span>
                    <div className="flex min-w-0 flex-col gap-2">
                      <p className="text-ds-legenda font-medium text-ds-strong">{ponto.title}</p>
                      {ponto.description && <p className="text-ds-legenda text-ds-subtle">{ponto.description}</p>}
                    </div>
                  </div>
                  {onImprove && (
                    <span className="ml-32 flex shrink-0 @min-[600px]:ml-0">
                      <Button
                        variant="tertiary"
                        size="sm"
                        rightIcon={ArrowRight}
                        onClick={() => onImprove(ponto.id)}
                        aria-label={`${ponto.actionLabel ?? 'Ajustar'}: ${ponto.title}`}
                      >
                        {ponto.actionLabel ?? 'Ajustar'}
                      </Button>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </article>
  )
}

const ordemCompacta: Record<CardAnaliseKeywordState, number> = { faltando: 0, parcial: 1, tem: 2, sugerida: 3 }

function Esqueleto({ compact, className }: { compact: boolean; className?: string }) {
  if (compact) {
    return (
      <div role="status" aria-busy="true" aria-label="Analisando o currículo" className={cn('w-full', className)}>
        <div className={cn(moldura, 'flex items-center gap-16 p-12')}>
          <span className="ds-esqueleto size-48 shrink-0 rounded-ds-full motion-reduce:animate-none" />
          <SkeletonLine lines={2} widths={['55%', '30%']} />
          <SkeletonLine width={56} size="lg" className="w-auto shrink-0" />
        </div>
      </div>
    )
  }

  return (
    <div role="status" aria-busy="true" aria-label="Analisando o currículo" className={cn('@container w-full', className)}>
      <div className={cn(moldura, 'flex flex-col gap-24 p-20 @min-[600px]:p-32')}>
        <SkeletonLine lines={3} widths={[120, '70%', '40%']} size="lg" />
        <SkeletonLine lines={2} widths={['100%', '80%']} />
        <div aria-hidden="true" className="ds-line w-full" />
        <div className="flex flex-col gap-14">
          <SkeletonLine width={140} />
          <SkeletonLine lines={3} widths={['60%', '45%', '70%']} size="lg" />
        </div>
        <div className="flex flex-col gap-14">
          <SkeletonLine width={160} />
          <SkeletonLine lines={3} />
        </div>
      </div>
    </div>
  )
}

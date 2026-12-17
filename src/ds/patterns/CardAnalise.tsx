import { ArrowRight } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { MedidorFita } from '../components/MedidorFita'
import { ScoreRing } from '../components/ScoreRing'
import { Skeleton } from '../components/Skeleton'
import { TagEtiqueta, type TagEtiquetaState } from '../components/TagEtiqueta'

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
  /** Identificador e versão da análise, em mono: "CV-0427 · v3". */
  analysisId?: string
  /** Quando a análise rodou, já formatado: "Atualizado há 2 min". */
  updatedAt?: string
  /** Como a nota aparece: régua ou anel. A variante compacta usa sempre o anel. */
  meter?: 'regua' | 'anel'
  keywords: CardAnaliseKeyword[]
  improvements?: CardAnaliseImprovement[]
  /** Clique na ação de um ponto a melhorar. Sem ele, os botões não aparecem. */
  onImprove?: (id: string) => void
  /** Clique numa tag sugerida, para incluir a palavra no currículo. */
  onKeywordAdd?: (label: string) => void
  /** Versão de uma linha, para listas de análises. */
  compact?: boolean
  /** Mostra o esqueleto enquanto a análise não chega. */
  loading?: boolean
  /** Leva a régua (ou o anel) do zero até a nota ao aparecer. */
  animateOnMount?: boolean
  className?: string
}

const ordem: Record<CardAnaliseKeywordState, number> = { tem: 0, parcial: 1, faltando: 2, sugerida: 3 }

const estadoDaTag: Record<CardAnaliseKeywordState, TagEtiquetaState> = { tem: 'acesa', parcial: 'parcial', faltando: 'faltando', sugerida: 'sugerida' }

const legenda: Array<{ estado: CardAnaliseKeywordState; rotulo: string; ponto: string }> = [
  { estado: 'tem', rotulo: 'Tem', ponto: 'bg-ds-success-solid' },
  { estado: 'parcial', rotulo: 'Parcial', ponto: 'bg-ds-warning-solid' },
  { estado: 'faltando', rotulo: 'Faltando', ponto: 'bg-ds-danger-solid' },
  { estado: 'sugerida', rotulo: 'Sugerida', ponto: 'bg-ds-espectro-diagonal' },
]

const numero = (posicao: number) => String(posicao).padStart(2, '0')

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

  const tags = [...keywords].sort((a, b) => ordem[a.state] - ordem[b.state])
  const encontradas = keywords.filter((palavra) => palavra.state === 'tem').length
  const contagem = `${encontradas}/${keywords.length}`
  const presentes = legenda.filter((item) => keywords.some((palavra) => palavra.state === item.estado))

  if (compact) {
    return (
      <div className={cn('@container w-full', className)}>
        <Card padding="sm">
          <div className="flex items-center gap-16">
            <ScoreRing value={score} size="sm" aria-label={`Aderência à vaga de ${role}`} animateOnMount={animateOnMount} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="truncate text-ds-headline text-ds-fg">{role}</h3>
              <p className="truncate text-ds-footnote text-ds-fg-muted">
                {analysisId && <span className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">{analysisId} · </span>}
                {company}
              </p>
            </div>
            <ul role="list" aria-label="Palavras da vaga" className="hidden shrink-0 items-center gap-6 @min-[600px]:flex">
              {tags.slice(0, 3).map((palavra) => (
                <li key={palavra.label} className="flex">
                  <TagEtiqueta size="sm" state={estadoDaTag[palavra.state]}>
                    {palavra.label}
                  </TagEtiqueta>
                </li>
              ))}
            </ul>
            <p className="shrink-0 font-ds-mono text-ds-footnote font-medium text-ds-fg-secondary">
              {contagem}
              <span className="sr-only"> palavras da vaga encontradas</span>
            </p>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className={cn('@container w-full', className)}>
      <Card padding="lg">
        <div className="flex flex-col gap-24">
          <div className="flex flex-col gap-24 @min-[600px]:flex-row @min-[600px]:items-center @min-[600px]:justify-between">
            <div className="flex min-w-0 flex-col gap-8">
              <p className="ds-rotulo">{['Análise', analysisId].filter(Boolean).join(' · ')}</p>
              <h3 className="text-ds-title2 text-ds-fg @min-[600px]:text-ds-title1">{role}</h3>
              <p className="text-ds-subheadline text-ds-fg-muted">{company}</p>
              {updatedAt && <p className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">{updatedAt}</p>}
            </div>
            <div className="flex shrink-0 justify-center @min-[600px]:justify-end">
              {meter === 'regua' ? (
                <MedidorFita value={score} size="sm" label="Aderência" animateOnMount={animateOnMount} />
              ) : (
                <ScoreRing value={score} size="lg" label="Aderência" animateOnMount={animateOnMount} />
              )}
            </div>
          </div>

          <div aria-hidden="true" className="ds-costura w-full" />

          <section aria-label="Palavras da vaga" className="flex flex-col gap-14">
            <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
              <h4 className="ds-rotulo">
                Palavras da vaga · <span className="text-ds-fg">{contagem}</span>
                <span className="sr-only"> encontradas</span>
              </h4>
              <ul role="list" aria-hidden="true" className="ds-rotulo flex flex-wrap items-center gap-x-12 gap-y-4">
                {presentes.map((item) => (
                  <li key={item.estado} className="flex items-center gap-6">
                    <span className={cn('size-6 rounded-ds-full', item.ponto)} />
                    {item.rotulo}
                  </li>
                ))}
              </ul>
            </div>
            <ul role="list" className="flex flex-wrap gap-8">
              {tags.map((palavra) => (
                <li key={palavra.label} className="flex">
                  <TagEtiqueta
                    state={estadoDaTag[palavra.state]}
                    onClick={palavra.state === 'sugerida' && onKeywordAdd ? () => onKeywordAdd(palavra.label) : undefined}
                  >
                    {palavra.label}
                  </TagEtiqueta>
                </li>
              ))}
            </ul>
          </section>

          {improvements.length > 0 && (
            <section aria-label="Pontos a melhorar" className="flex flex-col gap-4">
              <h4 className="ds-rotulo">
                Pontos a melhorar · <span className="text-ds-fg">{improvements.length}</span>
              </h4>
              <ol role="list" className="flex flex-col">
                {improvements.map((ponto, indice) => (
                  <li
                    key={ponto.id}
                    className={cn(
                      'flex flex-col gap-12 py-14 @min-[600px]:flex-row @min-[600px]:items-center @min-[600px]:gap-16',
                      indice > 0 && 'border-t border-ds-border',
                    )}
                  >
                    <div className="flex min-w-0 flex-1 gap-12">
                      <span aria-hidden="true" className="w-20 shrink-0 pt-2 font-ds-mono text-ds-footnote font-medium text-ds-fg-subtle">
                        {numero(indice + 1)}
                      </span>
                      <div className="flex min-w-0 flex-col gap-2">
                        <p className="text-ds-subheadline font-medium text-ds-fg">{ponto.title}</p>
                        {ponto.description && <p className="text-ds-footnote text-ds-fg-muted">{ponto.description}</p>}
                      </div>
                    </div>
                    {onImprove && (
                      <Button
                        variant="tertiary"
                        size="sm"
                        rightIcon={ArrowRight}
                        onClick={() => onImprove(ponto.id)}
                        aria-label={`${ponto.actionLabel ?? 'Ajustar'}: ${ponto.title}`}
                        className="ml-32 self-start @min-[600px]:ml-0 @min-[600px]:self-center"
                      >
                        {ponto.actionLabel ?? 'Ajustar'}
                      </Button>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
      </Card>
    </div>
  )
}

function Esqueleto({ compact, className }: { compact: boolean; className?: string }) {
  if (compact) {
    return (
      <div role="status" aria-busy="true" aria-label="Analisando o currículo" className={cn('w-full', className)}>
        <Card padding="sm">
          <div className="flex items-center gap-16">
            <Skeleton variant="circle" width={48} />
            <div className="flex min-w-0 flex-1 flex-col gap-8">
              <Skeleton width="55%" height={14} />
              <Skeleton width="30%" height={10} />
            </div>
            <Skeleton width={56} height={24} />
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div role="status" aria-busy="true" aria-label="Analisando o currículo" className={cn('@container w-full', className)}>
      <Card padding="lg">
        <div className="flex flex-col gap-24">
          <div className="flex flex-col gap-24 @min-[600px]:flex-row @min-[600px]:items-center @min-[600px]:justify-between">
            <div className="flex flex-1 flex-col gap-12">
              <Skeleton width={120} height={10} />
              <Skeleton width="70%" height={24} />
              <Skeleton width="40%" height={12} />
            </div>
            <span className="self-center">
              <Skeleton variant="block" width={200} height={96} />
            </span>
          </div>
          <div aria-hidden="true" className="ds-costura w-full" />
          <div className="flex flex-col gap-14">
            <Skeleton width={140} height={12} />
            <div className="flex flex-wrap gap-8">
              {[88, 64, 112, 72, 96, 80].map((largura, indice) => (
                <Skeleton key={indice} width={largura} height={28} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-16">
            <Skeleton width={160} height={12} />
            <Skeleton lines={3} />
          </div>
        </div>
      </Card>
    </div>
  )
}

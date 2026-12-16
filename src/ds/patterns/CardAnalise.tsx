import { ArrowRight, Briefcase } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Divider } from '../components/Divider'
import { Icon } from '../components/Icon'
import { MedidorFita } from '../components/MedidorFita'
import { ScoreRing } from '../components/ScoreRing'
import { Skeleton } from '../components/Skeleton'
import { TagEtiqueta, type TagEtiquetaState } from '../components/TagEtiqueta'

export type CardAnaliseKeyword = {
  label: string
  /** `acesa`: está no currículo. `faltando`: a vaga pede e não está. `sugerida`: dá para incluir com um toque. */
  state: Extract<TagEtiquetaState, 'acesa' | 'faltando' | 'sugerida'>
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
  /** Como a nota aparece: fita métrica ou anel. A variante compacta usa sempre o anel. */
  meter?: 'fita' | 'anel'
  keywords: CardAnaliseKeyword[]
  improvements?: CardAnaliseImprovement[]
  /** Clique na ação de um ponto a melhorar. Sem ele, os botões não aparecem. */
  onImprove?: (id: string) => void
  /** Clique numa etiqueta sugerida, para incluir a palavra no currículo. */
  onKeywordAdd?: (label: string) => void
  /** Versão de uma linha, para listas de análises. */
  compact?: boolean
  /** Mostra o esqueleto enquanto a análise não chega. */
  loading?: boolean
  /** Desenrola a fita (ou o anel) a partir do zero ao aparecer. */
  animateOnMount?: boolean
  className?: string
}

const ordem: Record<CardAnaliseKeyword['state'], number> = { acesa: 0, faltando: 1, sugerida: 2 }

const legenda: Array<{ estado: CardAnaliseKeyword['state']; rotulo: string; ponto: string }> = [
  { estado: 'acesa', rotulo: 'No currículo', ponto: 'bg-ds-brand' },
  { estado: 'faltando', rotulo: 'Faltando', ponto: 'bg-ds-danger-solid' },
  { estado: 'sugerida', rotulo: 'Sugeridas', ponto: 'border border-ds-brand' },
]

/**
 * Resumo de uma análise de currículo contra uma vaga: nota, palavras-chave e o que ajustar.
 * A disposição segue a largura do próprio card, não a da janela.
 */
export function CardAnalise({
  score,
  role,
  company,
  meter = 'fita',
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

  const etiquetas = [...keywords].sort((a, b) => ordem[a.state] - ordem[b.state])
  const acesas = keywords.filter((palavra) => palavra.state === 'acesa').length
  const contagem = `${acesas} de ${keywords.length}`

  if (compact) {
    return (
      <div className={cn('@container w-full', className)}>
        <Card padding="sm">
          <div className="flex items-center gap-16">
            <ScoreRing value={score} size="sm" aria-label={`Aderência à vaga de ${role}`} animateOnMount={animateOnMount} />
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <h3 className="truncate text-ds-headline text-ds-fg">{role}</h3>
              <p className="truncate text-ds-footnote text-ds-fg-muted">{company}</p>
            </div>
            <ul role="list" aria-label="Palavras-chave" className="hidden shrink-0 items-center gap-6 @min-[560px]:flex">
              {etiquetas.slice(0, 3).map((palavra) => (
                <li key={palavra.label} className="flex">
                  <TagEtiqueta size="sm" state={palavra.state}>
                    {palavra.label}
                  </TagEtiqueta>
                </li>
              ))}
            </ul>
            <Badge variant={acesas === keywords.length ? 'success' : 'neutral'} className="shrink-0">
              {contagem}
              <span className="sr-only"> palavras-chave encontradas</span>
            </Badge>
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
              <p className="flex items-center gap-6 text-ds-footnote font-medium text-ds-fg-muted">
                <Icon icon={Briefcase} size={14} />
                Análise da vaga
              </p>
              <h3 className="text-ds-title2 text-ds-fg @min-[600px]:text-ds-title1">{role}</h3>
              <p className="text-ds-subheadline text-ds-fg-muted">{company}</p>
            </div>
            <div className="flex shrink-0 justify-center @min-[600px]:justify-end">
              {meter === 'fita' ? (
                <MedidorFita value={score} size="sm" label="Aderência" animateOnMount={animateOnMount} />
              ) : (
                <ScoreRing value={score} size="lg" label="Aderência" animateOnMount={animateOnMount} />
              )}
            </div>
          </div>

          <Divider variant="costura" decorative />

          <section aria-label="Palavras-chave" className="flex flex-col gap-14">
            <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
              <h4 className="flex items-center gap-8 text-ds-headline text-ds-fg">
                Palavras-chave
                <Badge variant="brand" size="sm">
                  {contagem}
                </Badge>
              </h4>
              <ul role="list" aria-hidden="true" className="flex flex-wrap items-center gap-x-12 gap-y-4 text-ds-caption1 text-ds-fg-muted">
                {legenda.map((item) => (
                  <li key={item.estado} className="flex items-center gap-6">
                    <span className={cn('size-6 rounded-ds-full', item.ponto)} />
                    {item.rotulo}
                  </li>
                ))}
              </ul>
            </div>
            <ul role="list" className="flex flex-wrap gap-8">
              {etiquetas.map((palavra) => (
                <li key={palavra.label} className="flex">
                  <TagEtiqueta
                    state={palavra.state}
                    onClick={palavra.state === 'sugerida' && onKeywordAdd ? () => onKeywordAdd(palavra.label) : undefined}
                  >
                    {palavra.label}
                  </TagEtiqueta>
                </li>
              ))}
            </ul>
          </section>

          {improvements.length > 0 && (
            <section aria-label="Pontos a melhorar" className="flex flex-col gap-8">
              <h4 className="text-ds-headline text-ds-fg">Pontos a melhorar</h4>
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
                      <span
                        aria-hidden="true"
                        className="flex size-24 shrink-0 items-center justify-center rounded-ds-full bg-ds-bg-muted text-ds-caption1 font-semibold text-ds-fg-secondary"
                      >
                        {indice + 1}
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
                        className="ml-36 self-start @min-[600px]:ml-0 @min-[600px]:self-center"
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
          <Divider variant="costura" decorative />
          <div className="flex flex-col gap-14">
            <Skeleton width={140} height={14} />
            <div className="flex flex-wrap gap-8">
              {[88, 64, 112, 72, 96, 80].map((largura, indice) => (
                <Skeleton key={indice} width={largura} height={32} />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-16">
            <Skeleton width={160} height={14} />
            <Skeleton lines={3} />
          </div>
        </div>
      </Card>
    </div>
  )
}

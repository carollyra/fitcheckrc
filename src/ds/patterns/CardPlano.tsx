import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, TickCircle } from 'iconsax-react'
import { useId, useState } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Divider } from '../components/Divider'
import { Icon } from '../components/Icon'
import { SegmentedControl } from '../components/SegmentedControl'
import { molaSuave } from '../tokens/motion'

export type PeriodoPlano = 'mensal' | 'anual'

export type RecursoPlano = string | { label: string; /** `false` mostra o recurso riscado, como algo que o plano não tem. */ included?: boolean }

export type CardPlanoProps = {
  name: string
  description: string
  /** Preço por mês, em reais, no pagamento mensal. */
  priceMonthly: number
  /** Preço por mês, em reais, no pagamento anual. */
  priceYearly: number
  period?: PeriodoPlano
  features: RecursoPlano[]
  ctaLabel: string
  onSelect?: () => void
  /** Plano em destaque: borda viva, selo e CTA no acento linha. */
  recommended?: boolean
  /** Texto do selo do plano recomendado. */
  badge?: string
  /** O plano que a pessoa já tem: o CTA fica desabilitado. */
  current?: boolean
  loading?: boolean
  className?: string
}

const reais = (valor: number) =>
  new Intl.NumberFormat('pt-BR', { minimumFractionDigits: Number.isInteger(valor) ? 0 : 2, maximumFractionDigits: 2 }).format(valor)

/** Um plano: nome, preço no período escolhido, o que inclui e a ação. */
export function CardPlano({
  name,
  description,
  priceMonthly,
  priceYearly,
  period = 'mensal',
  features,
  ctaLabel,
  onSelect,
  recommended = false,
  badge = 'Mais escolhido',
  current = false,
  loading = false,
  className,
}: CardPlanoProps) {
  const reduzir = useReducedMotion()
  const idNome = useId()
  const preco = period === 'anual' ? priceYearly : priceMonthly
  const gratis = priceMonthly === 0
  const economia = priceMonthly > 0 ? Math.round((1 - priceYearly / priceMonthly) * 100) : 0
  const apoio = gratis
    ? 'Para sempre, sem cartão'
    : period === 'anual'
      ? `R$ ${reais(priceYearly * 12)} por ano`
      : 'Cobrado todo mês, cancele quando quiser'

  return (
    <div className={cn('@container h-full w-full', className)}>
      <Card variant={recommended ? 'destaque' : 'simples'} padding="md" className="h-full w-full">
        {/* O selo fica preso à borda de cima, como uma etiqueta costurada na peça. */}
        {recommended && (
          <Badge variant="brand" appearance="solid" className="absolute -top-12 right-24">
            {badge}
          </Badge>
        )}
        {/* Com espaço, o respiro interno sobe de 24 para 32px. */}
        <article aria-labelledby={idNome} className="flex h-full flex-col gap-24 @min-[300px]:p-8">
          <div className="flex flex-col gap-8">
            <h3 id={idNome} className="text-ds-title3 text-ds-fg">
              {name}
            </h3>
            <p className="min-h-40 text-ds-subheadline text-ds-fg-muted">{description}</p>
          </div>

          <div className="flex flex-col gap-6">
            <p className="flex items-baseline gap-6 text-ds-fg">
              <span className="text-ds-headline text-ds-fg-muted">R$</span>
              <span className="relative inline-flex shrink-0 overflow-hidden text-ds-h2 tabular-nums">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={preco}
                    initial={reduzir ? false : { y: '60%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={reduzir ? { opacity: 0, transition: { duration: 0 } } : { y: '-60%', opacity: 0 }}
                    transition={molaSuave}
                    className="inline-block"
                  >
                    {reais(preco)}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="text-ds-subheadline text-ds-fg-muted">/mês</span>
            </p>
            <p className="min-h-36 text-ds-footnote text-ds-fg-muted">
              {apoio}
              {period === 'anual' && economia > 0 && <span className="font-medium text-ds-success-fg"> · {economia}% a menos</span>}
            </p>
          </div>

          <Button
            variant={recommended ? 'accent' : 'tertiary'}
            size="lg"
            fullWidth
            disabled={current}
            loading={loading}
            onClick={onSelect}
            aria-describedby={idNome}
          >
            {current ? 'Seu plano atual' : ctaLabel}
          </Button>

          <Divider variant="costura" decorative />

          <ul role="list" className="flex flex-col gap-12">
            {features.map((recurso) => {
              const { label, included = true } = typeof recurso === 'string' ? { label: recurso } : recurso
              return (
                <li key={label} className={cn('flex gap-10 text-ds-subheadline', included ? 'text-ds-fg-secondary' : 'text-ds-fg-disabled')}>
                  <Icon
                    icon={included ? TickCircle : Minus}
                    size={20}
                    variant={included ? 'Bold' : 'Linear'}
                    className={included ? 'text-ds-brand' : undefined}
                  />
                  <span>
                    {!included && <span className="sr-only">Não inclui: </span>}
                    {label}
                  </span>
                </li>
              )
            })}
          </ul>
        </article>
      </Card>
    </div>
  )
}

export type PlanoDaGrade = Omit<CardPlanoProps, 'period' | 'onSelect' | 'className'> & { id: string }

const PLANOS_EXEMPLO: PlanoDaGrade[] = [
  {
    id: 'gratis',
    name: 'Provador',
    description: 'Para conhecer a sua nota antes de se candidatar.',
    priceMonthly: 0,
    priceYearly: 0,
    ctaLabel: 'Começar de graça',
    features: [
      '3 análises por mês',
      'Etiquetas de palavras-chave da vaga',
      'Nota de aderência em 10 segundos',
      { label: 'Edição por chat', included: false },
      { label: 'Uma versão por vaga', included: false },
    ],
  },
  {
    id: 'sob-medida',
    name: 'Sob medida',
    description: 'Para quem está se candidatando toda semana.',
    priceMonthly: 29,
    priceYearly: 19,
    ctaLabel: 'Assinar Sob medida',
    recommended: true,
    features: ['Análises ilimitadas', 'Edição por chat', 'Uma versão do currículo por vaga', 'Download em PDF', 'Histórico de versões'],
  },
  {
    id: 'atelie',
    name: 'Ateliê',
    description: 'Para transição de carreira, com acompanhamento.',
    priceMonthly: 59,
    priceYearly: 39,
    ctaLabel: 'Assinar Ateliê',
    features: ['Tudo do Sob medida', 'Carta de apresentação por vaga', 'Revisão do LinkedIn', 'Prioridade no suporte', 'Até 3 perfis de currículo'],
  },
]

export type GradePlanosProps = {
  plans?: PlanoDaGrade[]
  period?: PeriodoPlano
  defaultPeriod?: PeriodoPlano
  onPeriodChange?: (periodo: PeriodoPlano) => void
  onSelect?: (id: string, periodo: PeriodoPlano) => void
  /** Id do plano que a pessoa já tem. */
  currentPlan?: string
  className?: string
}

/** Os planos lado a lado, com a escolha entre pagamento mensal e anual. */
export function GradePlanos({
  plans = PLANOS_EXEMPLO,
  period,
  defaultPeriod = 'mensal',
  onPeriodChange,
  onSelect,
  currentPlan,
  className,
}: GradePlanosProps) {
  const [interno, setInterno] = useState<PeriodoPlano>(defaultPeriod)
  const atual = period ?? interno
  const trocar = (valor: string) => {
    const novo: PeriodoPlano = valor === 'anual' ? 'anual' : 'mensal'
    setInterno(novo)
    onPeriodChange?.(novo)
  }

  return (
    <div className={cn('@container flex w-full flex-col items-center gap-32', className)}>
      <SegmentedControl
        aria-label="Período de cobrança"
        value={atual}
        onValueChange={trocar}
        options={[
          { value: 'mensal', label: 'Mensal' },
          { value: 'anual', label: 'Anual' },
        ]}
      />
      <ul role="list" className="grid w-full grid-cols-1 items-stretch gap-x-16 gap-y-24 @min-[520px]:grid-cols-2 @min-[760px]:grid-cols-3">
        {plans.map(({ id, ...plano }) => (
          <li key={id} className="flex">
            <CardPlano {...plano} period={atual} current={currentPlan === id} onSelect={onSelect ? () => onSelect(id, atual) : undefined} />
          </li>
        ))}
      </ul>
    </div>
  )
}

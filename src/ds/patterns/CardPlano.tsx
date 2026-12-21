import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, TickSquare } from 'iconsax-react'
import { useId, useState } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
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
  /** Linha de apoio sob o preço. Sem ela, o card descreve a cobrança sozinho. Aceita um texto por período. */
  note?: string | Partial<Record<PeriodoPlano, string>>
  /** Economia do pagamento anual, como "−20%". Sem ela, é calculada dos dois preços. */
  savings?: string
  features: RecursoPlano[]
  ctaLabel: string
  onSelect?: () => void
  /** Plano em destaque: borda em espectro, selo em mono e CTA principal. */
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
  note,
  savings,
  features,
  ctaLabel,
  onSelect,
  recommended = false,
  badge = 'Recomendado',
  current = false,
  loading = false,
  className,
}: CardPlanoProps) {
  const reduzir = useReducedMotion()
  const idNome = useId()
  const preco = period === 'anual' ? priceYearly : priceMonthly
  const gratis = priceMonthly === 0
  const economia = priceMonthly > 0 ? Math.round((1 - priceYearly / priceMonthly) * 100) : 0
  const incluidos = features.filter((recurso) => typeof recurso === 'string' || recurso.included !== false).length
  const apoioPadrao = gratis
    ? 'Para sempre, sem cartão'
    : period === 'anual'
      ? `R$ ${reais(priceYearly * 12)} por ano`
      : 'Cobrado todo mês, cancele quando quiser'
  const apoio = (typeof note === 'string' ? note : note?.[period]) ?? apoioPadrao
  const desconto = savings ?? (economia > 0 ? `-${economia}%` : null)

  return (
    <div className={cn('@container h-full w-full', className)}>
      <Card variant={recommended ? 'destaque' : 'simples'} padding="md" className="h-full w-full">
        {/* O selo fica sobre a borda de cima e repete o espectro dela. */}
        {recommended && (
          <span className="ds-espectro-borda ds-rotulo absolute -top-12 right-24 flex h-24 items-center rounded-ds-xs px-8 text-ds-fg">{badge}</span>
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
              <span className="font-ds-mono text-ds-subheadline text-ds-fg-muted">R$</span>
              <span className="relative inline-flex shrink-0 overflow-hidden font-ds-mono text-ds-h2 font-medium tabular-nums">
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
              <span className="font-ds-mono text-ds-footnote text-ds-fg-muted">/mês</span>
            </p>
            <p className="min-h-36 text-ds-footnote text-ds-fg-muted">
              {apoio}
              {period === 'anual' && !gratis && desconto && <span className="font-ds-mono font-medium text-ds-success-fg"> · {desconto}</span>}
            </p>
          </div>

          <Button
            variant={recommended ? 'primary' : 'tertiary'}
            size="lg"
            fullWidth
            disabled={current}
            loading={loading}
            onClick={onSelect}
            aria-describedby={idNome}
          >
            {current ? 'Seu plano atual' : ctaLabel}
          </Button>

          <div aria-hidden="true" className="ds-costura w-full" />

          <p className="ds-rotulo -mb-8">
            Recursos · {incluidos}/{features.length}
          </p>
          <ul role="list" className="flex flex-col gap-12">
            {features.map((recurso) => {
              const { label, included = true } = typeof recurso === 'string' ? { label: recurso } : recurso
              return (
                <li key={label} className={cn('flex gap-10 text-ds-subheadline', included ? 'text-ds-fg-secondary' : 'text-ds-fg-disabled')}>
                  <Icon
                    icon={included ? TickSquare : Minus}
                    size={20}
                    className={included ? 'text-ds-fg' : undefined}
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
    name: 'Inicial',
    description: 'Para conhecer a sua nota antes de se candidatar.',
    priceMonthly: 0,
    priceYearly: 0,
    ctaLabel: 'Começar de graça',
    features: [
      '3 análises por dia',
      'Palavras-chave da vaga com status',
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
    id: 'carreira',
    name: 'Carreira',
    description: 'Para transição de carreira, com acompanhamento.',
    priceMonthly: 59,
    priceYearly: 39,
    ctaLabel: 'Assinar Carreira',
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
  /** Selo ao lado do seletor com a vantagem do pagamento anual, como "−20%". */
  yearlyBadge?: string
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
  yearlyBadge,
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
      {/* O selo fica fora do fluxo para o seletor continuar no centro. */}
      <div className="relative flex">
        <SegmentedControl
          aria-label="Período de cobrança"
          value={atual}
          onValueChange={trocar}
          options={[
            { value: 'mensal', label: 'Mensal' },
            { value: 'anual', label: 'Anual' },
          ]}
        />
        {yearlyBadge && (
          <span className="absolute top-1/2 left-full ml-12 -translate-y-1/2 font-ds-mono text-ds-footnote font-medium whitespace-nowrap text-ds-success-fg">
            <span className="sr-only">No anual: </span>
            {yearlyBadge}
          </span>
        )}
      </div>
      {/* Em duas colunas a grade tem quatro trilhas: assim o plano que sobra sozinho na última linha fica no centro. */}
      <ul role="list" className="grid w-full grid-cols-1 items-stretch gap-x-16 gap-y-24 @min-[520px]:grid-cols-4 @min-[760px]:grid-cols-3">
        {plans.map(({ id, ...plano }) => (
          <li
            key={id}
            className="flex @min-[520px]:col-span-2 @min-[520px]:last:odd:col-start-2 @min-[760px]:col-span-1 @min-[760px]:last:odd:col-start-auto"
          >
            <CardPlano {...plano} period={atual} current={currentPlan === id} onSelect={onSelect ? () => onSelect(id, atual) : undefined} />
          </li>
        ))}
      </ul>
    </div>
  )
}

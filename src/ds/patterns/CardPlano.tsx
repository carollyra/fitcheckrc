import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Minus, TickSquare } from 'iconsax-react'
import { useId, useState } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Icon } from '../components/Icon'
import { Tabs } from '../components/Tabs'
import { molaSuave } from '../tokens/motion'

export type PeriodoPlano = 'mensal' | 'anual'

export type RecursoPlano = string | { label: string; /** `false` mostra o recurso apagado, como algo que o plano não tem. */ included?: boolean }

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
  /** Plano em destaque: borda na cor da marca, selo e CTA principal. */
  recommended?: boolean
  /** Texto do selo do plano recomendado. */
  badge?: string
  /** O plano que a pessoa já tem: o CTA fica desabilitado e diz "Seu plano atual". */
  current?: boolean
  /** Versão de uma linha, sem a lista de recursos: para a tela de conta e para diálogos. */
  compact?: boolean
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
  compact = false,
  loading = false,
  className,
}: CardPlanoProps) {
  const reduzir = useReducedMotion()
  const idNome = useId()
  const preco = period === 'anual' ? priceYearly : priceMonthly
  const gratis = priceMonthly === 0
  const economia = priceMonthly > 0 ? Math.round((1 - priceYearly / priceMonthly) * 100) : 0
  const incluidos = features.filter((recurso) => typeof recurso === 'string' || recurso.included !== false).length
  const apoioPadrao = gratis ? 'Para sempre, sem cartão' : period === 'anual' ? `R$ ${reais(priceYearly * 12)} por ano` : 'Cobrado todo mês, cancele quando quiser'
  const apoio = (typeof note === 'string' ? note : note?.[period]) ?? apoioPadrao
  const desconto = savings ?? (economia > 0 ? `−${economia}%` : null)
  const comDesconto = period === 'anual' && !gratis && desconto !== null

  const moldura = cn('relative h-full w-full rounded-ds-lg border bg-ds-base', recommended ? 'border-ds-brand ring-1 ring-ds-brand' : 'border-ds-hairline')

  const valor = (
    <p className="flex items-baseline gap-6 text-ds-strong">
      <span className="text-ds-legenda text-ds-subtle">R$</span>
      <span className={cn('relative inline-flex shrink-0 overflow-hidden font-semibold tabular-nums', compact ? 'text-ds-texto-grande' : 'text-ds-subtitulo')}>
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
      <span className="text-ds-legenda text-ds-subtle">/mês</span>
    </p>
  )

  const cta = (
    <Button
      variant={recommended ? 'primary' : 'tertiary'}
      size={compact ? 'md' : 'lg'}
      fullWidth={!compact}
      disabled={current}
      loading={loading}
      onClick={onSelect}
      aria-describedby={idNome}
    >
      {current ? 'Seu plano atual' : ctaLabel}
    </Button>
  )

  /* O selo fica sobre a borda de cima, na mesma cor dela. */
  const selo = recommended && (
    <span className="absolute -top-12 right-20 flex">
      <Badge variant="brand" appearance="solid">
        {badge}
      </Badge>
    </span>
  )

  if (compact) {
    return (
      <div className={cn('@container w-full font-ds-sans', className)}>
        <article aria-labelledby={idNome} className={cn(moldura, 'flex flex-col gap-12 p-16 @min-[420px]:flex-row @min-[420px]:items-center @min-[420px]:gap-16')}>
          {selo}
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 id={idNome} className="text-ds-corpo font-semibold text-ds-strong">
              {name}
            </h3>
            <p className="text-ds-legenda text-ds-subtle">
              {apoio}
              {comDesconto && <span className="font-medium text-ds-sucesso-texto"> · {desconto}</span>}
            </p>
          </div>
          {valor}
          <span className="flex shrink-0">{cta}</span>
        </article>
      </div>
    )
  }

  return (
    <div className={cn('@container h-full w-full font-ds-sans', className)}>
      {/* Com espaço, o respiro interno sobe de 24 para 32px. */}
      <article aria-labelledby={idNome} className={cn(moldura, 'flex flex-col gap-24 p-24 @min-[300px]:p-32')}>
        {selo}
        <div className="flex flex-col gap-8">
          <h3 id={idNome} className="text-ds-texto-grande font-semibold text-ds-strong">
            {name}
          </h3>
          <p className="min-h-40 text-ds-legenda text-ds-subtle">{description}</p>
        </div>

        <div className="flex flex-col gap-6">
          {valor}
          <p className="min-h-36 text-ds-legenda text-ds-subtle">
            {apoio}
            {comDesconto && <span className="font-medium text-ds-sucesso-texto"> · {desconto}</span>}
          </p>
        </div>

        {cta}

        <div aria-hidden="true" className="ds-line w-full" />

        <div className="flex flex-col gap-12">
          <p className="ds-rotulo">{incluidos === features.length ? 'Recursos' : `Recursos · ${incluidos}/${features.length}`}</p>
          <ul role="list" className="flex flex-col gap-12">
            {features.map((recurso) => {
              const { label, included = true } = typeof recurso === 'string' ? { label: recurso } : recurso
              return (
                <li key={label} className={cn('flex gap-10 text-ds-legenda', included ? 'text-ds-default' : 'text-ds-placeholder')}>
                  <Icon icon={included ? TickSquare : Minus} size={20} className={included ? 'text-ds-strong' : undefined} />
                  <span>
                    {!included && <span className="sr-only">Não inclui: </span>}
                    {label}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </article>
    </div>
  )
}

export type PlanoDaGrade = Omit<CardPlanoProps, 'period' | 'onSelect' | 'className' | 'compact'> & { id: string }

/** Os três planos do Fitcheck, com os preços e os recursos da página de planos. */
export const PLANOS_FITCHECK: PlanoDaGrade[] = [
  {
    id: 'visitante',
    name: 'Visitante',
    description: 'Para testar agora, sem cadastro.',
    priceMonthly: 0,
    priceYearly: 0,
    note: 'Sem criar conta',
    ctaLabel: 'Começar agora',
    features: ['3 análises por dia', 'Chat de edição', 'Baixar o currículo'],
  },
  {
    id: 'gratis',
    name: 'Grátis',
    description: 'Seus currículos salvos, sempre à mão.',
    priceMonthly: 0,
    priceYearly: 0,
    note: 'Com a sua conta',
    ctaLabel: 'Criar conta',
    features: ['3 análises por dia', 'Histórico de todas as análises', 'Currículos salvos'],
    recommended: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para quem está buscando vaga a sério.',
    priceMonthly: 24,
    priceYearly: 19,
    note: { mensal: 'Cancele quando quiser', anual: 'No plano anual' },
    savings: '−20%',
    ctaLabel: 'Assinar o Pro',
    features: ['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF'],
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
  /** Vantagem do pagamento anual, escrita na própria aba: "−20%". */
  yearlyBadge?: string
  /** Cards de uma linha, sem a lista de recursos. */
  compact?: boolean
  className?: string
}

/** Os planos lado a lado, com a escolha entre pagamento mensal e anual. */
export function GradePlanos({
  plans = PLANOS_FITCHECK,
  period,
  defaultPeriod = 'mensal',
  onPeriodChange,
  onSelect,
  currentPlan,
  yearlyBadge,
  compact = false,
  className,
}: GradePlanosProps) {
  const [interno, setInterno] = useState<PeriodoPlano>(defaultPeriod)
  const atual = period ?? interno
  const trocar = (valor: string) => {
    const novo: PeriodoPlano = valor === 'anual' ? 'anual' : 'mensal'
    setInterno(novo)
    onPeriodChange?.(novo)
  }

  /* Em duas colunas a grade tem quatro trilhas: assim o plano que sobra sozinho na última linha fica no centro. */
  const grade = (
    <ul
      role="list"
      className={cn(
        'grid w-full grid-cols-1 items-stretch gap-x-16',
        compact ? 'gap-y-16' : 'gap-y-24 pt-12 @min-[520px]:grid-cols-4 @min-[760px]:grid-cols-3',
      )}
    >
      {plans.map(({ id, ...plano }) => (
        <li
          key={id}
          className={cn('flex', !compact && '@min-[520px]:col-span-2 @min-[520px]:last:odd:col-start-2 @min-[760px]:col-span-1 @min-[760px]:last:odd:col-start-auto')}
        >
          <CardPlano {...plano} compact={compact} period={atual} current={currentPlan === id} onSelect={onSelect ? () => onSelect(id, atual) : undefined} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className={cn('@container w-full', className)}>
      {/* As duas abas mostram a mesma grade: o que muda é o preço dentro dos cards. */}
      <Tabs
        variant="pill"
        label="Período de cobrança"
        value={atual}
        onValueChange={trocar}
        items={[
          { value: 'mensal', label: 'Mensal', content: grade },
          { value: 'anual', label: yearlyBadge ? `Anual ${yearlyBadge}` : 'Anual', content: grade },
        ]}
        className="[&>div:first-child]:self-center"
      />
    </div>
  )
}

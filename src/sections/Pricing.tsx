import { useState } from 'react'
import { PlanCard, type Plan } from '../components/PlanCard'
import { SectionHeading } from '../components/SectionHeading'
import { SegmentedControl, type SegmentOption } from '../components/ui/SegmentedControl'

type BillingPeriod = 'monthly' | 'yearly'

const PRO_PRICE: Record<BillingPeriod, number> = {
  monthly: 24,
  yearly: 19,
}

const periodOptions: SegmentOption<BillingPeriod>[] = [
  { value: 'monthly', label: 'Mensal' },
  {
    value: 'yearly',
    label: 'Anual',
    badge: <span className="text-caption text-green-500">−20%</span>,
  },
]

function getPlans(period: BillingPeriod): Plan[] {
  return [
    {
      name: 'Visitante',
      price: 0,
      description: 'Para testar agora, sem cadastro.',
      cta: { label: 'Começar agora', href: '#' },
      features: ['3 análises por dia', 'Chat com a IA', 'Baixar o currículo'],
    },
    {
      name: 'Grátis',
      price: 0,
      description: 'Seus currículos salvos, sempre à mão.',
      cta: { label: 'Criar conta', href: '#criar-conta' },
      features: ['3 análises por dia', 'Histórico de todas as análises', 'Currículos salvos'],
      featured: true,
    },
    {
      name: 'Pro',
      price: PRO_PRICE[period],
      description: 'Para quem está buscando vaga a sério.',
      cta: { label: 'Assinar o Pro', href: '#' },
      features: ['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF'],
    },
  ]
}

export function Pricing() {
  const [period, setPeriod] = useState<BillingPeriod>('monthly')

  return (
    <section
      id="planos"
      aria-labelledby="planos-title"
      className="flex scroll-mt-40 flex-col items-center gap-40 py-96"
    >
      <div className="flex flex-col items-center gap-24">
        <SectionHeading
          id="planos-title"
          eyebrow="Planos"
          title="Planos simples, sem surpresa"
          description="Comece grátis. Assine só se precisar."
        />
        <SegmentedControl
          label="Período de cobrança"
          options={periodOptions}
          value={period}
          onChange={setPeriod}
        />
      </div>

      <div className="flex w-full flex-col items-center gap-24 lg:flex-row lg:items-end lg:justify-center">
        {getPlans(period).map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router'
import { PlanCard, type Plan } from '../components/PlanCard'
import { SectionHeading } from '../components/SectionHeading'
import { SegmentedControl, type SegmentOption } from '../components/ui/SegmentedControl'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { useAuth } from '../state/useAuth'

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

type Acoes = { comecar: () => void; criarConta: () => void; assinarPro: () => void }

function getPlans(period: BillingPeriod, acoes: Acoes): Plan[] {
  return [
    {
      name: 'Visitante',
      price: 0,
      description: 'Para testar agora, sem cadastro.',
      cta: { label: 'Começar agora', onClick: acoes.comecar },
      features: ['3 análises por dia', 'Chat com a IA', 'Baixar o currículo'],
    },
    {
      name: 'Grátis',
      price: 0,
      description: 'Seus currículos salvos, sempre à mão.',
      cta: { label: 'Criar conta', onClick: acoes.criarConta },
      features: ['3 análises por dia', 'Histórico de todas as análises', 'Currículos salvos'],
      featured: true,
    },
    {
      name: 'Pro',
      price: PRO_PRICE[period],
      description: 'Para quem está buscando vaga a sério.',
      cta: { label: 'Assinar o Pro', onClick: acoes.assinarPro },
      features: ['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF'],
    },
  ]
}

export function Pricing() {
  const [period, setPeriod] = useState<BillingPeriod>('monthly')
  const navigate = useNavigate()
  const { usuario, atualizar } = useAuth()
  const reduzirMovimento = usePrefersReducedMotion()

  const acoes: Acoes = {
    // Visitante: volta ao campo da vaga no topo da página.
    comecar: () => {
      const campo = document.querySelector<HTMLTextAreaElement>('section[aria-labelledby="hero-title"] textarea')
      campo?.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth', block: 'center' })
      campo?.focus({ preventScroll: true })
    },
    criarConta: () => navigate(usuario ? '/chat' : '/login'),
    // O modal de assinatura ainda não existe: por enquanto o plano vira Pro e a pessoa vê a conta.
    assinarPro: () => {
      if (!usuario) {
        navigate('/login', { state: { depois: 'assinar-pro' } })
        return
      }
      if (usuario.plano !== 'pro') atualizar({ plano: 'pro', proDesde: new Date().toISOString() })
      navigate('/conta', { state: { de: '/' } })
    },
  }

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
        {getPlans(period, acoes).map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
    </section>
  )
}

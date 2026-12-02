import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { ModalPro } from '../components/ModalPro'
import { PlanCard, type Plan } from '../components/PlanCard'
import { SectionHeading } from '../components/SectionHeading'
import { SegmentedControl, type SegmentOption } from '../components/ui/SegmentedControl'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import type { EstadoNavegacao } from '../state/navegacao'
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

const BENEFICIOS_PRO = ['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF']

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
      features: BENEFICIOS_PRO,
    },
  ]
}

export function Pricing() {
  const [period, setPeriod] = useState<BillingPeriod>('monthly')
  const navigate = useNavigate()
  const location = useLocation()
  const { usuario, atualizar } = useAuth()
  const reduzirMovimento = usePrefersReducedMotion()
  // Quem clicou em "Assinar o Pro" sem estar logada volta do login com o modal aberto.
  const voltouDoLogin = (location.state as EstadoNavegacao)?.depois === 'assinar-pro'
  const [proAberto, setProAberto] = useState(() => voltouDoLogin && usuario?.plano !== 'pro')

  // Limpa o pedido, para o modal não reabrir ao recarregar a página (a rolagem até #planos fica).
  useEffect(() => {
    if (voltouDoLogin) navigate({ hash: location.hash }, { replace: true, state: null, preventScrollReset: true })
  }, [voltouDoLogin, location.hash, navigate])

  const assinar = () => {
    atualizar({ plano: 'pro', proDesde: new Date().toISOString() })
    setProAberto(false)
    navigate('/conta', { state: { de: '/' } })
  }

  const acoes: Acoes = {
    // Visitante: volta ao campo da vaga no topo da página.
    comecar: () => {
      const campo = document.querySelector<HTMLTextAreaElement>('section[aria-labelledby="hero-title"] textarea')
      campo?.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth', block: 'center' })
      campo?.focus({ preventScroll: true })
    },
    // Grátis: cria a conta no login; quem já tem conta vai direto para as análises salvas.
    criarConta: () => navigate(usuario ? '/historico' : '/login', { state: { de: '/' } }),
    // Pro: sem login, passa pelo login antes; logada, abre o modal (quem já é Pro vê a conta).
    assinarPro: () => {
      if (!usuario) navigate('/login', { state: { depois: 'assinar-pro' } })
      else if (usuario.plano === 'pro') navigate('/conta', { state: { de: '/' } })
      else setProAberto(true)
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

      <ModalPro
        aberto={proAberto}
        onFechar={() => setProAberto(false)}
        onAssinar={assinar}
        preco={PRO_PRICE[period]}
        anual={period === 'yearly'}
        beneficios={BENEFICIOS_PRO}
      />
    </section>
  )
}

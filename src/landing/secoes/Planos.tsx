import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { ModalPro } from '../../components/ModalPro'
import { GradePlanos, type PeriodoPlano, type PlanoDaGrade } from '../../ds/patterns/CardPlano'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'
import { LIMITE_DIARIO } from '../../state/limite-context'
import type { EstadoNavegacao } from '../../state/navegacao'
import { useAuth } from '../../state/useAuth'
import { irParaCampoDaVaga } from '../foco'

const PRECO_PRO: Record<PeriodoPlano, number> = { mensal: 24, anual: 19 }
const DESCONTO_ANUAL = '−20%'
const BENEFICIOS_PRO = ['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF']

type IdPlano = 'visitante' | 'gratis' | 'pro'

const PLANOS: Array<PlanoDaGrade & { id: IdPlano }> = [
  {
    id: 'visitante',
    name: 'Visitante',
    description: 'Para testar agora, sem cadastro.',
    priceMonthly: 0,
    priceYearly: 0,
    note: 'Sem criar conta',
    ctaLabel: 'Começar agora',
    features: [`${LIMITE_DIARIO} análises por dia`, 'Chat de edição', 'Baixar o currículo'],
  },
  {
    id: 'gratis',
    name: 'Grátis',
    description: 'Seus currículos salvos, sempre à mão.',
    priceMonthly: 0,
    priceYearly: 0,
    note: 'Com a sua conta',
    ctaLabel: 'Criar conta',
    features: [`${LIMITE_DIARIO} análises por dia`, 'Histórico de todas as análises', 'Currículos salvos'],
    recommended: true,
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Para quem está buscando vaga a sério.',
    priceMonthly: PRECO_PRO.mensal,
    priceYearly: PRECO_PRO.anual,
    note: { mensal: 'Cancele quando quiser', anual: 'No plano anual' },
    savings: DESCONTO_ANUAL,
    ctaLabel: 'Assinar o Pro',
    features: BENEFICIOS_PRO,
  },
]

export function Planos() {
  const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')
  const navigate = useNavigate()
  const location = useLocation()
  const { usuario, atualizar } = useAuth()
  const reduzir = useReducedMotion()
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

  const acoes: Record<IdPlano, () => void> = {
    // Visitante: volta ao campo da vaga no topo da página.
    visitante: irParaCampoDaVaga,
    // Grátis: cria a conta no login; quem já tem conta vai direto para as análises salvas.
    gratis: () => navigate(usuario ? '/historico' : '/login', { state: { de: '/' } }),
    // Pro: sem login, passa pelo login antes; logada, abre o modal (quem já é Pro vê a conta).
    pro: () => {
      if (!usuario) navigate('/login', { state: { depois: 'assinar-pro' } })
      else if (usuario.plano === 'pro') navigate('/conta', { state: { de: '/' } })
      else setProAberto(true)
    },
  }

  return (
    <SecaoPagina id="planos" eyebrow="Planos" title="Planos simples, sem surpresa" description="Comece grátis. Assine só se precisar.">
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
      >
        <GradePlanos
          plans={PLANOS}
          period={periodo}
          onPeriodChange={setPeriodo}
          yearlyBadge={DESCONTO_ANUAL}
          onSelect={(id) => acoes[id as IdPlano]()}
        />
      </motion.div>

      <ModalPro
        aberto={proAberto}
        onFechar={() => setProAberto(false)}
        onAssinar={assinar}
        preco={PRECO_PRO[periodo]}
        anual={periodo === 'anual'}
        beneficios={BENEFICIOS_PRO}
      />
    </SecaoPagina>
  )
}

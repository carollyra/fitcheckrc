import { motion, useReducedMotion } from 'framer-motion'
import { Briefcase, Scissor, SearchNormal1 } from 'iconsax-react'
import type { CartaoItem, CartaoTag } from '../../ds/components/CartaoCurriculo3D'
import { DemoAjuste, type DemoAjusteItem } from '../../ds/patterns/DemoAjuste'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'

/** Currículo da demonstração antes de qualquer pedido. Os valores do cartão são ilustrativos. */
const NOTA_BASE = 74
const ITENS_BASE: CartaoItem[] = [
  'Liderei o redesign do onboarding do aplicativo junto com o time de produto.',
  'Conduzi 12 pesquisas com usuários ao longo do projeto.',
  'Criei o design system usado por 4 squads de produto.',
]
const TAGS_BASE: CartaoTag[] = ['Figma', 'Pesquisa', 'Design system', { label: 'Onboarding', status: 'parcial' }]

const DEMOS: DemoAjusteItem[] = [
  {
    id: 'pesquisa',
    suggestion: 'Destacar experiência com pesquisa',
    icon: SearchNormal1,
    prompt: 'Destaque minha experiência com pesquisa',
    score: 88,
    items: [
      { text: 'Conduzi 12 pesquisas com usuários e levei os achados para o roadmap.', highlight: 'levei os achados para o roadmap' },
      { text: 'Liderei o redesign do onboarding a partir de testes com usuários.', highlight: 'a partir de testes com usuários' },
      'Criei o design system usado por 4 squads de produto.',
    ],
    tags: ['Figma', 'Pesquisa', 'Design system', { label: 'Onboarding', status: 'parcial' }, { label: 'Testes com usuários', status: 'adicionada' }],
    chip: 'pesquisa em primeiro',
  },
  {
    id: 'nubank',
    suggestion: 'Adaptar para a vaga do Nubank',
    icon: Briefcase,
    prompt: 'Adapte meu currículo para Product Designer no Nubank',
    score: 92,
    items: [
      { text: 'Liderei o redesign do onboarding e defini métricas de ativação para o time.', highlight: 'defini métricas de ativação' },
      { text: 'Conduzi 12 pesquisas com usuários para orientar decisões de produto.', highlight: 'orientar decisões de produto' },
      { text: 'Criei o design system adotado por 4 squads de produto.', highlight: 'adotado por 4 squads' },
    ],
    tags: [
      'Figma',
      'Pesquisa',
      'Design system',
      { label: 'Onboarding', status: 'parcial' },
      { label: 'Métricas', status: 'adicionada' },
      { label: 'Prototipação', status: 'adicionada' },
    ],
    chip: 'na língua da vaga',
  },
  {
    id: 'encurtar',
    suggestion: 'Encurtar o resumo',
    icon: Scissor,
    prompt: 'Encurte o resumo',
    score: 79,
    items: [
      { text: 'Liderei o redesign do onboarding do aplicativo.', highlight: 'redesign do onboarding' },
      { text: 'Conduzi 12 pesquisas com usuários.', highlight: '12 pesquisas' },
      'Criei o design system usado por 4 squads.',
    ],
    tags: TAGS_BASE,
    chip: 'direto ao ponto',
  },
]

/** Seção 5: o ajuste por conversa, demonstrado com a barra de comando e o currículo ao lado. */
export function AjusteConversando() {
  const reduzir = useReducedMotion()

  return (
    <SecaoPagina
      id="ajuste"
      eyebrow="Edição por chat"
      title={
        <>
          Ajuste o currículo <span className="ds-destaque">conversando</span>
        </>
      }
      description="Peça do seu jeito, em uma frase. O Fitcheck reescreve os trechos e mostra o que mudou. Tudo vem do seu histórico, nada é inventado."
    >
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
      >
        <DemoAjuste
          demos={DEMOS}
          initial="nubank"
          baseScore={NOTA_BASE}
          baseItems={ITENS_BASE}
          baseTags={TAGS_BASE}
          loop
          card={{ company: 'Nubank', jobTitle: 'Product Designer', tagsTotal: 6 }}
        />
      </motion.div>
    </SecaoPagina>
  )
}

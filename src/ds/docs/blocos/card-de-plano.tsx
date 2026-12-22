import { useState } from 'react'
import { Tabs } from '../../components/Tabs'
import { CardPlano, GradePlanos, PLANOS_FITCHECK, type PeriodoPlano } from '../../patterns/CardPlano'
import type { ComponenteDoc } from '../tipos'

const [visitante, gratis, pro] = PLANOS_FITCHECK
const semId = ({ id: _id, ...plano }: (typeof PLANOS_FITCHECK)[number]) => plano

const aviso = 'min-h-20 text-center text-ds-legenda text-ds-subtle'

function TresPlanos() {
  const [resultado, setResultado] = useState('')
  return (
    <div className="flex w-full flex-col gap-12">
      <ul role="list" className="grid w-full grid-cols-1 gap-x-16 gap-y-24 pt-12 @tela-md:grid-cols-3">
        {PLANOS_FITCHECK.map((plano) => (
          <li key={plano.id} className="flex">
            <CardPlano {...semId(plano)} onSelect={() => setResultado(`Plano escolhido: ${plano.name}.`)} />
          </li>
        ))}
      </ul>
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

function MensalAnual() {
  const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')
  const [resultado, setResultado] = useState('')
  return (
    <div className="flex w-full flex-col gap-12">
      <GradePlanos
        period={periodo}
        onPeriodChange={setPeriodo}
        yearlyBadge="−20%"
        onSelect={(id, escolhido) => setResultado(`Plano escolhido: ${PLANOS_FITCHECK.find((plano) => plano.id === id)?.name}, no ${escolhido}.`)}
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

function Principal() {
  const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')
  return (
    <div className="flex w-full max-w-[360px] flex-col items-center gap-24">
      <Tabs
        variant="pill"
        size="sm"
        label="Período de cobrança"
        value={periodo}
        onValueChange={(valor) => setPeriodo(valor === 'anual' ? 'anual' : 'mensal')}
        items={[
          { value: 'mensal', label: 'Mensal' },
          { value: 'anual', label: 'Anual −20%' },
        ]}
      />
      <CardPlano {...semId(pro)} period={periodo} recommended />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'card-de-plano',
  titulo: 'Card de plano',
  descricao: 'Um plano do Fitcheck: nome, preço no período escolhido, recursos e a ação de assinar.',
  grupo: 'Blocos',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Principal,
    codigo: `
<CardPlano
  name="Pro"
  description="Para quem está buscando vaga a sério."
  priceMonthly={24}
  priceYearly={19}
  period={periodo}
  note={{ mensal: 'Cancele quando quiser', anual: 'No plano anual' }}
  savings="−20%"
  features={['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF']}
  ctaLabel="Assinar o Pro"
  recommended
/>
`,
  },
  Vitrine: () => (
    <div className="w-[260px]">
      <CardPlano {...semId(pro)} compact recommended />
    </div>
  ),
  instalacao: {
    principal: `import { CardPlano, GradePlanos } from '@/ds'`,
    granular: `import { CardPlano, GradePlanos } from '@/ds/patterns/CardPlano'`,
  },
  uso: `
import { GradePlanos } from '@/ds'

export function Planos() {
  return <GradePlanos yearlyBadge="−20%" currentPlan={usuario?.plano} onSelect={(id, periodo) => assinar(id, periodo)} />
}
`,
  quandoUsar: [
    'Na seção de planos da landing, com os três planos lado a lado.',
    'Na tela de conta, para mostrar o plano atual e o caminho para o Pro.',
    'Em um diálogo de assinatura, na versão compacta.',
  ],
  quandoNaoUsar: [
    'Para comparar recurso por recurso entre os planos: use Table.',
    'Para avisar que o limite de 3 análises por dia acabou: use Banner, com a ação de conhecer o Pro.',
    'Para cards de outro assunto: use LayerCard.',
  ],
  exemplos: [
    {
      titulo: 'Os três planos',
      descricao: 'Visitante, Grátis e Pro, com os preços e recursos da página de planos.',
      disposicao: 'livre',
      codigo: `
<CardPlano
  name="Visitante"
  description="Para testar agora, sem cadastro."
  priceMonthly={0}
  priceYearly={0}
  note="Sem criar conta"
  features={['3 análises por dia', 'Chat de edição', 'Baixar o currículo']}
  ctaLabel="Começar agora"
/>
<CardPlano
  name="Grátis"
  description="Seus currículos salvos, sempre à mão."
  priceMonthly={0}
  priceYearly={0}
  note="Com a sua conta"
  features={['3 análises por dia', 'Histórico de todas as análises', 'Currículos salvos']}
  ctaLabel="Criar conta"
  recommended
/>
<CardPlano
  name="Pro"
  description="Para quem está buscando vaga a sério."
  priceMonthly={24}
  priceYearly={19}
  note={{ mensal: 'Cancele quando quiser', anual: 'No plano anual' }}
  savings="−20%"
  features={['Análises ilimitadas', 'Histórico de todas as análises', 'Download do currículo em PDF']}
  ctaLabel="Assinar o Pro"
/>
`,
      Preview: TresPlanos,
    },
    {
      titulo: 'Recomendado (destaque com borda brand)',
      descricao: 'Um plano por grade leva a borda na cor da marca, o selo e o botão principal. Os outros ficam com o botão secundário.',
      codigo: `
<CardPlano {...gratis} recommended />
<CardPlano {...gratis} recommended badge="Mais escolhido" />
`,
      Preview: () => (
        <div className="grid w-full max-w-[720px] gap-x-16 gap-y-24 pt-12 @tela-md:grid-cols-2">
          <CardPlano {...semId(gratis)} recommended />
          <CardPlano {...semId(gratis)} recommended badge="Mais escolhido" />
        </div>
      ),
    },
    {
      titulo: 'Mensal x anual (alternador)',
      descricao: 'GradePlanos junta os cards e o alternador de período. No anual, o Pro passa de R$ 24 para R$ 19 por mês e mostra o desconto.',
      disposicao: 'livre',
      codigo: `
const [periodo, setPeriodo] = useState<PeriodoPlano>('mensal')

<GradePlanos period={periodo} onPeriodChange={setPeriodo} yearlyBadge="−20%" onSelect={assinar} />
`,
      Preview: MensalAnual,
    },
    {
      titulo: 'Plano atual',
      descricao: 'No plano que a pessoa já tem, o botão fica desabilitado e diz "Seu plano atual".',
      codigo: `
<CardPlano {...gratis} recommended={false} current />
<CardPlano {...pro} recommended />
`,
      Preview: () => (
        <div className="grid w-full max-w-[720px] gap-x-16 gap-y-24 pt-12 @tela-md:grid-cols-2">
          <CardPlano {...semId(gratis)} recommended={false} current />
          <CardPlano {...semId(pro)} recommended />
        </div>
      ),
    },
    {
      titulo: 'Compacto',
      descricao: 'Uma linha por plano, sem a lista de recursos. Abaixo de 420px de largura, o preço e o botão descem.',
      codigo: `
<CardPlano {...visitante} compact />
<CardPlano {...gratis} compact recommended={false} current />
<CardPlano {...pro} compact recommended period="anual" />
`,
      Preview: () => (
        <div className="flex w-full max-w-[560px] flex-col gap-16">
          <CardPlano {...semId(visitante)} compact />
          <CardPlano {...semId(gratis)} compact recommended={false} current />
          <CardPlano {...semId(pro)} compact recommended period="anual" />
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'Os planos e os preços são os da página de planos. Isto é o que o bloco decide sozinho.',
      topicos: [
        {
          titulo: 'Os planos do Fitcheck',
          tabela: {
            colunas: ['Plano', 'Preço', 'Recursos'],
            linhas: [
              ['Visitante', 'R$ 0', '3 análises por dia, chat de edição, baixar o currículo.'],
              ['Grátis', 'R$ 0', '3 análises por dia, histórico de todas as análises, currículos salvos.'],
              ['Pro', 'R$ 24/mês, ou R$ 19/mês no anual (−20%)', 'Análises ilimitadas, histórico de todas as análises, download do currículo em PDF.'],
            ],
          },
        },
        {
          titulo: 'Preço mostrado',
          texto: 'O card mostra sempre o valor por mês. No período anual, usa priceYearly. Planos de R$ 0 não mudam com o período.',
        },
        {
          titulo: 'Linha de apoio',
          texto: 'Sem note, o card escreve a cobrança sozinho: "Para sempre, sem cartão" nos planos de R$ 0, "Cobrado todo mês, cancele quando quiser" no mensal e o total do ano no anual.',
        },
        {
          titulo: 'Desconto',
          texto: 'O desconto só aparece no período anual e em planos pagos. Sem savings, ele é calculado dos dois preços e arredondado.',
        },
        {
          titulo: 'Botão',
          texto: 'O plano recomendado leva o botão principal e os outros, o secundário. Com current, o botão fica desabilitado e o texto vira "Seu plano atual", qualquer que seja o ctaLabel.',
        },
        {
          titulo: 'Recursos',
          texto: 'Um recurso com included: false aparece apagado e é lido como "Não inclui". Quando há algum, o título da lista mostra a contagem, como "Recursos · 3/5".',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Um recomendado por grade',
      texto: 'O destaque perde o sentido com dois. Na landing, o recomendado é o Grátis; para quem já tem conta, o Pro.',
    },
    {
      titulo: 'Recursos',
      texto: 'De três a cinco por plano, cada um em uma linha curta. Escreva o que a pessoa ganha: "Análises ilimitadas".',
    },
    {
      titulo: 'Preço sem truque',
      texto: 'O valor do anual é o valor por mês, com o desconto escrito ao lado. Nada de preço riscado.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Card com nome',
      texto: 'Cada card é um article nomeado pelo nome do plano. O botão é descrito pelo mesmo nome, para "Criar conta" ser lido junto de "Grátis".',
    },
    {
      titulo: 'Plano atual',
      texto: 'O botão do plano atual usa aria-disabled: continua no caminho do Tab e é anunciado como indisponível.',
    },
    {
      titulo: 'Alternador de período',
      texto: 'Em GradePlanos, o alternador é um grupo de abas chamado "Período de cobrança" e a grade é o painel delas. O desconto do anual faz parte do nome da aba.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva ao alternador, à grade e ao botão de cada plano.'],
          ['Setas esquerda e direita', 'No alternador, trocam entre mensal e anual.'],
          ['Enter ou Espaço', 'Ativa o botão do plano.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Ao trocar de período, o preço antigo sobe e o novo entra por baixo. Com a preferência por menos movimento, o número só troca.',
    },
  ],
  api: [
    {
      nome: 'CardPlano',
      props: [
        { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome do plano.' },
        { nome: 'description', tipo: 'string', obrigatoria: true, descricao: 'Para quem é o plano, em uma frase.' },
        { nome: 'priceMonthly', tipo: 'number', obrigatoria: true, descricao: 'Preço por mês, em reais, no pagamento mensal.' },
        { nome: 'priceYearly', tipo: 'number', obrigatoria: true, descricao: 'Preço por mês, em reais, no pagamento anual.' },
        { nome: 'features', tipo: 'Array<string | { label: string; included?: boolean }>', obrigatoria: true, descricao: 'Recursos do plano.' },
        { nome: 'ctaLabel', tipo: 'string', obrigatoria: true, descricao: 'Texto do botão.' },
        { nome: 'period', tipo: "'mensal' | 'anual'", padrao: "'mensal'", descricao: 'Período de cobrança mostrado.' },
        { nome: 'note', tipo: 'string | { mensal?: string; anual?: string }', descricao: 'Linha de apoio sob o preço.' },
        { nome: 'savings', tipo: 'string', descricao: 'Economia do anual, como "−20%". Sem ela, é calculada.' },
        { nome: 'onSelect', tipo: '() => void', descricao: 'Clique no botão.' },
        { nome: 'recommended', tipo: 'boolean', padrao: 'false', descricao: 'Borda na cor da marca, selo e botão principal.' },
        { nome: 'badge', tipo: 'string', padrao: "'Recomendado'", descricao: 'Texto do selo do plano recomendado.' },
        { nome: 'current', tipo: 'boolean', padrao: 'false', descricao: 'O plano que a pessoa já tem.' },
        { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Versão de uma linha, sem a lista de recursos.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Botão em carregamento.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'GradePlanos',
      descricao: 'Os planos lado a lado, com o alternador de período.',
      props: [
        { nome: 'plans', tipo: 'PlanoDaGrade[]', padrao: 'PLANOS_FITCHECK', descricao: 'Os planos: as props de CardPlano mais um id.' },
        { nome: 'period', tipo: "'mensal' | 'anual'", descricao: 'Período, quando controlado.' },
        { nome: 'defaultPeriod', tipo: "'mensal' | 'anual'", padrao: "'mensal'", descricao: 'Período inicial.' },
        { nome: 'onPeriodChange', tipo: '(periodo: PeriodoPlano) => void', descricao: 'Chamado ao trocar de período.' },
        { nome: 'onSelect', tipo: '(id: string, periodo: PeriodoPlano) => void', descricao: 'Clique no botão de um plano.' },
        { nome: 'currentPlan', tipo: 'string', descricao: 'Id do plano que a pessoa já tem.' },
        { nome: 'yearlyBadge', tipo: 'string', descricao: 'Vantagem do anual, escrita na aba: "−20%".' },
        { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Cards de uma linha.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}

import { DocumentText, Home2 } from 'iconsax-react'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import type { ComponenteDoc } from '../tipos'

const trilha = [
  { label: 'Análises', href: '/historico' },
  { label: 'Product Designer Pleno · Nubank', href: '/analise' },
  { label: 'Versão 3' },
]

const trilhaLonga = [
  { label: 'Início', href: '/' },
  { label: 'Análises', href: '/historico' },
  { label: 'Product Designer Pleno · Nubank', href: '/analise' },
  { label: 'Versões', href: '/analise' },
  { label: 'Versão 3' },
]

export const doc: ComponenteDoc = {
  slug: 'breadcrumbs',
  titulo: 'Breadcrumbs',
  descricao: 'Trilha que mostra onde a pessoa está e deixa voltar um ou mais níveis.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Breadcrumbs items={trilha} />,
    codigo: `
<Breadcrumbs
  items={[
    { label: 'Análises', href: '/historico' },
    { label: 'Product Designer Pleno · Nubank', href: '/analise' },
    { label: 'Versão 3' },
  ]}
/>
`,
  },
  Vitrine: () => <Breadcrumbs size="sm" items={[{ label: 'Análises', href: '/historico' }, { label: 'Nubank', href: '/analise' }, { label: 'Versão 3' }]} />,
  instalacao: {
    principal: `import { Breadcrumbs } from '@/ds'`,
    granular: `import { Breadcrumbs } from '@/ds/components/Breadcrumbs'`,
  },
  uso: `
import { Breadcrumbs } from '@/ds'

export function TrilhaDaVersao() {
  return (
    <Breadcrumbs
      items={[
        { label: 'Análises', to: '/historico' },
        { label: 'Product Designer Pleno · Nubank', to: '/analise' },
        { label: 'Versão 3' },
      ]}
    />
  )
}
`,
  quandoUsar: [
    'Em telas com dois ou mais níveis acima: a versão de um currículo dentro de uma análise.',
    'Para deixar voltar um nível sem depender do botão do navegador.',
    'No topo do conteúdo, antes do título da página.',
  ],
  quandoNaoUsar: [
    'Em telas de primeiro nível, que não têm para onde voltar.',
    'Para mostrar os passos de um fluxo: a trilha é hierarquia, não progresso.',
    'Como navegação principal: use Navbar ou Sidebar.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'O último item é a página atual e não vira link.',
      codigo: `
<Breadcrumbs
  items={[
    { label: 'Análises', href: '/historico' },
    { label: 'Product Designer Pleno · Nubank', href: '/analise' },
    { label: 'Versão 3' },
  ]}
/>
`,
      Preview: () => <Breadcrumbs items={trilha} />,
    },
    {
      titulo: 'Com ícone',
      descricao: 'homeIcon vai no primeiro item. Cada item também aceita o próprio icon.',
      codigo: `
<Breadcrumbs
  homeIcon={Home2}
  items={[
    { label: 'Análises', href: '/historico' },
    { label: 'Product Designer Pleno · Nubank', href: '/analise', icon: DocumentText },
    { label: 'Versão 3' },
  ]}
/>
`,
      Preview: () => (
        <Breadcrumbs
          homeIcon={Home2}
          items={[
            { label: 'Análises', href: '/historico' },
            { label: 'Product Designer Pleno · Nubank', href: '/analise', icon: DocumentText },
            { label: 'Versão 3' },
          ]}
        />
      ),
    },
    {
      titulo: 'Truncado',
      descricao: 'Com maxItems, os níveis do meio vão para um menu "…". O primeiro e os últimos continuam à vista.',
      codigo: `
<Breadcrumbs
  maxItems={3}
  items={[
    { label: 'Início', href: '/' },
    { label: 'Análises', href: '/historico' },
    { label: 'Product Designer Pleno · Nubank', href: '/analise' },
    { label: 'Versões', href: '/analise' },
    { label: 'Versão 3' },
  ]}
/>
`,
      Preview: () => <Breadcrumbs maxItems={3} items={trilhaLonga} />,
    },
    {
      titulo: 'Página atual',
      descricao: 'O último item leva aria-current="page" e peso médio. Mesmo com href, ele é mostrado como texto.',
      codigo: `
<Breadcrumbs
  items={[
    { label: 'Análises', href: '/historico' },
    { label: 'Product Designer Pleno · Nubank', href: '/analise' },
  ]}
/>
`,
      Preview: () => (
        <Breadcrumbs
          items={[
            { label: 'Análises', href: '/historico' },
            { label: 'Product Designer Pleno · Nubank', href: '/analise' },
          ]}
        />
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'sm com texto de 12px, md com 14px e lg com 17px.',
      codigo: `
<Breadcrumbs size="sm" items={trilha} />
<Breadcrumbs size="md" items={trilha} />
<Breadcrumbs size="lg" items={trilha} />
`,
      Preview: () => (
        <div className="flex min-w-0 flex-col gap-16">
          <Breadcrumbs size="sm" items={trilha} />
          <Breadcrumbs size="md" items={trilha} />
          <Breadcrumbs size="lg" items={trilha} />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Nomes iguais aos das páginas',
      texto: 'Cada item usa o mesmo nome do título da página para onde leva. Nomes longos são cortados com reticências a partir de 20 vezes o tamanho do texto.',
    },
    {
      titulo: 'Quando truncar',
      texto: 'A partir de quatro ou cinco níveis, ou em telas estreitas. Mantenha sempre o primeiro nível e a página atual visíveis.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel de navegação',
      texto: 'A trilha é um nav com o nome "Trilha", trocável pela prop label, e os itens formam uma lista ordenada. Os separadores ficam fora da leitura.',
    },
    {
      titulo: 'Página atual',
      texto: 'O último item é anunciado como página atual por aria-current="page".',
    },
    {
      titulo: 'Menu dos níveis ocultos',
      texto: 'O botão "…" diz quantos níveis esconde ("Mostrar 2 níveis ocultos") e abre um menu com role="menu". Ao fechar, o foco volta para o botão.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelos links e pelo botão "…".'],
          ['Enter ou Espaço', 'No "…", abre o menu e foca o primeiro nível. Em um item, segue o link.'],
          ['Seta para baixo / cima', 'No "…", abre o menu. No menu, anda entre os níveis, dando a volta.'],
          ['Home / End', 'Vai ao primeiro ou ao último nível do menu.'],
          ['Esc', 'Fecha o menu e devolve o foco ao "…".'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Breadcrumbs',
      props: [
        { nome: 'items', tipo: 'BreadcrumbItem[]', obrigatoria: true, descricao: 'Do nível mais alto até a página atual.' },
        { nome: 'maxItems', tipo: 'number', padrao: '0', descricao: 'A partir de quantos itens o meio vai para o menu "…". Zero nunca recolhe.' },
        { nome: 'homeIcon', tipo: 'Icon', descricao: 'Ícone do primeiro item, quando ele não traz o seu.' },
        { nome: 'separator', tipo: 'ReactNode', descricao: 'Separador entre os itens. Por padrão, uma seta.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho do texto: 12, 14 ou 17px.' },
        { nome: 'label', tipo: 'string', padrao: "'Trilha'", descricao: 'Nome da navegação para leitores de tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do nav.' },
      ],
    },
    {
      nome: 'BreadcrumbItem',
      descricao: 'Formato de cada item da trilha.',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do nível.' },
        { nome: 'href', tipo: 'string', descricao: 'Endereço comum.' },
        { nome: 'to', tipo: 'string', descricao: 'Rota interna, sem recarregar a página.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do nome.' },
      ],
    },
  ],
}

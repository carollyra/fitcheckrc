import { Add, Copy, DocumentDownload, DocumentText, Edit2, Home2, Share } from 'iconsax-react'
import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { PageHeader } from '../../patterns/PageHeader'
import type { ComponenteDoc } from '../tipos'

const aviso = 'min-h-20 text-ds-legenda text-ds-subtle'

const trilha = [{ label: 'Início', href: '#' }, { label: 'Currículos', href: '#' }, { label: 'Product Designer Pleno · Nubank' }]

const abas = [
  { value: 'analise', label: 'Análise' },
  { value: 'curriculo', label: 'Currículo' },
  { value: 'versoes', label: 'Versões', count: 3 },
]

const paineis: Record<string, string> = {
  analise: 'Nota de aderência 86/100, com 9 de 12 palavras da vaga.',
  curriculo: 'O currículo ajustado para esta vaga, pronto para baixar.',
  versoes: 'Três versões salvas: v1, v2 e v3.',
}

function ComAcoes({ quantas = 2 }: { quantas?: number }) {
  const [resultado, setResultado] = useState('')
  const secundarias = [
    { label: 'Baixar PDF', icon: DocumentDownload, onClick: () => setResultado('PDF baixado.') },
    { label: 'Duplicar', icon: Copy, onClick: () => setResultado('Currículo duplicado.') },
    { label: 'Compartilhar', icon: Share, onClick: () => setResultado('Link copiado.') },
    { label: 'Renomear', icon: Edit2, onClick: () => setResultado('Nome em edição.') },
  ].slice(0, quantas - 1)
  return (
    <div className="flex w-full flex-col gap-12">
      <PageHeader
        titleAs="h2"
        title="Currículos"
        description="Product Designer Pleno · Nubank"
        actions={[{ label: 'Nova análise', icon: Add, variant: 'primary', onClick: () => setResultado('Nova análise iniciada.') }, ...secundarias]}
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

function ComAbas() {
  const [aba, setAba] = useState('analise')
  return (
    <div className="flex w-full flex-col gap-16">
      <PageHeader
        titleAs="h2"
        title="Product Designer Pleno"
        description="Nubank · analisado em 12 de mai. de 2026"
        tabs={abas}
        tab={aba}
        onTabChange={setAba}
        tabsLabel="Seções do currículo"
      />
      <p className="text-ds-legenda text-ds-default">{paineis[aba]}</p>
    </div>
  )
}

function Principal() {
  const [aba, setAba] = useState('analise')
  const [resultado, setResultado] = useState('')
  return (
    <div className="flex w-full flex-col gap-16">
      <PageHeader
        titleAs="h2"
        breadcrumbs={trilha}
        title="Product Designer Pleno"
        description="Nubank · currículo ajustado para esta vaga"
        badge={
          <Badge variant="success" dot>
            Pronto
          </Badge>
        }
        actions={[
          { label: 'Nova análise', icon: Add, variant: 'primary', onClick: () => setResultado('Nova análise iniciada.') },
          { label: 'Baixar PDF', icon: DocumentDownload, onClick: () => setResultado('PDF baixado.') },
        ]}
        tabs={abas}
        tab={aba}
        onTabChange={setAba}
        tabsLabel="Seções do currículo"
      />
      <p aria-live="polite" className={aviso}>
        {resultado || paineis[aba]}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'cabecalho-de-pagina',
  titulo: 'Cabeçalho de página',
  descricao: 'O topo de uma página do produto: trilha, título, descrição, ações e abas, sempre na mesma ordem.',
  grupo: 'Blocos',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    disposicao: 'livre',
    Preview: Principal,
    codigo: `
<PageHeader
  breadcrumbs={[{ label: 'Início', href: '/' }, { label: 'Currículos', href: '/curriculos' }, { label: 'Product Designer Pleno · Nubank' }]}
  title="Product Designer Pleno"
  description="Nubank · currículo ajustado para esta vaga"
  badge={<Badge variant="success" dot>Pronto</Badge>}
  actions={[
    { label: 'Nova análise', icon: Add, variant: 'primary', onClick: novaAnalise },
    { label: 'Baixar PDF', icon: DocumentDownload, onClick: baixar },
  ]}
  tabs={[
    { value: 'analise', label: 'Análise' },
    { value: 'curriculo', label: 'Currículo' },
    { value: 'versoes', label: 'Versões', count: 3 },
  ]}
  tab={aba}
  onTabChange={setAba}
  tabsLabel="Seções do currículo"
/>
`,
  },
  Vitrine: () => (
    <div className="w-[260px]">
      <PageHeader titleAs="h2" title="Currículos" description="Product Designer Pleno" actions={[{ label: 'Nova análise', icon: Add, variant: 'primary' }]} />
    </div>
  ),
  instalacao: {
    principal: `import { PageHeader } from '@/ds'`,
    granular: `import { PageHeader } from '@/ds/patterns/PageHeader'`,
  },
  uso: `
import { PageHeader } from '@/ds'

export function PaginaCurriculos() {
  return (
    <>
      <PageHeader
        title="Currículos"
        description="Product Designer Pleno · Nubank"
        actions={[
          { label: 'Nova análise', variant: 'primary', onClick: novaAnalise },
          { label: 'Baixar PDF', onClick: baixar },
        ]}
      />
      <ListaCurriculos items={curriculos} />
    </>
  )
}
`,
  quandoUsar: [
    'No topo de toda página interna do produto: lista de currículos, um currículo, conta, planos.',
    'Quando a página tem ações que valem para ela inteira, como "Nova análise" e "Baixar PDF".',
    'Quando a página se divide em seções irmãs, que trocam por abas logo abaixo do título.',
  ],
  quandoNaoUsar: [
    'Dentro de um card, de um diálogo ou de uma seção: use um título com Text.',
    'Na landing: lá o título é o da seção, com SecaoPagina.',
    'Para navegar entre páginas diferentes do produto: isso é da Sidebar ou da Navbar, não das abas do cabeçalho.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Título e descrição. A linha de baixo separa o cabeçalho do conteúdo.',
      disposicao: 'livre',
      codigo: `<PageHeader title="Currículos" description="Product Designer Pleno · Nubank" />`,
      Preview: () => <PageHeader titleAs="h2" title="Currículos" description="Product Designer Pleno · Nubank" />,
    },
    {
      titulo: 'Com breadcrumbs',
      descricao: 'A trilha vai acima do título. O último item é a página atual e não vira link. Com mais de quatro níveis, o meio é recolhido.',
      disposicao: 'livre',
      codigo: `
<PageHeader
  breadcrumbs={[
    { label: 'Início', href: '/', icon: Home2 },
    { label: 'Currículos', href: '/curriculos', icon: DocumentText },
    { label: 'Product Designer Pleno · Nubank' },
  ]}
  title="Product Designer Pleno"
  description="Nubank · currículo ajustado para esta vaga"
/>
`,
      Preview: () => (
        <PageHeader
          titleAs="h2"
          breadcrumbs={[
            { label: 'Início', href: '#', icon: Home2 },
            { label: 'Currículos', href: '#', icon: DocumentText },
            { label: 'Product Designer Pleno · Nubank' },
          ]}
          title="Product Designer Pleno"
          description="Nubank · currículo ajustado para esta vaga"
        />
      ),
    },
    {
      titulo: 'Com ações',
      descricao: 'Uma ação principal e as secundárias. Com mais de duas secundárias, as que sobram vão para o menu "Mais ações".',
      disposicao: 'livre',
      codigo: `
<PageHeader
  title="Currículos"
  description="Product Designer Pleno · Nubank"
  actions={[
    { label: 'Nova análise', icon: Add, variant: 'primary', onClick: novaAnalise },
    { label: 'Baixar PDF', icon: DocumentDownload, onClick: baixar },
    { label: 'Duplicar', icon: Copy, onClick: duplicar },
    { label: 'Compartilhar', icon: Share, onClick: compartilhar },
    { label: 'Renomear', icon: Edit2, onClick: renomear },
  ]}
/>
`,
      Preview: () => <ComAcoes quantas={5} />,
    },
    {
      titulo: 'Com abas',
      descricao: 'As abas trocam de seção dentro da mesma página. A linha das abas faz o papel da linha de baixo do cabeçalho.',
      disposicao: 'livre',
      codigo: `
const [aba, setAba] = useState('analise')

<PageHeader
  title="Product Designer Pleno"
  description="Nubank · analisado em 12 de mai. de 2026"
  tabs={[
    { value: 'analise', label: 'Análise' },
    { value: 'curriculo', label: 'Currículo' },
    { value: 'versoes', label: 'Versões', count: 3 },
  ]}
  tab={aba}
  onTabChange={setAba}
  tabsLabel="Seções do currículo"
/>
`,
      Preview: ComAbas,
    },
    {
      titulo: 'Com badge de status',
      descricao: 'O selo ao lado do título diz em que pé o currículo está.',
      disposicao: 'livre',
      codigo: `
<PageHeader
  title="Product Designer Pleno"
  description="Nubank · nota de aderência 86/100"
  badge={<Badge variant="success" dot>Pronto</Badge>}
  actions={[{ label: 'Baixar PDF', icon: DocumentDownload, variant: 'primary', onClick: baixar }]}
/>

<PageHeader
  title="Designer de Produto Sênior"
  description="iFood · nota de aderência 62/100"
  badge={<Badge variant="neutral" dot>Rascunho</Badge>}
/>
`,
      Preview: () => (
        <div className="flex w-full flex-col gap-32">
          <PageHeader
            titleAs="h2"
            title="Product Designer Pleno"
            description="Nubank · nota de aderência 86/100"
            badge={
              <Badge variant="success" dot>
                Pronto
              </Badge>
            }
            actions={[{ label: 'Baixar PDF', icon: DocumentDownload, variant: 'primary' }]}
          />
          <PageHeader
            titleAs="h2"
            title="Designer de Produto Sênior"
            description="iFood · nota de aderência 62/100"
            badge={
              <Badge variant="neutral" dot>
                Rascunho
              </Badge>
            }
          />
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'O que o bloco decide sozinho, para toda página do produto ter o mesmo topo.',
      topicos: [
        {
          titulo: 'Uma ação principal',
          texto: 'A primeira ação marcada como primary fica em destaque. Se houver outra marcada, ela é tratada como secundária: o cabeçalho nunca mostra dois botões principais.',
        },
        {
          titulo: 'O que vai para o menu',
          texto: 'Ficam à vista até duas ações secundárias (maxVisibleActions). As demais vão para o menu "Mais ações", na ordem em que foram passadas. Em cabeçalhos com menos de 640px de largura, todas as secundárias vão para o menu e só a principal continua à vista.',
        },
        {
          titulo: 'Ordem fixa',
          texto: 'Trilha, título com selo, descrição, ações e abas aparecem sempre nessa ordem. Não há prop para mudar a posição de cada parte.',
        },
        {
          titulo: 'Linha de baixo',
          texto: 'Sem abas, o cabeçalho termina em uma linha fina. Com abas, a linha é a das próprias abas, para não haver duas linhas seguidas.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Título e descrição',
      texto: 'O título é o nome da página ou do currículo. A descrição é uma linha de contexto, como a vaga e a empresa. Texto de ajuda mais longo vai no conteúdo, não no cabeçalho.',
    },
    {
      titulo: 'Texto das ações',
      texto: 'Comece pelo verbo e diga o que acontece: "Nova análise", "Baixar PDF". As ações do menu seguem a mesma regra.',
    },
    {
      titulo: 'Selo',
      texto: 'Um selo só, com o status do que a página mostra. Contagens e metadados vão na descrição.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Título da página',
      texto: 'O título é um h1 por padrão, e cada página tem um só. Quando o cabeçalho aparece dentro de outra página, como nestes exemplos, use titleAs="h2".',
    },
    {
      titulo: 'Papel de grupo',
      texto: 'As ações ficam em um grupo com o nome "Ações da página". O botão do menu tem o nome "Mais ações" e anuncia se está aberto.',
    },
    {
      titulo: 'Abas e painel',
      texto: 'As abas seguem o padrão de Tabs. O cabeçalho não desenha o painel: a página mostra o conteúdo da aba escolhida logo abaixo.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pela trilha, pelas ações e pela aba escolhida.'],
          ['Enter ou Espaço', 'Ativa a ação ou abre o menu "Mais ações".'],
          ['Seta para baixo', 'No botão do menu, abre com o foco na primeira ação.'],
          ['Setas esquerda e direita', 'Nas abas, trocam de aba.'],
          ['Esc', 'Fecha o menu e devolve o foco ao botão.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'PageHeader',
      props: [
        { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Nome da página.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de contexto embaixo do título.' },
        { nome: 'breadcrumbs', tipo: 'BreadcrumbItem[]', descricao: 'Trilha, do nível mais alto até a página atual.' },
        { nome: 'badge', tipo: 'ReactNode', descricao: 'Selo ao lado do título, de preferência um Badge.' },
        { nome: 'actions', tipo: 'PageHeaderAction[]', padrao: '[]', descricao: 'Ações da página: uma principal e as secundárias.' },
        { nome: 'maxVisibleActions', tipo: 'number', padrao: '2', descricao: 'Quantas secundárias ficam à vista antes do menu "Mais ações".' },
        { nome: 'tabs', tipo: 'TabItem[]', descricao: 'Abas embaixo do cabeçalho. O painel fica por conta da página.' },
        { nome: 'tab', tipo: 'string', descricao: 'Aba escolhida, quando controlada.' },
        { nome: 'defaultTab', tipo: 'string', descricao: 'Aba inicial, quando não controlada.' },
        { nome: 'onTabChange', tipo: '(tab: string) => void', descricao: 'Chamado ao trocar de aba.' },
        { nome: 'tabsLabel', tipo: 'string', padrao: "'Seções da página'", descricao: 'Nome do grupo de abas para leitores de tela.' },
        { nome: 'titleAs', tipo: "'h1' | 'h2'", padrao: "'h1'", descricao: 'Nível do título.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'PageHeaderAction',
      descricao: 'Cada item de actions.',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Texto do botão ou do item de menu.' },
        { nome: 'variant', tipo: "'primary' | 'secondary'", padrao: "'secondary'", descricao: 'primary marca a ação principal da página.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'onClick', tipo: '() => void', descricao: 'Chamado ao ativar a ação.' },
        { nome: 'href', tipo: 'string', descricao: 'Transforma a ação em link.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o indicador e segura o clique.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a ação.' },
      ],
    },
  ],
}

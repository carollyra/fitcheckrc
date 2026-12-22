import { useId, useRef, useState } from 'react'
import { TableOfContents, type TableOfContentsItem } from '../../components/TableOfContents'
import type { ComponenteDoc } from '../tipos'

const secoes: TableOfContentsItem[] = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'palavras-chave', label: 'Palavras-chave' },
  { id: 'experiencias', label: 'Experiências' },
  { id: 'formato', label: 'Formato' },
]

const comNiveis: TableOfContentsItem[] = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'palavras-chave', label: 'Palavras-chave' },
  { id: 'encontradas', label: 'Encontradas', level: 2 },
  { id: 'ausentes', label: 'Ausentes', level: 2 },
  { id: 'figma', label: 'Figma', level: 3 },
  { id: 'acessibilidade', label: 'Acessibilidade', level: 3 },
  { id: 'experiencias', label: 'Experiências' },
  { id: 'formato', label: 'Formato' },
]

/** Os exemplos sem rolagem só marcam o item: os ids ganham um prefixo próprio e não existem na página. */
function Indice({ itens, inicial, titulo }: { itens: TableOfContentsItem[]; inicial: string; titulo?: string }) {
  const prefixo = useId()
  const [ativo, setAtivo] = useState(inicial)
  return (
    <TableOfContents
      title={titulo}
      label="Seções da análise"
      items={itens.map((item) => ({ ...item, id: `${prefixo}-${item.id}` }))}
      activeId={`${prefixo}-${ativo}`}
      onActiveChange={(id) => setAtivo(id.slice(prefixo.length + 1))}
      className="w-[200px]"
    />
  )
}

const textos: Record<string, string[]> = {
  resumo: [
    'Seu currículo atende à maior parte do que a vaga de Product Designer Pleno no Nubank pede. A nota de aderência é 86 de 100.',
    'Os pontos abaixo mostram de onde a nota vem e o que ainda dá para ajustar antes de enviar.',
  ],
  'palavras-chave': [
    'A vaga cita Figma, Pesquisa, Métricas e Acessibilidade. As três primeiras aparecem no seu currículo, com exemplos de uso.',
    'Acessibilidade não aparece em nenhuma experiência. Se você já trabalhou com isso, vale dizer onde e como.',
  ],
  experiencias: [
    'As duas experiências mais recentes falam de produto digital e de trabalho com times de engenharia, como a vaga descreve.',
    'A mais antiga está longa e pouco ligada à vaga. Resumir abre espaço para os resultados das outras duas.',
  ],
  formato: [
    'O arquivo tem uma coluna, títulos claros e texto selecionável, o que facilita a leitura por sistemas de triagem.',
    'O currículo passa de duas páginas. Para esta vaga, uma página e meia já conta toda a história.',
  ],
}

function PorRolagem() {
  const prefixo = useId()
  const caixa = useRef<HTMLDivElement>(null)
  const itens = secoes.map((item) => ({ ...item, id: `${prefixo}-${item.id}` }))
  return (
    <div className="mx-auto flex h-[320px] w-full max-w-[640px] overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-base">
      <div
        ref={caixa}
        tabIndex={0}
        role="region"
        aria-label="Análise do currículo"
        className="ds-foco flex min-w-0 flex-1 flex-col gap-24 overflow-y-auto p-20 [outline-offset:-2px]"
      >
        {secoes.map((item) => (
          <section key={item.id} className="flex flex-col gap-8">
            <h4 id={`${prefixo}-${item.id}`} className="text-ds-corpo font-semibold text-ds-strong outline-none">
              {item.label}
            </h4>
            {textos[item.id].map((paragrafo) => (
              <p key={paragrafo} className="text-ds-legenda text-ds-default">
                {paragrafo}
              </p>
            ))}
          </section>
        ))}
      </div>
      <div className="w-144 shrink-0 border-l border-ds-hairline p-16">
        <TableOfContents title="Nesta análise" items={itens} observe scrollContainer={caixa} offset={20} />
      </div>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'table-of-contents',
  titulo: 'TableOfContents',
  descricao: 'Índice das seções de uma página, com a seção atual marcada.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Indice itens={secoes} inicial="palavras-chave" titulo="Nesta página" />,
    codigo: `
<TableOfContents
  title="Nesta página"
  defaultActiveId="palavras-chave"
  items={[
    { id: 'resumo', label: 'Resumo' },
    { id: 'palavras-chave', label: 'Palavras-chave' },
    { id: 'experiencias', label: 'Experiências' },
    { id: 'formato', label: 'Formato' },
  ]}
/>
`,
  },
  Vitrine: () => <Indice itens={secoes.slice(0, 3)} inicial="palavras-chave" />,
  instalacao: {
    principal: `import { TableOfContents } from '@/ds'`,
    granular: `import { TableOfContents } from '@/ds/components/TableOfContents'`,
  },
  uso: `
import { TableOfContents } from '@/ds'

const secoes = [
  { id: 'resumo', label: 'Resumo' },
  { id: 'palavras-chave', label: 'Palavras-chave' },
  { id: 'experiencias', label: 'Experiências' },
]

export function IndiceDaAnalise() {
  return <TableOfContents title="Nesta página" items={secoes} observe offset={80} />
}
`,
  quandoUsar: [
    'Em páginas longas com seções nomeadas, como o relatório de uma análise ou uma página de ajuda.',
    'Para mostrar em que parte da página a pessoa está enquanto ela rola.',
    'Quando as seções têm âncoras e faz sentido saltar direto para uma delas.',
  ],
  quandoNaoUsar: [
    'Para navegar entre páginas diferentes: use Sidebar.',
    'Para alternar painéis no mesmo lugar: use Tabs.',
    'Em páginas curtas, com duas ou três seções visíveis de uma vez.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Uma lista de âncoras. O item ativo ganha a marca à esquerda e aria-current.',
      codigo: `
<TableOfContents
  label="Seções da análise"
  defaultActiveId="resumo"
  items={[
    { id: 'resumo', label: 'Resumo' },
    { id: 'palavras-chave', label: 'Palavras-chave' },
    { id: 'experiencias', label: 'Experiências' },
    { id: 'formato', label: 'Formato' },
  ]}
/>
`,
      Preview: () => <Indice itens={secoes} inicial="resumo" />,
    },
    {
      titulo: 'Com níveis',
      descricao: 'level recua o item: 1 para seções, 2 para subseções e 3 para detalhes. Mais que três níveis pede outra organização da página.',
      codigo: `
<TableOfContents
  label="Seções da análise"
  defaultActiveId="ausentes"
  items={[
    { id: 'resumo', label: 'Resumo' },
    { id: 'palavras-chave', label: 'Palavras-chave' },
    { id: 'encontradas', label: 'Encontradas', level: 2 },
    { id: 'ausentes', label: 'Ausentes', level: 2 },
    { id: 'figma', label: 'Figma', level: 3 },
    { id: 'acessibilidade', label: 'Acessibilidade', level: 3 },
    { id: 'experiencias', label: 'Experiências' },
    { id: 'formato', label: 'Formato' },
  ]}
/>
`,
      Preview: () => <Indice itens={comNiveis} inicial="ausentes" />,
    },
    {
      titulo: 'Item ativo por rolagem',
      descricao: 'Com observe, o item ativo acompanha a seção que está no topo. Role o texto ou clique em um item. scrollContainer aponta a área que rola; sem ele, vale a janela.',
      disposicao: 'livre',
      codigo: `
const caixa = useRef<HTMLDivElement>(null)

<div className="flex h-[320px]">
  <div ref={caixa} tabIndex={0} role="region" aria-label="Análise do currículo" className="flex-1 overflow-y-auto">
    <h4 id="resumo">Resumo</h4>
    …
    <h4 id="palavras-chave">Palavras-chave</h4>
    …
  </div>
  <TableOfContents title="Nesta análise" items={secoes} observe scrollContainer={caixa} offset={20} />
</div>
`,
      Preview: PorRolagem,
    },
    {
      titulo: 'Com título',
      descricao: 'title aparece acima da lista e dá nome à navegação. Sem ele, o nome vem de label.',
      codigo: `<TableOfContents title="Nesta página" defaultActiveId="experiencias" items={secoes} />`,
      Preview: () => <Indice itens={secoes} inicial="experiencias" titulo="Nesta página" />,
    },
  ],
  diretrizes: [
    {
      titulo: 'Onde fica',
      texto: 'Em uma coluna lateral fixa (position: sticky), à direita do conteúdo. Em telas estreitas, esconda o índice ou leve-o para o topo da página.',
    },
    {
      titulo: 'Rótulos',
      texto: 'Use o mesmo texto do título da seção. Se ele for longo, encurte no índice, mas mantenha as primeiras palavras.',
    },
    {
      titulo: 'Cabeçalho fixo',
      texto: 'Se a página tem um cabeçalho preso no topo, passe a altura dele em offset. O salto para a seção e a troca do item ativo descontam esse espaço.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome da navegação',
      texto: 'O índice é um nav. Com title, o título nomeia a navegação por aria-labelledby. Sem title, o nome é label, que por padrão é "Nesta página".',
    },
    {
      titulo: 'Item atual',
      texto: 'O link da seção atual leva aria-current="location", o valor indicado para uma posição dentro da página. A marca visual não é o único sinal: o item ativo também muda de peso e de cor.',
    },
    {
      titulo: 'Foco depois do salto',
      texto: 'Ao ativar um item, a página rola até a seção e o foco vai para o título dela, para o leitor de tela seguir a leitura dali. O título recebe tabindex="-1" se ainda não tiver.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelos links do índice, na ordem.'],
          ['Enter', 'Rola até a seção, marca o item e leva o foco ao título dela.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, a rolagem até a seção é imediata e a marca troca de item sem deslizar.',
    },
  ],
  api: [
    {
      nome: 'TableOfContents',
      props: [
        { nome: 'items', tipo: 'TableOfContentsItem[]', obrigatoria: true, descricao: 'Itens do índice, na ordem da página.' },
        { nome: 'title', tipo: 'ReactNode', descricao: 'Título acima da lista. Também nomeia a navegação.' },
        { nome: 'activeId', tipo: 'string', descricao: 'Item ativo, no modo controlado.' },
        { nome: 'defaultActiveId', tipo: 'string', descricao: 'Item ativo inicial, no modo não controlado.' },
        { nome: 'onActiveChange', tipo: '(id: string) => void', descricao: 'Chamado quando o item ativo muda, por clique ou por rolagem.' },
        { nome: 'observe', tipo: 'boolean', padrao: 'false', descricao: 'Acompanha a rolagem e ativa o item da seção no topo.' },
        { nome: 'scrollContainer', tipo: 'RefObject<HTMLElement>', descricao: 'Elemento que rola. Sem ele, vale a janela.' },
        { nome: 'offset', tipo: 'number', padrao: '16', descricao: 'Distância do topo, em px, que conta como começo da seção.' },
        { nome: 'updateHash', tipo: 'boolean', padrao: 'false', descricao: 'Escreve a âncora na barra de endereço ao clicar.' },
        { nome: 'label', tipo: 'string', padrao: "'Nesta página'", descricao: 'Nome da navegação quando não há title.' },
      ],
    },
    {
      nome: 'TableOfContentsItem',
      descricao: 'Formato de cada item de items.',
      props: [
        { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'id do título na página. O link aponta para #id.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Texto do link.' },
        { nome: 'level', tipo: '1 | 2 | 3', padrao: '1', descricao: 'Nível na hierarquia, que define o recuo.' },
      ],
    },
  ],
}

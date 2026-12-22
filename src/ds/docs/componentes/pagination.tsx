import { useState } from 'react'
import { Pagination } from '../../components/Pagination'
import type { ComponenteDoc } from '../tipos'

function Completa() {
  const [pagina, setPagina] = useState(2)
  const [porPagina, setPorPagina] = useState(10)
  return (
    <Pagination
      label="Páginas do histórico"
      totalItems={48}
      pageSize={porPagina}
      pageSizeOptions={[10, 20, 50]}
      onPageSizeChange={setPorPagina}
      page={pagina}
      onPageChange={setPagina}
    />
  )
}

function TotalDesconhecido() {
  const [pagina, setPagina] = useState(1)
  /* O servidor só diz se há mais resultados; aqui a lista acaba na página 5. */
  return <Pagination label="Páginas das vagas salvas" page={pagina} onPageChange={setPagina} hasNext={pagina < 5} />
}

function ItensPorPagina() {
  const [porPagina, setPorPagina] = useState(20)
  return (
    <Pagination
      label="Páginas dos currículos"
      variant="simple"
      totalItems={132}
      pageSize={porPagina}
      pageSizeOptions={[10, 20, 50]}
      onPageSizeChange={setPorPagina}
    />
  )
}

export const doc: ComponenteDoc = {
  slug: 'pagination',
  titulo: 'Pagination',
  descricao: 'Divide uma lista longa em páginas e leva de uma a outra.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => <Pagination label="Páginas do histórico" count={12} defaultPage={3} />,
    codigo: `<Pagination label="Páginas do histórico" count={12} defaultPage={3} />`,
  },
  Vitrine: () => <Pagination label="Páginas" variant="simple" count={12} defaultPage={3} size="sm" />,
  instalacao: {
    principal: `import { Pagination } from '@/ds'`,
    granular: `import { Pagination } from '@/ds/components/Pagination'`,
  },
  uso: `
import { Pagination } from '@/ds'

export function PaginasDoHistorico({ total, pagina, aoMudar }) {
  return <Pagination label="Páginas do histórico" totalItems={total} pageSize={10} page={pagina} onPageChange={aoMudar} />
}
`,
  quandoUsar: [
    'Para listas e tabelas longas, como o histórico de análises.',
    'Quando a pessoa precisa saber onde está e voltar a uma página específica.',
    'Quando o servidor entrega os dados em páginas.',
  ],
  quandoNaoUsar: [
    'Para listas curtas, que cabem em uma tela: mostre tudo.',
    'Para feeds em que a posição não importa: um botão "Carregar mais" serve melhor.',
    'Para etapas de um fluxo: use Progress em passos.',
  ],
  exemplos: [
    {
      titulo: 'Completa',
      descricao: 'Com totalItems, o componente calcula as páginas e mostra a faixa de itens. O seletor de itens por página volta para a primeira página ao mudar.',
      disposicao: 'livre',
      codigo: `
const [pagina, setPagina] = useState(2)
const [porPagina, setPorPagina] = useState(10)

<Pagination
  label="Páginas do histórico"
  totalItems={48}
  pageSize={porPagina}
  pageSizeOptions={[10, 20, 50]}
  onPageSizeChange={setPorPagina}
  page={pagina}
  onPageChange={setPagina}
/>
`,
      Preview: Completa,
    },
    {
      titulo: 'Simples (anterior/próxima)',
      descricao: 'Só as setas e o resumo. Em telas estreitas, a versão com números já se mostra assim.',
      codigo: `<Pagination label="Páginas do histórico" variant="simple" count={12} defaultPage={3} />`,
      Preview: () => <Pagination label="Páginas do histórico" variant="simple" count={12} defaultPage={3} />,
    },
    {
      titulo: 'Total desconhecido',
      descricao: 'Sem count nem totalItems, não há números. hasNext diz se a próxima página existe; aqui a lista acaba na página 5.',
      codigo: `
const [pagina, setPagina] = useState(1)

<Pagination label="Páginas das vagas salvas" page={pagina} onPageChange={setPagina} hasNext={pagina < 5} />
`,
      Preview: TotalDesconhecido,
    },
    {
      titulo: 'Estado no meio',
      descricao: 'Longe das pontas, a primeira e a última página continuam à mão e as reticências marcam os saltos.',
      codigo: `<Pagination label="Páginas do histórico" count={12} defaultPage={6} />`,
      Preview: () => <Pagination label="Páginas do histórico" count={12} defaultPage={6} />,
    },
    {
      titulo: 'Sem resultados',
      descricao: 'Com zero itens, os controles ficam indisponíveis e a faixa dá lugar ao texto de vazio.',
      disposicao: 'livre',
      codigo: `<Pagination label="Páginas da busca" totalItems={0} />`,
      Preview: () => <Pagination label="Páginas da busca" totalItems={0} />,
    },
    {
      titulo: 'Campo de página',
      descricao: 'Para pular direto. Enter ou sair do campo confirma; um número fora do intervalo é ajustado para a página válida mais próxima.',
      codigo: `<Pagination label="Páginas do histórico" variant="input" count={24} defaultPage={7} />`,
      Preview: () => <Pagination label="Páginas do histórico" variant="input" count={24} defaultPage={7} />,
    },
    {
      titulo: 'Dataset grande (reticências)',
      descricao: 'A quantidade de botões não muda com o total. siblings define quantas páginas aparecem de cada lado da atual.',
      codigo: `<Pagination label="Páginas das vagas" count={480} defaultPage={237} siblings={2} />`,
      Preview: () => <Pagination label="Páginas das vagas" count={480} defaultPage={237} siblings={2} />,
    },
    {
      titulo: 'Seletor de itens por página',
      descricao: 'pageSizeOptions liga o seletor. Ele combina com qualquer variante; aqui, com a simples.',
      disposicao: 'livre',
      codigo: `
const [porPagina, setPorPagina] = useState(20)

<Pagination
  label="Páginas dos currículos"
  variant="simple"
  totalItems={132}
  pageSize={porPagina}
  pageSizeOptions={[10, 20, 50]}
  onPageSizeChange={setPorPagina}
/>
`,
      Preview: ItensPorPagina,
    },
    {
      titulo: 'Seletor de página em menu',
      descricao: 'As páginas em uma lista suspensa. Ocupa pouco espaço e ainda permite pular.',
      codigo: `<Pagination label="Páginas do histórico" variant="select" count={12} defaultPage={4} />`,
      Preview: () => <Pagination label="Páginas do histórico" variant="select" count={12} defaultPage={4} />,
    },
    {
      titulo: 'Internacionalização',
      descricao: 'labels troca todos os textos, visíveis e de leitor de tela. Passe só os que mudam.',
      disposicao: 'livre',
      codigo: `
<Pagination
  totalItems={48}
  pageSize={10}
  pageSizeOptions={[10, 20, 50]}
  defaultPage={2}
  labels={{
    navigation: 'History pages',
    previous: 'Previous page',
    next: 'Next page',
    page: (page) => \`Page \${page}\`,
    pageOf: (page, total) => (total === undefined ? \`Page \${page}\` : \`Page \${page} of \${total}\`),
    of: (total) => \`of \${total}\`,
    range: (from, to, total) => \`\${from}–\${to} of \${total}\`,
    empty: 'No results',
    perPage: 'Items per page',
    perPageOption: (size) => \`\${size} per page\`,
    goToPage: 'Go to page',
  }}
/>
`,
      Preview: () => (
        <div lang="en" className="w-full">
          <Pagination
            totalItems={48}
            pageSize={10}
            pageSizeOptions={[10, 20, 50]}
            defaultPage={2}
            labels={{
              navigation: 'History pages',
              previous: 'Previous page',
              next: 'Next page',
              page: (pagina) => `Page ${pagina}`,
              pageOf: (pagina, total) => (total === undefined ? `Page ${pagina}` : `Page ${pagina} of ${total}`),
              of: (total) => `of ${total}`,
              range: (de, ate, total) => `${de}–${ate} of ${total}`,
              empty: 'No results',
              perPage: 'Items per page',
              perPageOption: (tamanho) => `${tamanho} per page`,
              goToPage: 'Go to page',
            }}
          />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Onde fica',
      texto: 'Embaixo da lista ou da tabela que ela controla, alinhada à direita ou ocupando a largura toda quando traz a faixa de itens.',
    },
    {
      titulo: 'Qual variante',
      lista: [
        'numbers: o padrão, quando o total é conhecido e há espaço.',
        'simple: em cartões, colunas estreitas e quando só importa avançar e voltar.',
        'input: para muitos resultados, quando a pessoa sabe a página que quer.',
        'select: quando falta espaço para os números, mas pular páginas ainda é útil.',
      ],
    },
    {
      titulo: 'Depois de trocar de página',
      texto: 'Leve o foco ou a rolagem para o começo da lista. A paginação não faz isso sozinha, porque não conhece a lista.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo da navegação',
      texto: 'O componente é um nav. Dê um nome com label quando a tela tiver mais de uma navegação: "Páginas do histórico". Sem ele, o nome é "Paginação".',
    },
    {
      titulo: 'Página atual',
      texto: 'O botão da página atual leva aria-current="page". A cada troca, uma região viva anuncia "Página 3 de 12" sem mover o foco.',
    },
    {
      titulo: 'Controles indisponíveis',
      texto: 'Anterior na primeira página e próxima na última usam aria-disabled: continuam no caminho do Tab e são anunciados como indisponíveis.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa por anterior, cada página e próxima.'],
          ['Enter / Espaço', 'Vai para a página do botão em foco.'],
          ['Enter (no campo)', 'Confirma a página digitada.'],
          ['Esc (no campo)', 'Desfaz o que foi digitado.'],
          ['Seta para cima / baixo', 'Nos seletores, abre a lista e anda pelas opções.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Pagination',
      props: [
        { nome: 'count', tipo: 'number', descricao: 'Total de páginas. Sem count nem totalItems, o total é desconhecido.' },
        { nome: 'totalItems', tipo: 'number', descricao: 'Total de itens. Calcula as páginas e mostra a faixa de itens.' },
        { nome: 'pageSize', tipo: 'number', padrao: '10', descricao: 'Itens por página, usado com totalItems.' },
        { nome: 'pageSizeOptions', tipo: 'number[]', descricao: 'Opções do seletor de itens por página. Com elas, o seletor aparece.' },
        { nome: 'onPageSizeChange', tipo: '(pageSize: number) => void', descricao: 'Chamado ao escolher outro tamanho. A página volta para 1.' },
        { nome: 'page', tipo: 'number', descricao: 'Página atual, no modo controlado.' },
        { nome: 'defaultPage', tipo: 'number', padrao: '1', descricao: 'Página inicial, no modo não controlado.' },
        { nome: 'onPageChange', tipo: '(page: number) => void', descricao: 'Chamado quando a página muda.' },
        { nome: 'hasNext', tipo: 'boolean', padrao: 'true', descricao: 'Com total desconhecido, diz se há próxima página.' },
        { nome: 'variant', tipo: "'numbers' | 'simple' | 'input' | 'select'", padrao: "'numbers'", descricao: 'O que fica entre anterior e próxima.' },
        { nome: 'siblings', tipo: 'number', padrao: '1', descricao: 'Páginas visíveis de cada lado da atual.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura dos controles: 32, 40 ou 48px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia todos os controles.' },
        { nome: 'labels', tipo: 'Partial<PaginationLabels>', descricao: 'Textos do componente, para tradução.' },
        { nome: 'label', tipo: 'string', padrao: "'Paginação'", descricao: 'Nome da navegação para leitores de tela.' },
        { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Obsoleto: o mesmo que variant="simple".' },
      ],
    },
    {
      nome: 'PaginationLabels',
      descricao: 'Formato da prop labels.',
      props: [
        { nome: 'navigation', tipo: 'string', padrao: "'Paginação'", descricao: 'Nome da navegação.' },
        { nome: 'previous', tipo: 'string', padrao: "'Página anterior'", descricao: 'Nome do botão anterior.' },
        { nome: 'next', tipo: 'string', padrao: "'Próxima página'", descricao: 'Nome do botão próxima.' },
        { nome: 'page', tipo: '(page: number) => string', descricao: 'Nome de cada botão de número e de cada opção do menu.' },
        { nome: 'pageOf', tipo: '(page: number, total?: number) => string', descricao: 'Anúncio da página atual.' },
        { nome: 'of', tipo: '(total: number) => string', descricao: 'Complemento visível do resumo: "de 12".' },
        { nome: 'range', tipo: '(from: number, to: number, total: number) => string', descricao: 'Faixa de itens.' },
        { nome: 'empty', tipo: 'string', padrao: "'Nenhum resultado'", descricao: 'Texto quando não há itens.' },
        { nome: 'perPage', tipo: 'string', padrao: "'Itens por página'", descricao: 'Nome do seletor de itens por página.' },
        { nome: 'perPageOption', tipo: '(size: number) => string', descricao: 'Texto de cada opção do seletor.' },
        { nome: 'goToPage', tipo: 'string', padrao: "'Ir para a página'", descricao: 'Nome do campo e do menu de página.' },
      ],
    },
  ],
}

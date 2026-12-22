import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { ListaCurriculos, type CurriculoDaLista, type ListaCurriculosProps } from '../../patterns/ListaCurriculos'
import type { ComponenteDoc } from '../tipos'

const CURRICULOS: CurriculoDaLista[] = [
  { id: 'cv-0427', role: 'Product Designer Pleno', company: 'Nubank', score: 86, date: '2026-05-12', status: 'pronto' },
  { id: 'cv-0426', role: 'Product Designer Pleno', company: 'iFood', score: 78, date: '2026-05-10', status: 'enviado' },
  { id: 'cv-0425', role: 'UX Designer', company: 'Mercado Livre', score: 62, date: '2026-05-08', status: 'rascunho' },
  { id: 'cv-0424', role: 'Designer de Produto Sênior', company: 'QuintoAndar', score: 41, date: '2026-05-05', status: 'rascunho' },
  { id: 'cv-0423', role: 'UX Designer', company: 'Stone', score: 71, date: '2026-04-29', status: 'pronto' },
  { id: 'cv-0422', role: 'Product Designer Pleno', company: 'PicPay', score: 83, date: '2026-04-27', status: 'enviado' },
  { id: 'cv-0421', role: 'UX Researcher', company: 'Itaú', score: 55, date: '2026-04-22', status: 'rascunho' },
  { id: 'cv-0420', role: 'Designer de Produto Sênior', company: 'Loft', score: 47, date: '2026-04-18', status: 'rascunho' },
  { id: 'cv-0419', role: 'UX Researcher', company: 'Globo', score: 68, date: '2026-04-15', status: 'pronto' },
  { id: 'cv-0418', role: 'Product Designer Pleno', company: 'Creditas', score: 90, date: '2026-04-11', status: 'enviado' },
  { id: 'cv-0417', role: 'UX Designer', company: 'Magalu', score: 74, date: '2026-04-06', status: 'pronto' },
  { id: 'cv-0416', role: 'Designer de Produto Sênior', company: 'Wildlife', score: 38, date: '2026-04-02', status: 'rascunho' },
]

const aviso = 'min-h-20 text-ds-legenda text-ds-subtle'

function Demo({ inicial = CURRICULOS, ...resto }: { inicial?: CurriculoDaLista[] } & Partial<ListaCurriculosProps>) {
  const [itens, setItens] = useState(inicial)
  const [resultado, setResultado] = useState('')
  const nome = (id: string) => {
    const item = itens.find((outro) => outro.id === id)
    return item ? `${item.role} · ${item.company}` : id
  }
  const quantos = (ids: string[]) => `${ids.length} ${ids.length === 1 ? 'currículo' : 'currículos'}`

  return (
    <div className="flex w-full flex-col gap-12">
      <ListaCurriculos
        items={itens}
        onView={(id) => setResultado(`Abrindo ${nome(id)}.`)}
        onEdit={(id) => setResultado(`Editando ${nome(id)}.`)}
        onDuplicate={(id) => {
          const original = itens.find((item) => item.id === id)
          if (!original) return
          setItens([{ ...original, id: `${id}-copia-${itens.length}`, status: 'rascunho' }, ...itens])
          setResultado(`${nome(id)} duplicado como rascunho.`)
        }}
        onDownload={(id) => setResultado(`PDF de ${nome(id)} baixado.`)}
        onDelete={(id) => {
          setResultado(`${nome(id)} excluído.`)
          setItens(itens.filter((item) => item.id !== id))
        }}
        onDownloadMany={(ids) => setResultado(`PDF de ${quantos(ids)} baixado.`)}
        onDeleteMany={(ids) => {
          setItens(itens.filter((item) => !ids.includes(item.id)))
          setResultado(`${quantos(ids)} ${ids.length === 1 ? 'excluído' : 'excluídos'}.`)
        }}
        onCreate={() => {
          setItens(CURRICULOS.slice(0, 3))
          setResultado('Nova análise iniciada.')
        }}
        {...resto}
      />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'lista-de-curriculos',
  titulo: 'Lista de currículos',
  descricao: 'A tabela de currículos com busca, filtros, ordenação, seleção em massa, ações por linha e paginação.',
  grupo: 'Blocos',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    disposicao: 'livre',
    Preview: () => <Demo />,
    codigo: `
<ListaCurriculos
  items={curriculos}
  onView={ver}
  onEdit={editar}
  onDuplicate={duplicar}
  onDownload={baixar}
  onDelete={excluir}
  onDownloadMany={baixarVarios}
  onDeleteMany={excluirVarios}
  onCreate={novaAnalise}
/>
`,
  },
  Vitrine: () => (
    <div className="flex w-[260px] flex-col rounded-ds-md border border-ds-hairline bg-ds-base text-ds-legenda">
      {CURRICULOS.slice(0, 3).map((item, indice) => (
        <div key={item.id} className={indice > 0 ? 'flex items-center gap-8 border-t border-ds-hairline px-12 py-8' : 'flex items-center gap-8 px-12 py-8'}>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate font-medium text-ds-strong">{item.role}</span>
            <span className="truncate text-ds-pequeno text-ds-subtle">{item.company}</span>
          </span>
          <Badge variant={item.score >= 75 ? 'success' : item.score >= 50 ? 'warning' : 'danger'}>{item.score}</Badge>
        </div>
      ))}
    </div>
  ),
  instalacao: {
    principal: `import { ListaCurriculos } from '@/ds'`,
    granular: `import { ListaCurriculos } from '@/ds/patterns/ListaCurriculos'`,
  },
  uso: `
import { ListaCurriculos, type CurriculoDaLista } from '@/ds'

const curriculos: CurriculoDaLista[] = [
  { id: 'cv-0427', role: 'Product Designer Pleno', company: 'Nubank', score: 86, date: '2026-05-12', status: 'pronto' },
  { id: 'cv-0425', role: 'UX Designer', company: 'Mercado Livre', score: 62, date: '2026-05-08', status: 'rascunho' },
]

export function Curriculos() {
  return (
    <ListaCurriculos
      items={curriculos}
      onView={(id) => navegar(\`/curriculos/\${id}\`)}
      onDelete={(id) => pedirExclusao(id)}
      onCreate={novaAnalise}
    />
  )
}
`,
  quandoUsar: [
    'Na página de currículos e no histórico de análises de quem tem conta.',
    'Quando a pessoa precisa achar um currículo pela vaga, pela nota ou pela data.',
    'Quando há ações que valem para vários currículos de uma vez, como baixar ou excluir.',
  ],
  quandoNaoUsar: [
    'Para mostrar uma análise só, com palavras-chave e pontos a melhorar: use Card de análise.',
    'Para uma tabela de outro assunto: monte com Table, Toolbar e Pagination.',
    'Para listas curtas, de até cinco itens, dentro de um card: uma lista simples resolve.',
  ],
  exemplos: [
    {
      titulo: 'Completa',
      descricao: 'Busque por "nubank", filtre por nota, clique em um cabeçalho para ordenar e abra o menu de uma linha.',
      disposicao: 'livre',
      codigo: `
<ListaCurriculos
  items={curriculos}
  pageSize={5}
  onView={ver}
  onEdit={editar}
  onDuplicate={duplicar}
  onDownload={baixar}
  onDelete={excluir}
  onDownloadMany={baixarVarios}
  onDeleteMany={excluirVarios}
/>
`,
      Preview: () => <Demo />,
    },
    {
      titulo: 'Vazia',
      descricao: 'Sem nenhum currículo, a barra de filtros some e o estado vazio aponta o próximo passo.',
      disposicao: 'livre',
      codigo: `<ListaCurriculos items={[]} onCreate={novaAnalise} />`,
      Preview: () => <Demo inicial={[]} />,
    },
    {
      titulo: 'Sem resultados',
      descricao: 'Há currículos, mas nenhum passa no filtro. A barra continua no lugar e o estado oferece limpar os filtros.',
      disposicao: 'livre',
      codigo: `<ListaCurriculos items={curriculos} defaultQuery="Engenheira de dados" />`,
      Preview: () => <Demo defaultQuery="Engenheira de dados" />,
    },
    {
      titulo: 'Carregando (skeleton)',
      descricao: 'As linhas entram em esqueleto, com a mesma altura das linhas reais, e os filtros ficam parados.',
      disposicao: 'livre',
      codigo: `<ListaCurriculos items={[]} loading />`,
      Preview: () => <ListaCurriculos items={[]} loading />,
    },
    {
      titulo: 'Com seleção em massa',
      descricao: 'Com uma linha marcada, aparece a barra de ações em massa. A caixa do cabeçalho marca a página inteira.',
      disposicao: 'livre',
      codigo: `
<ListaCurriculos
  items={curriculos}
  defaultSelected={['cv-0427', 'cv-0425']}
  onDownloadMany={baixarVarios}
  onDeleteMany={excluirVarios}
/>
`,
      Preview: () => <Demo defaultSelected={['cv-0427', 'cv-0425']} />,
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'Os dados e as ações vêm de quem usa. O estado da lista é do bloco, e estas são as decisões que ele toma sozinho.',
      topicos: [
        {
          titulo: 'Busca e filtros',
          texto: 'A busca procura no cargo e na empresa, sem diferenciar acentos nem maiúsculas. Os filtros se somam: um currículo só aparece se passar em todos. As opções de vaga saem dos próprios currículos.',
        },
        {
          titulo: 'Faixas de nota',
          texto: 'As faixas são as mesmas do Meter e do Card de análise, para a cor da nota significar a mesma coisa em todo o produto.',
          tabela: {
            colunas: ['Faixa', 'Nota', 'Cor'],
            linhas: [
              ['Alta', '75 a 100', 'Sucesso'],
              ['Média', '50 a 74', 'Alerta'],
              ['Baixa', '0 a 49', 'Erro'],
            ],
          },
        },
        {
          titulo: 'Ordenação',
          texto: 'A lista abre da análise mais recente para a mais antiga. O primeiro clique em Nota ou Data ordena do maior para o menor; em Vaga, de A a Z. O segundo clique inverte.',
        },
        {
          titulo: 'Volta para a primeira página',
          texto: 'Mudar a busca, um filtro ou a ordem leva a lista de volta para a página 1, porque o conteúdo de cada página mudou.',
        },
        {
          titulo: 'Seleção',
          texto: 'A caixa do cabeçalho marca e desmarca só as linhas da página à vista. A seleção acompanha a troca de página, mas só vale para o que está dentro do filtro: um currículo marcado que saiu do filtro não entra na ação em massa. Depois de uma ação em massa, a seleção é limpa.',
        },
        {
          titulo: 'Vazio e sem resultados',
          texto: 'Sem nenhum currículo, o bloco mostra o estado vazio com "Nova análise" e esconde os filtros. Com currículos e nenhum resultado, os filtros ficam e o estado oferece "Limpar filtros".',
        },
        {
          titulo: 'Excluir',
          texto: 'O bloco não exclui nada: ele avisa por onDelete e onDeleteMany. A confirmação fica com quem usa, com o bloco Excluir currículo.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Colunas',
      texto: 'Vaga, Nota, Data e Status, nessa ordem. A vaga dá nome à linha, com a empresa embaixo. Em telas estreitas a tabela rola de lado dentro da moldura, sem rolar a página.',
    },
    {
      titulo: 'Nota',
      texto: 'O número vem em um selo com a cor da faixa e o nome da faixa ao lado, para a cor não ser a única pista.',
    },
    {
      titulo: 'Ação destrutiva',
      texto: 'Excluir é o último item do menu, separado dos outros por uma linha e em vermelho. Na barra de ações em massa, é o último botão.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nomes das linhas',
      texto: 'A célula da vaga é o cabeçalho da linha. A caixa de seleção e o botão do menu levam o nome da vaga e da empresa: "Selecionar Product Designer Pleno · Nubank", "Ações de Product Designer Pleno · Nubank".',
    },
    {
      titulo: 'Ordenação anunciada',
      texto: 'Os cabeçalhos ordenáveis são botões e a coluna leva aria-sort com a direção atual.',
    },
    {
      titulo: 'Região viva',
      texto: 'O total de currículos, o total selecionado e o aviso de que nada foi encontrado são anunciados sem tirar o foco de onde ele está. Enquanto carrega, o bloco marca aria-busy.',
    },
    {
      titulo: 'Barra de filtros',
      texto: 'A busca e os filtros formam uma barra de ferramentas: uma parada do Tab, com as setas andando entre os controles. Cada controle tem nome próprio, como "Filtrar por nota".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Entra na barra de filtros, depois passa pelos cabeçalhos, caixas, menus e paginação.'],
          ['Setas esquerda e direita', 'Na barra de filtros, andam entre a busca e os filtros.'],
          ['Enter ou Espaço', 'Ordena pela coluna, marca a caixa ou abre o menu da linha.'],
          ['Setas para cima e para baixo', 'No menu da linha, andam entre as ações.'],
          ['Esc', 'Fecha o menu ou o calendário e devolve o foco a quem abriu.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'ListaCurriculos',
      props: [
        { nome: 'items', tipo: 'CurriculoDaLista[]', obrigatoria: true, descricao: 'Os currículos da lista.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Mostra as linhas em esqueleto e segura os filtros.' },
        { nome: 'pageSize', tipo: 'number', padrao: '5', descricao: 'Linhas por página.' },
        { nome: 'selectable', tipo: 'boolean', padrao: 'true', descricao: 'Liga a coluna de seleção e a barra de ações em massa.' },
        { nome: 'defaultQuery', tipo: 'string', padrao: "''", descricao: 'Texto inicial da busca.' },
        { nome: 'defaultScoreRange', tipo: "'todas' | 'alta' | 'media' | 'baixa'", padrao: "'todas'", descricao: 'Faixa de nota escolhida ao abrir.' },
        { nome: 'defaultSelected', tipo: 'string[]', padrao: '[]', descricao: 'Ids marcados ao abrir.' },
        { nome: 'onView', tipo: '(id: string) => void', descricao: 'Ação "Ver" do menu da linha.' },
        { nome: 'onEdit', tipo: '(id: string) => void', descricao: 'Ação "Editar".' },
        { nome: 'onDuplicate', tipo: '(id: string) => void', descricao: 'Ação "Duplicar".' },
        { nome: 'onDownload', tipo: '(id: string) => void', descricao: 'Ação "Baixar PDF".' },
        { nome: 'onDelete', tipo: '(id: string) => void', descricao: 'Ação "Excluir". O bloco só avisa: a confirmação é de quem usa.' },
        { nome: 'onDownloadMany', tipo: '(ids: string[]) => void', descricao: 'Baixar PDF dos selecionados.' },
        { nome: 'onDeleteMany', tipo: '(ids: string[]) => void', descricao: 'Excluir os selecionados.' },
        { nome: 'onCreate', tipo: '() => void', descricao: 'Ação "Nova análise" do estado vazio.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'CurriculoDaLista',
      descricao: 'Cada item de items. Sem um handler, a ação correspondente aparece desabilitada no menu.',
      props: [
        { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador do currículo.' },
        { nome: 'role', tipo: 'string', obrigatoria: true, descricao: 'Cargo da vaga.' },
        { nome: 'company', tipo: 'string', obrigatoria: true, descricao: 'Empresa da vaga.' },
        { nome: 'score', tipo: 'number', obrigatoria: true, descricao: 'Nota de aderência, de 0 a 100.' },
        { nome: 'date', tipo: 'string', obrigatoria: true, descricao: 'Dia da última análise, no formato AAAA-MM-DD.' },
        { nome: 'status', tipo: "'rascunho' | 'pronto' | 'enviado'", obrigatoria: true, descricao: 'Em que pé o currículo está.' },
      ],
    },
  ],
}

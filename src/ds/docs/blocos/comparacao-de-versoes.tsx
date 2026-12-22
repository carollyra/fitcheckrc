import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { ComparacaoVersoes, type ComparacaoVersoesProps, type VersaoCurriculo } from '../../patterns/ComparacaoVersoes'
import type { ComponenteDoc } from '../tipos'

const VERSOES: VersaoCurriculo[] = [
  {
    id: 'v1',
    label: 'v1',
    score: 62,
    date: '5 de mai.',
    lines: [
      { id: 'resumo', section: 'Resumo', text: 'Product Designer com 5 anos de experiência em produtos digitais, atuando em times multidisciplinares.' },
      { id: 'exp-1', section: 'Experiência', text: 'Redesenhei o fluxo de pagamento do aplicativo.' },
      { id: 'exp-2', section: 'Experiência', text: 'Criei componentes para o time de produto.' },
      { id: 'competencias', section: 'Competências', text: 'Figma, prototipação, pesquisa com usuários.' },
    ],
  },
  {
    id: 'v2',
    label: 'v2',
    score: 74,
    date: '8 de mai.',
    lines: [
      { id: 'resumo', section: 'Resumo', text: 'Product Designer com 5 anos de experiência em produtos digitais.' },
      { id: 'exp-1', section: 'Experiência', text: 'Conduzi entrevistas com clientes e redesenhei o fluxo de pagamento do aplicativo.' },
      { id: 'exp-2', section: 'Experiência', text: 'Criei componentes para o time de produto.' },
      { id: 'competencias', section: 'Competências', text: 'Figma, prototipação, pesquisa com usuários.' },
    ],
  },
  {
    id: 'v3',
    label: 'v3',
    score: 86,
    date: '12 de mai.',
    lines: [
      { id: 'resumo', section: 'Resumo', text: 'Product Designer com 5 anos de experiência em produtos digitais.' },
      { id: 'exp-1', section: 'Experiência', text: 'Conduzi entrevistas com clientes e redesenhei o fluxo de pagamento do aplicativo.' },
      { id: 'exp-2', section: 'Experiência', text: 'Criei componentes do design system e acompanhei as métricas de adoção com o time de produto.' },
      { id: 'competencias', section: 'Competências', text: 'Figma, prototipação, pesquisa com usuários, design system, métricas.' },
      { id: 'acessibilidade', section: 'Experiência', text: 'Revisei o contraste e a navegação por teclado do aplicativo, seguindo a WCAG.' },
    ],
  },
]

const aviso = 'min-h-20 text-ds-legenda text-ds-subtle'
const esperar = (ms: number) => new Promise<void>((resolver) => window.setTimeout(resolver, ms))

function Demo(props: Partial<ComparacaoVersoesProps>) {
  const [atual, setAtual] = useState('v3')
  const [restaurando, setRestaurando] = useState<string>()
  const [resultado, setResultado] = useState('')

  const restaurar = async (id: string) => {
    setRestaurando(id)
    await esperar(1200)
    setRestaurando(undefined)
    setAtual(id)
    setResultado(`O currículo voltou para a ${id}.`)
  }

  return (
    <div className="flex w-full flex-col gap-12">
      <ComparacaoVersoes versions={VERSOES} currentVersion={atual} restoring={restaurando} onRestore={restaurar} {...props} />
      <p aria-live="polite" className={aviso}>
        {resultado}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'comparacao-de-versoes',
  titulo: 'Comparação de versões',
  descricao: 'Duas versões do currículo lado a lado: a nota de cada uma, as linhas que mudaram e a ação de restaurar.',
  grupo: 'Blocos',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    disposicao: 'livre',
    Preview: () => <Demo defaultLeft="v1" defaultRight="v3" />,
    codigo: `
<ComparacaoVersoes
  versions={versoes}
  defaultLeft="v1"
  defaultRight="v3"
  currentVersion="v3"
  onRestore={restaurar}
/>
`,
  },
  Vitrine: () => (
    <div className="flex w-[260px] items-center justify-between gap-8 rounded-ds-md border border-ds-hairline bg-ds-base p-12 text-ds-legenda">
      <span className="flex flex-col gap-2">
        <span className="font-medium text-ds-strong">v1</span>
        <span className="text-ds-subtle">62 de 100</span>
      </span>
      <Badge variant="success">+24 pontos</Badge>
      <span className="flex flex-col gap-2 text-right">
        <span className="font-medium text-ds-strong">v3</span>
        <span className="text-ds-subtle">86 de 100</span>
      </span>
    </div>
  ),
  instalacao: {
    principal: `import { ComparacaoVersoes } from '@/ds'`,
    granular: `import { ComparacaoVersoes } from '@/ds/patterns/ComparacaoVersoes'`,
  },
  uso: `
import { ComparacaoVersoes, type VersaoCurriculo } from '@/ds'

const versoes: VersaoCurriculo[] = [
  {
    id: 'v1',
    label: 'v1',
    score: 62,
    date: '5 de mai.',
    lines: [{ id: 'resumo', section: 'Resumo', text: 'Product Designer com 5 anos de experiência em produtos digitais, atuando em times multidisciplinares.' }],
  },
  {
    id: 'v2',
    label: 'v2',
    score: 74,
    date: '8 de mai.',
    lines: [{ id: 'resumo', section: 'Resumo', text: 'Product Designer com 5 anos de experiência em produtos digitais.' }],
  },
]

export function Versoes() {
  return <ComparacaoVersoes versions={versoes} currentVersion="v2" onRestore={(id) => restaurar(id)} />
}
`,
  quandoUsar: [
    'Na aba de versões de um currículo, para ver o que mudou entre dois ajustes.',
    'Antes de restaurar uma versão antiga, para a pessoa saber o que volta e o que perde.',
    'Para mostrar quanto a nota subiu depois dos ajustes.',
  ],
  quandoNaoUsar: [
    'Para aceitar ou recusar uma única troca de texto: use o Diff de texto, ou o Painel de chat de edição.',
    'Para comparar currículos de vagas diferentes: as linhas não se correspondem.',
    'Com uma versão só: o bloco mostra um estado vazio, mas a aba nem precisa existir.',
  ],
  exemplos: [
    {
      titulo: 'Lado a lado',
      descricao: 'Troque a versão de cada lado. As linhas iguais aparecem inteiras e as que mudaram, com o antes e o depois.',
      disposicao: 'livre',
      codigo: `
<ComparacaoVersoes
  versions={versoes}
  defaultLeft="v2"
  defaultRight="v3"
  currentVersion="v3"
  onRestore={restaurar}
/>
`,
      Preview: () => <Demo />,
    },
    {
      titulo: 'Só o que mudou',
      descricao: 'As linhas iguais saem e, dentro de cada linha, os trechos iguais mais longos encolhem para reticências.',
      disposicao: 'livre',
      codigo: `
<ComparacaoVersoes
  versions={versoes}
  defaultLeft="v1"
  defaultRight="v3"
  defaultOnlyChanges
  currentVersion="v3"
  onRestore={restaurar}
/>
`,
      Preview: () => <Demo defaultLeft="v1" defaultRight="v3" defaultOnlyChanges />,
    },
    {
      titulo: 'Empilhado no celular',
      descricao: 'Com menos de 560px de largura, as duas versões e o antes e o depois de cada linha passam a ficar um embaixo do outro. O bloco olha a própria largura, não a da janela.',
      codigo: `
<div className="w-full max-w-[360px]">
  <ComparacaoVersoes versions={versoes} defaultOnlyChanges currentVersion="v3" onRestore={restaurar} />
</div>
`,
      Preview: () => (
        <div className="w-full max-w-[360px]">
          <Demo defaultOnlyChanges />
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Regra de negócio',
      descricao: 'O que o bloco decide sozinho a partir das versões recebidas.',
      topicos: [
        {
          titulo: 'O que abre',
          texto: 'Sem defaultLeft e defaultRight, o bloco abre com a penúltima versão à esquerda e a última à direita: a pergunta mais comum é "o que mudou no último ajuste?".',
        },
        {
          titulo: 'Nunca a mesma versão dos dois lados',
          texto: 'Escolher de um lado a versão que já está no outro troca as duas de lugar, em vez de comparar uma versão com ela mesma.',
        },
        {
          titulo: 'Como as linhas se correspondem',
          texto: 'As linhas são pareadas pelo id, não pela posição. A ordem é a da versão da direita. Linha que só existe em uma das versões aparece com o selo "Só na v3" ou "Só na v1".',
        },
        {
          titulo: 'Diferença de nota',
          texto: 'O selo mostra quantos pontos a versão da direita tem a mais ou a menos que a da esquerda. Com notas iguais, o selo não aparece.',
        },
        {
          titulo: 'Restaurar',
          texto: 'A versão em uso (currentVersion, ou a última) mostra o selo "Versão atual" no lugar do botão. O bloco não restaura nada: ele avisa por onRestore. Com restoring, o botão da versão gira e o do outro lado fica parado.',
        },
        {
          titulo: 'Só o que mudou',
          texto: 'A caixa esconde as linhas iguais e encolhe os trechos iguais dentro das linhas que mudaram. Se nada mudou, o bloco diz que as duas versões são iguais.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Nome das versões',
      texto: 'Use nomes curtos e na ordem em que foram salvas: v1, v2, v3. A data entra em date e aparece no seletor.',
    },
    {
      titulo: 'Seção de cada linha',
      texto: 'Informe section para a pessoa saber de onde é a linha: Resumo, Experiência, Competências.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Cada seletor tem nome próprio: "Versão da esquerda" e "Versão da direita". O medidor de cada lado é lido como "Nota da v3, 86 de 100".',
    },
    {
      titulo: 'Mudanças em texto',
      texto: 'Em cada linha alterada, o leitor de tela ouve "Removido:" e "Adicionado:" antes dos trechos. As linhas iguais são anunciadas como "Igual nas duas versões".',
    },
    {
      titulo: 'Região viva',
      texto: 'O resumo ("3 linhas mudaram entre v1 e v3, +24 pontos") é anunciado quando a pessoa troca de versão.',
    },
    {
      titulo: 'Botões com contexto',
      texto: 'O botão de restaurar leva o nome da versão: "Restaurar esta versão: v2". Em carregamento, usa aria-busy.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelos seletores, pelos botões de restaurar e pela caixa "Só o que mudou".'],
          ['Enter ou Espaço', 'Abre o seletor, restaura a versão ou marca a caixa.'],
          ['Setas para cima e para baixo', 'No seletor aberto, andam entre as versões.'],
          ['Esc', 'Fecha o seletor sem trocar de versão.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'ComparacaoVersoes',
      props: [
        { nome: 'versions', tipo: 'VersaoCurriculo[]', obrigatoria: true, descricao: 'As versões, da mais antiga para a mais nova.' },
        { nome: 'defaultLeft', tipo: 'string', descricao: 'Id da versão do lado esquerdo. Sem ele, a penúltima.' },
        { nome: 'defaultRight', tipo: 'string', descricao: 'Id da versão do lado direito. Sem ele, a última.' },
        { nome: 'currentVersion', tipo: 'string', descricao: 'Id da versão em uso. Sem ele, a última.' },
        { nome: 'onRestore', tipo: '(id: string) => void', descricao: 'Restaura a versão. Sem ele, os botões não aparecem.' },
        { nome: 'restoring', tipo: 'string', descricao: 'Id da versão sendo restaurada.' },
        { nome: 'onlyChanges', tipo: 'boolean', descricao: 'Esconde as linhas iguais, quando controlado.' },
        { nome: 'defaultOnlyChanges', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial de "Só o que mudou".' },
        { nome: 'onOnlyChangesChange', tipo: '(onlyChanges: boolean) => void', descricao: 'Chamado ao marcar ou desmarcar a caixa.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'VersaoCurriculo',
      descricao: 'Cada item de versions.',
      props: [
        { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador da versão.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome curto: "v1".' },
        { nome: 'score', tipo: 'number', obrigatoria: true, descricao: 'Nota de aderência, de 0 a 100.' },
        { nome: 'date', tipo: 'string', descricao: 'Quando foi salva, já formatado.' },
        { nome: 'lines', tipo: '{ id: string; section?: string; text: string }[]', obrigatoria: true, descricao: 'Linhas do currículo. O id liga a mesma linha entre versões.' },
      ],
    },
  ],
}

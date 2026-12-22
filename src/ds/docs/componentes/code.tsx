import { useState } from 'react'
import { Button } from '../../components/Button'
import { Code } from '../../components/Code'
import type { ComponenteDoc } from '../tipos'

const TSX = `
import { ScoreRing } from '@/ds'

// Nota de aderência do currículo à vaga
export function Nota({ valor }: { valor: number }) {
  return <ScoreRing value={valor} max={100} label="Aderência" />
}
`

const CSS = `
/* Trecho reescrito pelo Fitcheck */
.trecho-reescrito {
  color: var(--ds-strong);
  padding: 2px 4px;
  background-image: linear-gradient(transparent 55%, var(--ds-marca-texto) 55%);
}
`

const JSON_ANALISE = `
{
  "codigo": "FC-2026-0427",
  "vaga": "Product Designer Pleno · Nubank",
  "aderencia": 86,
  "palavras": ["Figma", "Pesquisa", "Métricas", "Acessibilidade"],
  "ajustada": true
}
`

const BASH = `
# Instala as dependências e sobe o servidor local
npm install
npm run dev -- --port 5173
echo "Design system em $URL_LOCAL/design-system"
`

const LONGA = `
const resumo = 'Treinei a equipe nova e reorganizei o atendimento a partir das dúvidas mais comuns dos clientes.'
const palavras = ['Figma', 'Pesquisa', 'Métricas', 'Acessibilidade']
`

function QuebraOuRolagem() {
  const [modo, setModo] = useState<'rolagem' | 'quebra'>('rolagem')
  return (
    <div className="flex w-full max-w-[520px] flex-col items-start gap-12">
      <div role="group" aria-label="Linhas longas" className="flex gap-8">
        <Button size="sm" variant={modo === 'rolagem' ? 'secondary' : 'tertiary'} aria-pressed={modo === 'rolagem'} onClick={() => setModo('rolagem')}>
          Rolagem
        </Button>
        <Button size="sm" variant={modo === 'quebra' ? 'secondary' : 'tertiary'} aria-pressed={modo === 'quebra'} onClick={() => setModo('quebra')}>
          Quebra de linha
        </Button>
      </div>
      <Code code={LONGA} wrap={modo === 'quebra'} showLineNumbers />
    </div>
  )
}

const largura = 'w-full max-w-[520px]'

export const doc: ComponenteDoc = {
  slug: 'code',
  titulo: 'Code',
  descricao: 'Mostra código com realce de sintaxe, dentro de uma frase ou em bloco.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <div className={largura}>
        <Code code={TSX} filename="Nota.tsx" copyable />
      </div>
    ),
    codigo: `<Code code={codigo} lang="tsx" filename="Nota.tsx" copyable />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[250px]">
      <Code code={`<ScoreRing value={86} />\n<Badge>Figma</Badge>`} />
    </div>
  ),
  instalacao: {
    principal: `import { Code } from '@/ds'`,
    granular: `import { Code } from '@/ds/components/Code'`,
  },
  uso: `
import { Code } from '@/ds'

const exemplo = \`
npm install
npm run dev
\`

export function Instalar() {
  return <Code code={exemplo} lang="bash" copyable />
}
`,
  quandoUsar: [
    'Para mostrar um trecho de código, um comando ou uma resposta em JSON que a pessoa vai ler ou copiar.',
    'Para citar o nome de uma prop, de um arquivo ou de um comando no meio de uma frase, com inline.',
  ],
  quandoNaoUsar: [
    'Para um valor único que só precisa ser copiado, como o código da análise: use ClipboardText.',
    'Para uma tecla ou atalho: use Kbd.',
    'Para comparar o antes e o depois de um texto: use Diff de texto.',
  ],
  exemplos: [
    {
      titulo: 'Inline',
      descricao: 'Dentro de uma frase, o código herda o tamanho do texto. Sem lang, sai sem realce; com lang, ganha as cores.',
      codigo: `
<p>
  Passe a nota em <Code inline code="value" /> e o total em <Code inline code="max" />.
  Para instalar, rode <Code inline lang="bash" code="npm install" />.
</p>
`,
      Preview: () => (
        <p className="max-w-[440px] text-ds-legenda text-ds-default">
          Passe a nota em <Code inline code="value" /> e o total em <Code inline code="max" />. Para instalar, rode{' '}
          <Code inline lang="bash" code="npm install" />.
        </p>
      ),
    },
    {
      titulo: 'Bloco',
      descricao: 'Quatro linguagens: tsx (padrão), css, json e bash. O realce usa só as cores de texto de status e de link, então acompanha o tema.',
      disposicao: 'livre',
      codigo: `
<Code code={componente} lang="tsx" />
<Code code={estilo} lang="css" />
<Code code={analise} lang="json" />
<Code code={comandos} lang="bash" />
`,
      Preview: () => (
        <div className="grid gap-16 @tela-md:grid-cols-2">
          <Code code={TSX} lang="tsx" />
          <Code code={CSS} lang="css" />
          <Code code={JSON_ANALISE} lang="json" />
          <Code code={BASH} lang="bash" />
        </div>
      ),
    },
    {
      titulo: 'Com números de linha',
      descricao: 'Os números ficam fora da seleção: copiar o código com o mouse não os leva junto.',
      codigo: `<Code code={analise} lang="json" showLineNumbers />`,
      Preview: () => (
        <div className={largura}>
          <Code code={JSON_ANALISE} lang="json" showLineNumbers />
        </div>
      ),
    },
    {
      titulo: 'Linhas destacadas',
      descricao: 'Chama atenção para as linhas de que o texto ao redor fala. As linhas contam a partir de 1.',
      codigo: `<Code code={analise} lang="json" showLineNumbers highlightLines={[4, 5]} />`,
      Preview: () => (
        <div className={largura}>
          <Code code={JSON_ANALISE} lang="json" showLineNumbers highlightLines={[4, 5]} />
        </div>
      ),
    },
    {
      titulo: 'Com botão de copiar',
      descricao: 'O botão copia o código inteiro, sem os números de linha. O ícone vira um visto e a cópia é anunciada.',
      codigo: `<Code code={comandos} lang="bash" copyable />`,
      Preview: () => (
        <div className={largura}>
          <Code code={BASH} lang="bash" copyable />
        </div>
      ),
    },
    {
      titulo: 'Com título de arquivo',
      descricao: 'O nome do arquivo entra numa faixa acima do código. Com copyable, o botão de copiar vai para essa faixa.',
      codigo: `<Code code={estilo} lang="css" filename="src/estilos/trecho.css" copyable />`,
      Preview: () => (
        <div className={largura}>
          <Code code={CSS} lang="css" filename="src/estilos/trecho.css" copyable />
        </div>
      ),
    },
    {
      titulo: 'Quebra de linha x rolagem',
      descricao: 'Por padrão, a linha longa rola para o lado e a indentação fica intacta. Com wrap, a linha quebra e nada fica escondido.',
      codigo: `
<Code code={codigo} showLineNumbers />
<Code code={codigo} showLineNumbers wrap />
`,
      Preview: QuebraOuRolagem,
    },
  ],
  secoes: [
    {
      titulo: 'Cores do realce',
      descricao: 'Não há paleta própria de sintaxe. Cada papel do código usa um token de texto que já existe.',
      topicos: [
        {
          titulo: 'Papéis e tokens',
          tabela: {
            colunas: ['Papel', 'Token', 'Exemplos'],
            linhas: [
              ['Comentário', 'text-ds-subtle', '// nota, /* bloco */, # comentário'],
              ['Texto', 'text-ds-sucesso-texto', '"Figma", valores de texto no JSON'],
              ['Tag, seletor e comando', 'text-ds-link', '<ScoreRing, .trecho, npm'],
              ['Palavra reservada', 'text-ds-erro-texto', 'import, const, @media, true'],
              ['Atributo, propriedade e variável', 'text-ds-info-texto', 'value=, color:, "chave":, $URL'],
              ['Número e opção', 'text-ds-alerta-texto', '86, 2px, --port'],
            ],
          },
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Rolagem ou quebra',
      texto: 'Use a rolagem quando a indentação importa (código de verdade). Use a quebra para comandos e textos longos, em que perder o fim da linha atrapalha mais.',
    },
    {
      titulo: 'Destaque com explicação',
      texto: 'A linha destacada é só visual. Diga no texto ao redor o que há nela, para quem não vê a cor.',
    },
    {
      titulo: 'Trechos curtos',
      texto: 'O realce é feito por regras simples, pensadas para exemplos de documentação. Para arquivos inteiros, mostre só o trecho que importa.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Região com nome',
      texto: 'O bloco é um grupo com nome: o do arquivo, o de aria-label ou "Código em" mais a linguagem. O código em linha usa o elemento code, sem papel extra.',
    },
    {
      titulo: 'Rolagem pelo teclado',
      texto: 'Quando o bloco rola para o lado, ele entra no caminho do Tab para as setas moverem a rolagem. Com wrap não há rolagem, e o bloco sai do caminho do Tab.',
    },
    {
      titulo: 'Botão de copiar',
      texto: 'Chama-se "Copiar código". Depois do clique, uma região viva (role="status") anuncia "Código copiado".',
    },
    {
      titulo: 'Cor não é a única pista',
      texto: 'O realce ajuda a leitura, mas o código continua completo e legível sem cor. As cores do realce passam de 4,5:1 sobre o fundo do bloco nos dois temas.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao botão de copiar e ao bloco, quando ele rola.'],
          ['Seta para a esquerda ou direita', 'Rola o bloco em foco para o lado.'],
          ['Enter ou Espaço', 'No botão, copia o código.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Code',
      props: [
        { nome: 'code', tipo: 'string', obrigatoria: true, descricao: 'O código. Espaços no começo e no fim são descartados.' },
        { nome: 'lang', tipo: "'tsx' | 'css' | 'json' | 'bash'", padrao: "'tsx'", descricao: 'Linguagem do realce. Em linha, sem lang, o trecho sai sem realce.' },
        { nome: 'inline', tipo: 'boolean', padrao: 'false', descricao: 'Trecho dentro de uma frase, em vez de bloco.' },
        { nome: 'showLineNumbers', tipo: 'boolean', padrao: 'false', descricao: 'Numera as linhas.' },
        { nome: 'highlightLines', tipo: 'number[]', descricao: 'Linhas com fundo de destaque, a partir de 1.' },
        { nome: 'copyable', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o botão de copiar.' },
        { nome: 'filename', tipo: 'string', descricao: 'Nome do arquivo, numa faixa acima do código.' },
        { nome: 'wrap', tipo: 'boolean', padrao: 'false', descricao: 'Quebra as linhas longas em vez de rolar.' },
        { nome: 'aria-label', tipo: 'string', descricao: 'Nome do bloco para leitores de tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}

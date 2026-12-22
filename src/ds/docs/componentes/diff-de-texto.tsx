import { ArrowRotateLeft } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { DiffTexto } from '../../components/DiffTexto'
import type { ComponenteDoc } from '../tipos'

const ANTES = 'Atendimento ao cliente · Loja Centauro'
const DEPOIS = 'Treinei a equipe nova e reorganizei o atendimento a partir das dúvidas mais comuns dos clientes.'

const RESUMO_ANTES =
  'Designer de produto com experiência em Figma e pesquisa com usuários. Trabalhei em times de produto digital por cinco anos e gosto de resolver problemas.'
const RESUMO_DEPOIS =
  'Designer de produto com experiência em Figma e pesquisa com usuários. Trabalhei em times de produto digital por cinco anos, com foco em métricas e acessibilidade.'

const largura = 'w-full max-w-[640px]'

type Decisao = 'pendente' | 'aceita' | 'recusada'

function ComAcoes() {
  const [decisao, setDecisao] = useState<Decisao>('pendente')
  if (decisao !== 'pendente') {
    return (
      <div className={`${largura} flex flex-col items-start gap-12 rounded-ds-lg border border-ds-hairline bg-ds-base p-16`}>
        <p role="status" className="text-ds-legenda text-ds-strong">
          {decisao === 'aceita' ? `Mudança aceita. A linha agora diz: “${DEPOIS}”` : `Mudança recusada. A linha continua: “${ANTES}”`}
        </p>
        <Button size="sm" variant="tertiary" leftIcon={ArrowRotateLeft} onClick={() => setDecisao('pendente')}>
          Desfazer
        </Button>
      </div>
    )
  }
  return <DiffTexto className={largura} before={ANTES} after={DEPOIS} showCount onAccept={() => setDecisao('aceita')} onReject={() => setDecisao('recusada')} />
}

export const doc: ComponenteDoc = {
  slug: 'diff-de-texto',
  titulo: 'Diff de texto',
  descricao: 'Mostra o antes e o depois de uma linha do currículo, palavra por palavra.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <DiffTexto className={largura} before={ANTES} after={DEPOIS} animated />,
    codigo: `
<DiffTexto
  before="Atendimento ao cliente · Loja Centauro"
  after="Treinei a equipe nova e reorganizei o atendimento a partir das dúvidas mais comuns dos clientes."
  animated
/>
`,
  },
  Vitrine: () => <DiffTexto className="max-w-[250px]" mode="inline" before="Atendimento ao cliente" after="Reorganizei o atendimento ao cliente" />,
  instalacao: {
    principal: `import { DiffTexto } from '@/ds'`,
    granular: `import { DiffTexto } from '@/ds/components/DiffTexto'`,
  },
  uso: `
import { DiffTexto } from '@/ds'

export function Sugestao() {
  return (
    <DiffTexto
      before="Atendimento ao cliente · Loja Centauro"
      after="Treinei a equipe nova e reorganizei o atendimento a partir das dúvidas mais comuns dos clientes."
      onAccept={aceitar}
      onReject={recusar}
    />
  )
}
`,
  quandoUsar: [
    'Para propor a reescrita de uma linha do currículo e deixar a pessoa ver exatamente o que muda.',
    'Para pedir uma decisão sobre a mudança: aceitar ou recusar.',
    'Para revisar um parágrafo em que só algumas palavras mudaram, mostrando só o que mudou.',
  ],
  quandoNaoUsar: [
    'Para comparar dois currículos inteiros: use o bloco de comparação de currículos.',
    'Para mostrar código antes e depois: use Code em dois blocos.',
    'Para só destacar o trecho novo, sem mostrar o que saiu: use o marca-texto (ChatHighlight ou a classe ds-marca-texto).',
  ],
  exemplos: [
    {
      titulo: 'Lado a lado',
      descricao: 'O padrão. Antes à esquerda, depois à direita. Quando o componente tem menos de 480px, os painéis empilham.',
      codigo: `<DiffTexto before={antes} after={depois} />`,
      Preview: () => <DiffTexto className={largura} before={ANTES} after={DEPOIS} />,
    },
    {
      titulo: 'Em linha',
      descricao: 'Um texto só: o que sai aparece riscado e o que entra, com o marca-texto. Bom para espaços estreitos.',
      codigo: `<DiffTexto mode="inline" before={antes} after={depois} />`,
      Preview: () => <DiffTexto className="w-full max-w-[440px]" mode="inline" before={ANTES} after={DEPOIS} />,
    },
    {
      titulo: 'Só o que mudou',
      descricao: 'Em textos longos, os trechos iguais encolhem para reticências e sobram duas palavras de contexto de cada lado da mudança.',
      codigo: `<DiffTexto mode="inline" onlyChanges before={resumoAntes} after={resumoDepois} />`,
      Preview: () => <DiffTexto className="w-full max-w-[440px]" mode="inline" onlyChanges before={RESUMO_ANTES} after={RESUMO_DEPOIS} />,
    },
    {
      titulo: 'Com contagem de mudanças',
      descricao: 'Uma faixa no topo diz quantas palavras saem e quantas entram.',
      codigo: `<DiffTexto showCount before={antes} after={depois} />`,
      Preview: () => <DiffTexto className={largura} showCount before={ANTES} after={DEPOIS} />,
    },
    {
      titulo: 'Com ações aceitar/recusar',
      descricao: 'Com onAccept ou onReject, o rodapé de ações aparece. O que acontece depois da decisão fica por conta da tela.',
      codigo: `
<DiffTexto
  before={antes}
  after={depois}
  showCount
  onAccept={() => setDecisao('aceita')}
  onReject={() => setDecisao('recusada')}
/>
`,
      Preview: ComAcoes,
    },
  ],
  secoes: [
    {
      titulo: 'Como a comparação funciona',
      topicos: [
        {
          titulo: 'Palavra por palavra',
          texto: [
            'O texto é separado nos espaços e comparado pela maior sequência de palavras em comum. Uma palavra só conta como igual se for idêntica, incluindo maiúsculas e pontuação colada.',
            'Por isso "Atendimento" e "atendimento" aparecem como uma saída e uma entrada. Para uma linha de currículo isso é o esperado: a pessoa vê a frase nova inteira.',
          ],
        },
        {
          titulo: 'Tons do trecho novo',
          texto: 'O padrão é o marca-texto mostarda, o mesmo sinal de trecho reescrito do resto do produto. Com tone="success" o trecho novo sai em verde, para contextos de revisão que não são do currículo.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Uma linha por vez',
      texto: 'O componente foi pensado para uma linha ou um parágrafo curto. Para várias linhas, use um diff por linha, cada um com a sua decisão.',
    },
    {
      titulo: 'Qual modo usar',
      texto: 'Lado a lado quando há largura e a frase muda bastante. Em linha quando poucas palavras mudam ou o espaço é estreito, como dentro do painel de conversa.',
    },
    {
      titulo: 'Rótulos dos painéis',
      texto: 'Troque "Antes" e "Depois" quando houver nomes mais claros para o contexto, como "No currículo" e "Sugestão".',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel de grupo',
      texto: 'O componente é um grupo chamado "Alteração sugerida". Com vários diffs na tela, passe aria-label para diferenciar: "Alteração na linha 2 da experiência".',
    },
    {
      titulo: 'O que saiu e o que entrou',
      texto: 'As palavras removidas usam o elemento del e as novas, ins. Cada trecho começa com um texto só para leitor de tela, "Removido:" ou "Adicionado:", porque o risco e a cor não são anunciados.',
    },
    {
      titulo: 'Trechos encolhidos',
      texto: 'Em onlyChanges, as reticências são lidas como "trecho sem mudança".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco a Recusar e depois a Aceitar.'],
          ['Enter ou Espaço', 'Ativa o botão em foco.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com animated, o risco se desenha sobre o que sai e as palavras novas entram em sequência. Com a preferência por menos movimento, tudo aparece pronto.',
    },
  ],
  api: [
    {
      nome: 'DiffTexto',
      props: [
        { nome: 'before', tipo: 'string', obrigatoria: true, descricao: 'Linha original.' },
        { nome: 'after', tipo: 'string', obrigatoria: true, descricao: 'Linha sugerida.' },
        { nome: 'mode', tipo: "'lado-a-lado' | 'empilhado' | 'inline'", padrao: "'lado-a-lado'", descricao: 'Dois painéis lado a lado, dois painéis empilhados ou um texto só.' },
        { nome: 'tone', tipo: "'destaque' | 'success'", padrao: "'destaque'", descricao: 'Realce das palavras novas: marca-texto mostarda ou verde.' },
        { nome: 'onlyChanges', tipo: 'boolean', padrao: 'false', descricao: 'Encolhe os trechos iguais longos para reticências.' },
        { nome: 'showCount', tipo: 'boolean', padrao: 'false', descricao: 'Faixa com o número de palavras removidas e adicionadas.' },
        { nome: 'animated', tipo: 'boolean', padrao: 'false', descricao: 'Desenha o risco e traz as palavras novas em sequência.' },
        { nome: 'labels', tipo: '{ before: string; after: string }', padrao: "{ before: 'Antes', after: 'Depois' }", descricao: 'Rótulos dos painéis.' },
        { nome: 'onAccept', tipo: '() => void', descricao: 'Mostra o botão de aceitar e é chamado no clique.' },
        { nome: 'onReject', tipo: '() => void', descricao: 'Mostra o botão de recusar e é chamado no clique.' },
        { nome: 'acceptLabel', tipo: 'string', padrao: "'Aceitar'", descricao: 'Texto do botão de aceitar.' },
        { nome: 'rejectLabel', tipo: 'string', padrao: "'Recusar'", descricao: 'Texto do botão de recusar.' },
        { nome: 'aria-label', tipo: 'string', padrao: "'Alteração sugerida'", descricao: 'Nome do grupo para leitores de tela.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
  ],
}

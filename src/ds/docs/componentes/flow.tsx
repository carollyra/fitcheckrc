import { ArrowRight, Briefcase, Refresh2 } from 'iconsax-react'
import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Flow, type FlowNodeStatus, type FlowOrientation } from '../../components/Flow'
import { Icon } from '../../components/Icon'
import { ScoreRing } from '../../components/ScoreRing'
import { SegmentedControl } from '../../components/SegmentedControl'
import type { ComponenteDoc } from '../tipos'

function Principal() {
  return (
    <Flow.Root label="Como a análise acontece">
      <Flow.Node>Vaga</Flow.Node>
      <Flow.Parallel>
        <Flow.Node>Palavras-chave</Flow.Node>
        <Flow.Node>Experiências</Flow.Node>
        <Flow.Node>Formato</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>Nota</Flow.Node>
      <Flow.Node>Ajuste</Flow.Node>
    </Flow.Root>
  )
}

function Ramificacoes() {
  const [direcao, setDirecao] = useState<FlowOrientation>('horizontal')
  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-24">
      <SegmentedControl
        aria-label="Direção do fluxo"
        size="sm"
        value={direcao}
        onValueChange={(nova) => setDirecao(nova as FlowOrientation)}
        options={[
          { value: 'horizontal', label: 'Horizontal' },
          { value: 'vertical', label: 'Vertical' },
        ]}
      />
      <Flow.Root orientation={direcao} label="Análise com ramos paralelos">
        <Flow.Node>Vaga</Flow.Node>
        <Flow.Parallel label="Critérios analisados ao mesmo tempo">
          <Flow.Node>Palavras-chave</Flow.Node>
          <Flow.List label="Experiências">
            <Flow.Node>Experiências</Flow.Node>
            <Flow.Node>Resultados</Flow.Node>
          </Flow.List>
          <Flow.Node>Formato</Flow.Node>
        </Flow.Parallel>
        <Flow.Node>Nota</Flow.Node>
      </Flow.Root>
    </div>
  )
}

const etapas = ['Lendo a vaga', 'Comparando os três critérios', 'Calculando a nota', 'Sugerindo ajustes', 'Análise concluída']

function ComEstado() {
  const [passo, setPasso] = useState(1)
  const estado = (posicao: number): FlowNodeStatus => (passo > posicao ? 'done' : passo === posicao ? 'active' : 'pending')
  const fim = passo >= etapas.length - 1
  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-24">
      <Flow.Root label="Andamento da análise">
        <Flow.Node status={estado(0)}>Vaga</Flow.Node>
        <Flow.Parallel>
          <Flow.Node status={estado(1)}>Palavras-chave</Flow.Node>
          <Flow.Node status={estado(1)}>Experiências</Flow.Node>
          <Flow.Node status={estado(1)}>Formato</Flow.Node>
        </Flow.Parallel>
        <Flow.Node status={estado(2)}>Nota</Flow.Node>
        <Flow.Node status={estado(3)}>Ajuste</Flow.Node>
      </Flow.Root>
      <div className="flex flex-wrap items-center justify-center gap-12">
        <p role="status" className="text-ds-legenda text-ds-subtle">
          {etapas[passo]}
        </p>
        {fim ? (
          <Button variant="tertiary" size="sm" leftIcon={Refresh2} onClick={() => setPasso(0)}>
            Recomeçar
          </Button>
        ) : (
          <Button variant="tertiary" size="sm" rightIcon={ArrowRight} onClick={() => setPasso((atual) => atual + 1)}>
            Avançar etapa
          </Button>
        )}
      </div>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'flow',
  titulo: 'Flow',
  descricao: 'Diagrama de etapas ligadas por linhas, com ramos paralelos, na horizontal ou na vertical.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela'],
  principal: {
    Preview: Principal,
    codigo: `
<Flow.Root label="Como a análise acontece">
  <Flow.Node>Vaga</Flow.Node>
  <Flow.Parallel>
    <Flow.Node>Palavras-chave</Flow.Node>
    <Flow.Node>Experiências</Flow.Node>
    <Flow.Node>Formato</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Nota</Flow.Node>
  <Flow.Node>Ajuste</Flow.Node>
</Flow.Root>
`,
  },
  Vitrine: () => (
    <Flow.Root label="Fluxo da análise">
      <Flow.Node>Vaga</Flow.Node>
      <Flow.Parallel>
        <Flow.Node>Palavras</Flow.Node>
        <Flow.Node>Formato</Flow.Node>
      </Flow.Parallel>
      <Flow.Node>Nota</Flow.Node>
    </Flow.Root>
  ),
  instalacao: {
    principal: `import { Flow } from '@/ds'`,
    granular: `import { Flow } from '@/ds/components/Flow'`,
  },
  uso: `
import { Flow } from '@/ds'

export function ComoFunciona() {
  return (
    <Flow.Root label="Como a análise acontece">
      <Flow.Node>Vaga</Flow.Node>
      <Flow.Node>Nota</Flow.Node>
      <Flow.Node>Ajuste</Flow.Node>
    </Flow.Root>
  )
}
`,
  quandoUsar: [
    'Para explicar um processo com etapas em ordem, como o caminho da vaga até o ajuste do currículo.',
    'Quando parte das etapas acontece ao mesmo tempo e isso precisa ficar visível.',
    'Para mostrar em que etapa uma análise está, com os estados dos nós.',
  ],
  quandoNaoUsar: [
    'Para o andamento de um formulário em passos: use Progress com steps.',
    'Para navegar entre telas: use Tabs ou Breadcrumbs.',
    'Para grafos livres, com voltas e cruzamentos: o Flow só desenha fluxos que andam em uma direção.',
  ],
  exemplos: [
    {
      titulo: 'Horizontal',
      descricao: 'A direção padrão: cada nó liga no seguinte, da esquerda para a direita. Se não couber, o diagrama rola de lado.',
      codigo: `
<Flow.Root label="Do currículo ao ajuste">
  <Flow.Node>Currículo</Flow.Node>
  <Flow.Node>Vaga</Flow.Node>
  <Flow.Node>Nota</Flow.Node>
  <Flow.Node>Ajuste</Flow.Node>
</Flow.Root>
`,
      Preview: () => (
        <Flow.Root label="Do currículo ao ajuste">
          <Flow.Node>Currículo</Flow.Node>
          <Flow.Node>Vaga</Flow.Node>
          <Flow.Node>Nota</Flow.Node>
          <Flow.Node>Ajuste</Flow.Node>
        </Flow.Root>
      ),
    },
    {
      titulo: 'Vertical',
      descricao: 'De cima para baixo. Cabe melhor em colunas estreitas e no celular.',
      codigo: `
<Flow.Root orientation="vertical" label="Do currículo ao ajuste">
  <Flow.Node>Currículo</Flow.Node>
  <Flow.Node>Vaga</Flow.Node>
  <Flow.Node>Nota</Flow.Node>
  <Flow.Node>Ajuste</Flow.Node>
</Flow.Root>
`,
      Preview: () => (
        <Flow.Root orientation="vertical" label="Do currículo ao ajuste">
          <Flow.Node>Currículo</Flow.Node>
          <Flow.Node>Vaga</Flow.Node>
          <Flow.Node>Nota</Flow.Node>
          <Flow.Node>Ajuste</Flow.Node>
        </Flow.Root>
      ),
    },
    {
      titulo: 'Ramificações paralelas',
      descricao:
        'Flow.Parallel abre ramos: o nó anterior liga em todos e todos ligam no seguinte. Flow.List cria um ramo com mais de uma etapa. Troque a direção para ver as ligações se refazerem.',
      codigo: `
<Flow.Root orientation={direcao} label="Análise com ramos paralelos">
  <Flow.Node>Vaga</Flow.Node>
  <Flow.Parallel label="Critérios analisados ao mesmo tempo">
    <Flow.Node>Palavras-chave</Flow.Node>
    <Flow.List label="Experiências">
      <Flow.Node>Experiências</Flow.Node>
      <Flow.Node>Resultados</Flow.Node>
    </Flow.List>
    <Flow.Node>Formato</Flow.Node>
  </Flow.Parallel>
  <Flow.Node>Nota</Flow.Node>
</Flow.Root>
`,
      Preview: Ramificacoes,
    },
    {
      titulo: 'Nós customizados',
      descricao: 'Com bare, o nó perde a moldura e o conteúdo vira o nó inteiro. As ligações continuam saindo do meio das bordas dele.',
      codigo: `
<Flow.Root label="Da vaga à nota">
  <Flow.Node bare>
    <div className="flex items-center gap-10 rounded-ds-md border border-ds-hairline bg-ds-base p-12">
      <Icon icon={Briefcase} size={20} />
      <div>
        <p className="text-ds-legenda font-medium text-ds-strong">Product Designer Pleno</p>
        <p className="text-ds-pequeno text-ds-subtle">Nubank</p>
      </div>
    </div>
  </Flow.Node>
  <Flow.Node bare>
    <div className="flex flex-wrap gap-6 rounded-ds-md border border-ds-hairline bg-ds-base p-12">
      <Badge variant="success">Figma</Badge>
      <Badge variant="success">Pesquisa</Badge>
      <Badge variant="warning">Métricas</Badge>
      <Badge variant="danger">Acessibilidade</Badge>
    </div>
  </Flow.Node>
  <Flow.Node bare>
    <ScoreRing value={86} size="md" aria-label="Nota de aderência" />
  </Flow.Node>
</Flow.Root>
`,
      Preview: () => (
        <Flow.Root label="Da vaga à nota">
          <Flow.Node bare>
            <div className="flex items-center gap-10 rounded-ds-md border border-ds-hairline bg-ds-base p-12 text-ds-subtle">
              <Icon icon={Briefcase} size={20} />
              <div className="text-left">
                <p className="text-ds-legenda font-medium text-ds-strong">Product Designer Pleno</p>
                <p className="text-ds-pequeno text-ds-subtle">Nubank</p>
              </div>
            </div>
          </Flow.Node>
          <Flow.Node bare>
            <div className="flex max-w-[190px] flex-wrap gap-6 rounded-ds-md border border-ds-hairline bg-ds-base p-12">
              <Badge variant="success">Figma</Badge>
              <Badge variant="success">Pesquisa</Badge>
              <Badge variant="warning">Métricas</Badge>
              <Badge variant="danger">Acessibilidade</Badge>
            </div>
          </Flow.Node>
          <Flow.Node bare>
            <ScoreRing value={86} size="md" aria-label="Nota de aderência" />
          </Flow.Node>
        </Flow.Root>
      ),
    },
    {
      titulo: 'Com estado',
      descricao: 'Cada nó pode estar pendente, ativo ou concluído. A ligação entre dois nós já percorridos fica mais escura. Avance para ver o fluxo andar.',
      codigo: `
const [passo, setPasso] = useState(1)
const estado = (posicao: number) => (passo > posicao ? 'done' : passo === posicao ? 'active' : 'pending')

<Flow.Root label="Andamento da análise">
  <Flow.Node status={estado(0)}>Vaga</Flow.Node>
  <Flow.Parallel>
    <Flow.Node status={estado(1)}>Palavras-chave</Flow.Node>
    <Flow.Node status={estado(1)}>Experiências</Flow.Node>
    <Flow.Node status={estado(1)}>Formato</Flow.Node>
  </Flow.Parallel>
  <Flow.Node status={estado(2)}>Nota</Flow.Node>
  <Flow.Node status={estado(3)}>Ajuste</Flow.Node>
</Flow.Root>
`,
      Preview: ComEstado,
    },
  ],
  secoes: [
    {
      titulo: 'Como as ligações são desenhadas',
      topicos: [
        {
          titulo: 'Estrutura',
          lista: [
            'Flow.Root e Flow.List são sequências: cada item liga no seguinte.',
            'Flow.Parallel é um conjunto de ramos: quem vem antes liga em todos, e todos ligam em quem vem depois.',
            'As peças podem ser aninhadas: uma lista dentro de um paralelo, um paralelo dentro de uma lista.',
          ],
        },
        {
          titulo: 'Redimensionamento',
          texto:
            'As linhas ficam em um SVG por trás dos nós. Um ResizeObserver acompanha o diagrama e cada nó: quando a largura muda, um texto quebra de linha ou a fonte termina de carregar, as curvas são recalculadas.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Rótulos curtos',
      texto: 'Uma ou duas palavras por nó. O detalhe de cada etapa vai no texto ao redor do diagrama, não dentro dele.',
    },
    {
      titulo: 'Poucos ramos',
      texto: 'Até quatro ramos paralelos continuam legíveis. Acima disso, agrupe etapas ou divida o fluxo em dois diagramas.',
    },
    {
      titulo: 'Direção',
      texto: 'Use a horizontal quando há largura e a vertical em colunas estreitas. No celular, a horizontal rola de lado.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Flow.Root exige label, que nomeia o diagrama. Diga o que o fluxo mostra: "Como a análise acontece", e não "Diagrama".',
    },
    {
      titulo: 'Estrutura de lista',
      texto: [
        'O diagrama é lido como uma lista na ordem do fluxo, e cada nó é um item. Ramos paralelos e listas viram listas aninhadas com nome próprio, "Em paralelo" e "Sequência" por padrão, que você troca pela prop label.',
        'As linhas e as setas são decorativas e ficam escondidas do leitor de tela: a ordem e o aninhamento já contam a mesma história.',
      ],
    },
    {
      titulo: 'Estado',
      texto: 'O estado não depende só da cor: o nó concluído ganha um ícone e o ativo, um ponto. Para o leitor de tela, o nó ativo leva aria-current="step" e todo nó com estado termina com "pendente", "etapa atual" ou "concluída".',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Quando o diagrama rola de lado, leva o foco a ele. Depois, segue pelos controles dentro dos nós customizados, se houver.'],
          ['Seta para a esquerda e para a direita', 'Com o foco no diagrama, rolam o conteúdo.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Flow.Root',
      descricao: 'Área do diagrama. Mede os nós e desenha as ligações.',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do diagrama para leitores de tela.' },
        { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Direção do fluxo.' },
        { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Os demais atributos vão para o contêiner que rola.' },
      ],
    },
    {
      nome: 'Flow.Node',
      descricao: 'Um nó. As ligações saem e chegam pelo meio das bordas.',
      props: [
        { nome: 'status', tipo: "'pending' | 'active' | 'done'", descricao: 'Estado da etapa. Sem ele, o nó é neutro.' },
        { nome: 'bare', tipo: 'boolean', padrao: 'false', descricao: 'Tira a moldura: o conteúdo passa a ser o nó inteiro.' },
        { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos.' },
      ],
    },
    {
      nome: 'Flow.Parallel',
      descricao: 'Ramos que acontecem ao mesmo tempo.',
      props: [{ nome: 'label', tipo: 'string', padrao: "'Em paralelo'", descricao: 'Nome do conjunto de ramos para leitores de tela.' }],
    },
    {
      nome: 'Flow.List',
      descricao: 'Sequência de nós dentro de um ramo.',
      props: [{ nome: 'label', tipo: 'string', padrao: "'Sequência'", descricao: 'Nome da sequência para leitores de tela.' }],
    },
  ],
}

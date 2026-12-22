import { Chart, Clock, DocumentText } from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { Tabs, type TabItem } from '../../components/Tabs'
import type { ComponenteDoc } from '../tipos'

function Painel({ children }: { children: ReactNode }) {
  return <p className="max-w-[440px] text-ds-legenda text-ds-default">{children}</p>
}

const abas: TabItem[] = [
  { value: 'analise', label: 'Análise', content: <Painel>Nota de aderência 86 de 100 para Product Designer Pleno · Nubank.</Painel> },
  { value: 'curriculo', label: 'Currículo', content: <Painel>O texto do currículo enviado, com os trechos que a análise sugere reescrever.</Painel> },
  { value: 'versoes', label: 'Versões', content: <Painel>As versões salvas deste currículo, uma para cada vaga.</Painel> },
]

function Coluna({ children }: { children: ReactNode }) {
  return <div className="flex w-full max-w-[520px] flex-col gap-32">{children}</div>
}

function Controlado() {
  const [aba, setAba] = useState('analise')
  return (
    <div className="flex w-full max-w-[520px] flex-col gap-20">
      <Tabs label="Seções da análise" items={abas} value={aba} onValueChange={setAba} />
      <div className="flex flex-wrap items-center gap-12">
        <Button size="sm" variant="tertiary" onClick={() => setAba('versoes')}>
          Ir para Versões
        </Button>
        <span aria-live="polite" className="text-ds-legenda text-ds-subtle">
          Aba atual: {abas.find((item) => item.value === aba)?.label}
        </span>
      </div>
    </div>
  )
}

const muitas: TabItem[] = ['Análise', 'Currículo', 'Versões', 'Palavras-chave', 'Experiências', 'Formato', 'Histórico'].map((rotulo) => ({
  value: rotulo,
  label: rotulo,
  content: <Painel>Painel de {rotulo}.</Painel>,
}))

export const doc: ComponenteDoc = {
  slug: 'tabs',
  titulo: 'Tabs',
  descricao: 'Alterna entre painéis do mesmo assunto sem sair da página.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: () => <Tabs label="Seções da análise" items={abas} />,
    codigo: `
<Tabs
  label="Seções da análise"
  items={[
    { value: 'analise', label: 'Análise', content: <Analise /> },
    { value: 'curriculo', label: 'Currículo', content: <Curriculo /> },
    { value: 'versoes', label: 'Versões', content: <Versoes /> },
  ]}
/>
`,
  },
  Vitrine: () => (
    <Tabs
      label="Seções da análise"
      variant="pill"
      size="sm"
      items={[
        { value: 'analise', label: 'Análise' },
        { value: 'curriculo', label: 'Currículo' },
        { value: 'versoes', label: 'Versões' },
      ]}
    />
  ),
  instalacao: {
    principal: `import { Tabs } from '@/ds'`,
    granular: `import { Tabs } from '@/ds/components/Tabs'`,
  },
  uso: `
import { Tabs } from '@/ds'

export function Resultado() {
  return (
    <Tabs
      label="Seções da análise"
      items={[
        { value: 'analise', label: 'Análise', content: <Analise /> },
        { value: 'curriculo', label: 'Currículo', content: <Curriculo /> },
        { value: 'versoes', label: 'Versões', content: <Versoes /> },
      ]}
    />
  )
}
`,
  quandoUsar: [
    'Para dividir um mesmo assunto em painéis irmãos: a análise, o currículo e as versões.',
    'Para uma barra de filtro curta em cima de uma lista, no tamanho sm.',
    'Quando a pessoa precisa ir e voltar entre os painéis sem perder o lugar na página.',
  ],
  quandoNaoUsar: [
    'Para navegar entre páginas com endereços diferentes: use links, Sidebar ou Navbar.',
    'Para escolher um valor de formulário: use SegmentedControl ou Radio.',
    'Para etapas em sequência, em que uma depende da outra: use um indicador de passos.',
    'Com mais de sete abas: agrupe o conteúdo ou leve parte para um menu.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Cada item leva o rótulo e o conteúdo do painel. A primeira aba habilitada começa selecionada.',
      disposicao: 'livre',
      codigo: `
<Tabs
  label="Seções da análise"
  items={[
    { value: 'analise', label: 'Análise', content: <Analise /> },
    { value: 'curriculo', label: 'Currículo', content: <Curriculo /> },
    { value: 'versoes', label: 'Versões', content: <Versoes /> },
  ]}
/>
<Tabs label="Seções da análise" variant="pill" items={abas} />
`,
      Preview: () => (
        <Coluna>
          <Tabs label="Seções da análise, sublinhadas" items={abas} />
          <Tabs label="Seções da análise, em pílula" variant="pill" items={abas} />
        </Coluna>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'O sm é o tamanho das barras de filtro: cabe no cabeçalho de um cartão ou ao lado de uma busca. O md é o padrão e o lg acompanha títulos grandes.',
      disposicao: 'livre',
      codigo: `
<Tabs label="Filtro" size="sm" variant="pill" items={abas} />
<Tabs label="Seções" size="md" variant="pill" items={abas} />
<Tabs label="Seções" size="lg" variant="pill" items={abas} />
<Tabs label="Filtro" size="sm" items={abas} />
<Tabs label="Seções" size="lg" items={abas} />
`,
      Preview: () => {
        const semPainel = abas.map(({ value, label }) => ({ value, label }))
        return (
          <Coluna>
            <Tabs label="Pílula pequena" size="sm" variant="pill" items={semPainel} />
            <Tabs label="Pílula média" size="md" variant="pill" items={semPainel} />
            <Tabs label="Pílula grande" size="lg" variant="pill" items={semPainel} />
            <Tabs label="Sublinhada pequena" size="sm" items={semPainel} />
            <Tabs label="Sublinhada grande" size="lg" items={semPainel} />
          </Coluna>
        )
      },
    },
    {
      titulo: 'Com ícones',
      descricao: 'O ícone vem antes do rótulo e é decorativo: o nome da aba continua sendo o texto.',
      disposicao: 'livre',
      codigo: `
<Tabs
  label="Seções da análise"
  items={[
    { value: 'analise', label: 'Análise', icon: Chart, content: <Analise /> },
    { value: 'curriculo', label: 'Currículo', icon: DocumentText, content: <Curriculo /> },
    { value: 'versoes', label: 'Versões', icon: Clock, content: <Versoes /> },
  ]}
/>
`,
      Preview: () => (
        <Coluna>
          <Tabs
            label="Seções da análise"
            items={[
              { ...abas[0], icon: Chart },
              { ...abas[1], icon: DocumentText },
              { ...abas[2], icon: Clock },
            ]}
          />
        </Coluna>
      ),
    },
    {
      titulo: 'Com contagem (badge)',
      descricao: 'O número ao lado do rótulo diz quantos itens há em cada painel e é lido junto com o nome da aba.',
      disposicao: 'livre',
      codigo: `
<Tabs
  label="Ajustes sugeridos"
  items={[
    { value: 'todos', label: 'Todos', count: 12, content: <Lista /> },
    { value: 'palavras', label: 'Palavras-chave', count: 5, content: <Lista /> },
    { value: 'experiencias', label: 'Experiências', count: 7, content: <Lista /> },
  ]}
/>
`,
      Preview: () => (
        <Coluna>
          <Tabs
            label="Ajustes sugeridos"
            items={[
              { value: 'todos', label: 'Todos', count: 12, content: <Painel>Os 12 ajustes sugeridos para esta vaga.</Painel> },
              { value: 'palavras', label: 'Palavras-chave', count: 5, content: <Painel>Figma, Pesquisa, Métricas, Acessibilidade e Design system.</Painel> },
              { value: 'experiencias', label: 'Experiências', count: 7, content: <Painel>Sete trechos de experiência que podem ficar mais diretos.</Painel> },
            ]}
          />
        </Coluna>
      ),
    },
    {
      titulo: 'Desabilitada',
      descricao: 'A aba indisponível fica apagada e as setas passam por cima dela.',
      disposicao: 'livre',
      codigo: `
<Tabs
  label="Seções da análise"
  items={[
    { value: 'analise', label: 'Análise', content: <Analise /> },
    { value: 'curriculo', label: 'Currículo', content: <Curriculo /> },
    { value: 'versoes', label: 'Versões', disabled: true },
  ]}
/>
`,
      Preview: () => (
        <Coluna>
          <Tabs label="Seções da análise" items={[abas[0], abas[1], { value: 'versoes', label: 'Versões', disabled: true }]} />
        </Coluna>
      ),
    },
    {
      titulo: 'Controlado',
      descricao: 'Com value e onValueChange, a aba atual mora no estado de quem usa e pode ser trocada por fora.',
      disposicao: 'livre',
      codigo: `
const [aba, setAba] = useState('analise')

<Tabs label="Seções da análise" items={abas} value={aba} onValueChange={setAba} />
<Button size="sm" variant="tertiary" onClick={() => setAba('versoes')}>Ir para Versões</Button>
`,
      Preview: Controlado,
    },
    {
      titulo: 'Vertical',
      descricao: 'As abas ficam empilhadas ao lado do painel. As setas para cima e para baixo andam entre elas.',
      disposicao: 'livre',
      codigo: `
<Tabs label="Seções da análise" orientation="vertical" items={abas} />
<Tabs label="Seções da análise" orientation="vertical" variant="pill" items={abas} />
`,
      Preview: () => (
        <Coluna>
          <Tabs label="Seções da análise, vertical" orientation="vertical" items={abas} />
          <Tabs label="Seções da análise, vertical em pílula" orientation="vertical" variant="pill" items={abas} />
        </Coluna>
      ),
    },
    {
      titulo: 'Rolagem horizontal no mobile',
      descricao: 'Quando as abas não cabem, a lista rola de lado em vez de quebrar a linha, e a aba escolhida é trazida para a área visível. A moldura abaixo tem 320px.',
      codigo: `
<div className="w-[320px]">
  <Tabs label="Partes da análise" items={muitas} />
</div>
`,
      Preview: () => (
        <div className="w-full max-w-[320px] rounded-ds-md border border-ds-hairline bg-ds-base p-16">
          <Tabs label="Partes da análise" items={muitas} />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Rótulos curtos',
      texto: 'Uma ou duas palavras, sempre substantivos: "Análise", "Versões". O rótulo diz o que há no painel, não o que fazer.',
    },
    {
      titulo: 'Sublinhada ou pílula',
      texto: 'A sublinhada divide o conteúdo de uma página e ocupa a largura dela. A pílula é um controle compacto, para dentro de cartões, cabeçalhos e barras de filtro.',
    },
    {
      titulo: 'Ordem estável',
      texto: 'As abas não mudam de ordem nem somem conforme o estado. Se uma seção está indisponível, ela fica desabilitada no mesmo lugar.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'A prop label nomeia o grupo de abas para o leitor de tela. Se houver mais de um grupo na página, cada um precisa de um nome diferente.',
    },
    {
      titulo: 'Papéis',
      texto: 'A lista usa role="tablist" com aria-orientation, cada aba é um role="tab" com aria-selected e aria-controls, e o painel é um role="tabpanel" ligado à aba por aria-labelledby. O painel recebe foco, para o Tab chegar ao conteúdo mesmo quando ele não tem controles.',
    },
    {
      titulo: 'Teclado',
      texto: 'Só a aba selecionada fica no caminho do Tab. Com activation="manual", as setas movem só o foco e a troca espera Enter ou Espaço.',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Entra na aba selecionada e depois vai para o painel.'],
          ['Seta para a direita / esquerda', 'Vai para a próxima aba ou a anterior e dá a volta nas pontas (horizontal).'],
          ['Seta para baixo / cima', 'O mesmo, na orientação vertical.'],
          ['Home', 'Vai para a primeira aba habilitada.'],
          ['End', 'Vai para a última aba habilitada.'],
          ['Enter ou Espaço', 'Seleciona a aba com foco, na ativação manual.'],
        ],
      },
    },
    {
      titulo: 'Aba desabilitada',
      texto: 'Leva aria-disabled, não responde ao clique e é pulada pelas setas.',
    },
    {
      titulo: 'Movimento',
      texto: 'O indicador desliza entre as abas com a mola suave. Com a preferência por menos movimento, ele só troca de lugar e a rolagem até a aba é instantânea.',
    },
  ],
  api: [
    {
      nome: 'Tabs',
      props: [
        { nome: 'items', tipo: 'TabItem[]', obrigatoria: true, descricao: 'As abas, na ordem em que aparecem.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do grupo de abas para leitores de tela.' },
        { nome: 'value', tipo: 'string', descricao: 'Aba selecionada, no modo controlado.' },
        { nome: 'defaultValue', tipo: 'string', descricao: 'Aba inicial, no modo não controlado. Sem ela, vale a primeira habilitada.' },
        { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado quando a aba muda.' },
        { nome: 'variant', tipo: "'underline' | 'pill'", padrao: "'underline'", descricao: 'Sublinhada, para dividir a página, ou pílula, para controles compactos.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'O sm é o tamanho das barras de filtro.' },
        { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Direção da lista e das setas do teclado.' },
        { nome: 'activation', tipo: "'automatic' | 'manual'", padrao: "'automatic'", descricao: 'Se a seta já troca o painel ou só move o foco.' },
        { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'As abas dividem a largura por igual. Só na horizontal.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner que envolve a lista e o painel.' },
      ],
    },
    {
      nome: 'TabItem',
      descricao: 'Formato de cada item da prop items.',
      props: [
        { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Identificador único da aba.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Texto da aba.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do rótulo.' },
        { nome: 'count', tipo: 'number', descricao: 'Contagem ao lado do rótulo.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga a aba e a tira do caminho das setas.' },
        { nome: 'content', tipo: 'ReactNode', descricao: 'Conteúdo do painel. Sem ele, o painel fica por conta de quem usa.' },
      ],
    },
  ],
}

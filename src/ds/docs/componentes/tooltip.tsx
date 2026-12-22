import { Copy, DocumentDownload, Edit2, InfoCircle, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Tooltip, TooltipProvider } from '../../components/Tooltip'
import type { ComponenteDoc } from '../tipos'

const acoes = [
  { icone: Edit2, nome: 'Editar currículo' },
  { icone: Copy, nome: 'Duplicar versão' },
  { icone: DocumentDownload, nome: 'Baixar PDF' },
  { icone: Trash, nome: 'Excluir currículo' },
]

function Barra() {
  return (
    <div role="toolbar" aria-label="Ações do currículo" className="flex gap-4 rounded-ds-md border border-ds-hairline bg-ds-base p-4">
      {acoes.map((acao) => (
        <Tooltip key={acao.nome} content={acao.nome}>
          <Button iconOnly={acao.icone} variant="ghost" size="sm" aria-label={acao.nome} />
        </Tooltip>
      ))}
    </div>
  )
}

function Agrupado() {
  const [agrupar, setAgrupar] = useState(true)
  return (
    <div className="flex flex-col items-center gap-16">
      {agrupar ? (
        <TooltipProvider delay={600}>
          <Barra />
        </TooltipProvider>
      ) : (
        <Barra />
      )}
      <Button variant="link" size="sm" aria-pressed={agrupar} onClick={() => setAgrupar(!agrupar)}>
        {agrupar ? 'Comparar sem o TooltipProvider' : 'Voltar a agrupar'}
      </Button>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'tooltip',
  titulo: 'Tooltip',
  descricao: 'Dica curta que aparece no hover e no foco, para dar nome ou contexto a um controle.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <Tooltip content="Baixa a versão ajustada para esta vaga">
        <Button variant="tertiary" leftIcon={DocumentDownload}>
          Baixar PDF
        </Button>
      </Tooltip>
    ),
    codigo: `
<Tooltip content="Baixa a versão ajustada para esta vaga">
  <Button variant="tertiary" leftIcon={DocumentDownload}>Baixar PDF</Button>
</Tooltip>
`,
  },
  Vitrine: () => (
    <Tooltip content="Baixar PDF" shortcut={['⌘', 'D']}>
      <Button iconOnly={DocumentDownload} variant="tertiary" aria-label="Baixar PDF" />
    </Tooltip>
  ),
  instalacao: {
    principal: `import { Tooltip, TooltipProvider } from '@/ds'`,
    granular: `import { Tooltip, TooltipProvider } from '@/ds/components/Tooltip'`,
  },
  uso: `
import { Button, Tooltip } from '@/ds'

export function BaixarPdf() {
  return (
    <Tooltip content="Baixar PDF">
      <Button iconOnly={DocumentDownload} variant="tertiary" aria-label="Baixar PDF" />
    </Tooltip>
  )
}
`,
  quandoUsar: [
    'Para dar nome a um botão só de ícone, para quem usa o mouse.',
    'Para mostrar o atalho de teclado de uma ação.',
    'Para uma dica de uma frase sobre um controle, que a pessoa pode ignorar sem prejuízo.',
  ],
  quandoNaoUsar: [
    'Para informação necessária à tarefa: no toque não existe hover, e a dica nunca aparece.',
    'Para conteúdo com link, botão ou mais de uma frase: use Popover.',
    'Para explicar um erro de campo: use a mensagem de erro do próprio campo.',
    'Em elementos que não recebem foco, como texto comum: quem usa o teclado não chega até a dica.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Abre depois de 400ms de hover e na hora com o foco. Vira de lado se faltar espaço.',
      codigo: `
<Tooltip content="Baixa a versão ajustada para esta vaga">
  <Button variant="tertiary" leftIcon={DocumentDownload}>Baixar PDF</Button>
</Tooltip>
`,
      Preview: () => (
        <Tooltip content="Baixa a versão ajustada para esta vaga">
          <Button variant="tertiary" leftIcon={DocumentDownload}>
            Baixar PDF
          </Button>
        </Tooltip>
      ),
    },
    {
      titulo: 'Vários',
      descricao: 'Cada dica com o seu lado, e uma com atalho de teclado. Cada controle tem a própria dica, e só uma fica aberta por vez.',
      codigo: `
<Tooltip content="Editar currículo" placement="top">
  <Button iconOnly={Edit2} variant="tertiary" aria-label="Editar currículo" />
</Tooltip>
<Tooltip content="Duplicar versão" placement="bottom">
  <Button iconOnly={Copy} variant="tertiary" aria-label="Duplicar versão" />
</Tooltip>
<Tooltip content="Baixar PDF" shortcut={['⌘', 'D']} placement="bottom">
  <Button iconOnly={DocumentDownload} variant="tertiary" aria-label="Baixar PDF" />
</Tooltip>
<Tooltip content="Excluir currículo" placement="right">
  <Button iconOnly={Trash} variant="tertiary" aria-label="Excluir currículo" />
</Tooltip>
`,
      Preview: () => (
        <>
          <Tooltip content="Editar currículo" placement="top">
            <Button iconOnly={Edit2} variant="tertiary" aria-label="Editar currículo" />
          </Tooltip>
          <Tooltip content="Duplicar versão" placement="bottom">
            <Button iconOnly={Copy} variant="tertiary" aria-label="Duplicar versão" />
          </Tooltip>
          <Tooltip content="Baixar PDF" shortcut={['⌘', 'D']} placement="bottom">
            <Button iconOnly={DocumentDownload} variant="tertiary" aria-label="Baixar PDF" />
          </Tooltip>
          <Tooltip content="Excluir currículo" placement="right">
            <Button iconOnly={Trash} variant="tertiary" aria-label="Excluir currículo" />
          </Tooltip>
        </>
      ),
    },
    {
      titulo: 'Conteúdo longo',
      descricao: 'A dica quebra a linha a partir de 240px. Se o texto passa de duas linhas, ele pede um Popover.',
      codigo: `
<Tooltip content="A nota compara as palavras-chave, as experiências e o formato do currículo com o que a vaga pede.">
  <Button iconOnly={InfoCircle} variant="ghost" size="sm" aria-label="Sobre a nota de aderência" />
</Tooltip>
`,
      Preview: () => (
        <div className="flex items-center gap-6">
          <span className="text-ds-legenda font-medium text-ds-strong">Nota de aderência: 86/100</span>
          <Tooltip content="A nota compara as palavras-chave, as experiências e o formato do currículo com o que a vaga pede.">
            <Button iconOnly={InfoCircle} variant="ghost" size="sm" aria-label="Sobre a nota de aderência" />
          </Tooltip>
        </div>
      ),
    },
    {
      titulo: 'Atraso',
      descricao: 'delay muda a espera do hover, em ms. No foco, a dica sempre abre na hora.',
      codigo: `
<Tooltip content="Abre na hora" delay={0}>
  <Button variant="tertiary">Sem atraso</Button>
</Tooltip>
<Tooltip content="Abre depois de 400ms">
  <Button variant="tertiary">Padrão</Button>
</Tooltip>
<Tooltip content="Abre depois de 1 segundo" delay={1000}>
  <Button variant="tertiary">1 segundo</Button>
</Tooltip>
`,
      Preview: () => (
        <>
          <Tooltip content="Abre na hora" delay={0}>
            <Button variant="tertiary">Sem atraso</Button>
          </Tooltip>
          <Tooltip content="Abre depois de 400ms">
            <Button variant="tertiary">Padrão</Button>
          </Tooltip>
          <Tooltip content="Abre depois de 1 segundo" delay={1000}>
            <Button variant="tertiary">1 segundo</Button>
          </Tooltip>
        </>
      ),
    },
    {
      titulo: 'TooltipProvider com atraso agrupado',
      descricao: 'Dentro do provider, a primeira dica espera o atraso inteiro. Depois que uma abriu, as vizinhas abrem na hora enquanto o ponteiro passeia pela barra.',
      codigo: `
<TooltipProvider delay={600}>
  <div role="toolbar" aria-label="Ações do currículo">
    <Tooltip content="Editar currículo">
      <Button iconOnly={Edit2} variant="ghost" size="sm" aria-label="Editar currículo" />
    </Tooltip>
    <Tooltip content="Duplicar versão">
      <Button iconOnly={Copy} variant="ghost" size="sm" aria-label="Duplicar versão" />
    </Tooltip>
    <Tooltip content="Baixar PDF">
      <Button iconOnly={DocumentDownload} variant="ghost" size="sm" aria-label="Baixar PDF" />
    </Tooltip>
    <Tooltip content="Excluir currículo">
      <Button iconOnly={Trash} variant="ghost" size="sm" aria-label="Excluir currículo" />
    </Tooltip>
  </div>
</TooltipProvider>
`,
      Preview: Agrupado,
    },
  ],
  diretrizes: [
    {
      titulo: 'Uma frase, sem ponto de ação',
      texto: 'A dica nomeia ou explica: "Baixar PDF", "Abre a vaga em outra aba". Nada de link, botão ou instrução em passos.',
    },
    {
      titulo: 'Não repita o que já está escrito',
      texto: 'Um botão com o texto "Baixar PDF" não precisa de uma dica "Baixar PDF". Acrescente algo, como o atalho, ou não use.',
    },
    {
      titulo: 'Agrupe barras de ferramentas',
      texto: 'Em um conjunto de botões de ícone, envolva o grupo em TooltipProvider. Esperar o atraso inteiro em cada botão torna a exploração lenta.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'A dica não é o nome',
      texto: 'O conteúdo entra como descrição (aria-describedby) enquanto a dica está aberta. O nome do controle continua vindo do texto ou do aria-label, que é obrigatório em botões só de ícone.',
    },
    {
      titulo: 'Filho focável',
      texto: 'O filho precisa receber foco e aceitar aria-describedby: um Button, um link, um campo. Em um elemento sem foco, a dica não existe para o teclado.',
    },
    {
      titulo: 'Hover sem armadilha',
      texto: 'A dica continua aberta com o ponteiro sobre ela, o que permite ler com a tela ampliada, e fecha com Esc sem mover o foco.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Ao chegar no controle, a dica abre na hora.'],
          ['Shift + Tab ou Tab', 'Ao sair do controle, a dica fecha.'],
          ['Esc', 'Fecha a dica e mantém o foco no controle.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, a dica aparece sem deslocamento nem escala.',
    },
  ],
  api: [
    {
      nome: 'Tooltip',
      props: [
        { nome: 'content', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto da dica. Curto: uma frase.' },
        { nome: 'children', tipo: 'ReactElement', obrigatoria: true, descricao: 'O controle que recebe a dica. Precisa aceitar aria-describedby.' },
        { nome: 'placement', tipo: "'top' | 'bottom' | 'left' | 'right'", padrao: "'top'", descricao: 'Lado preferido. Vira para o oposto se faltar espaço.' },
        { nome: 'delay', tipo: 'number', padrao: '400', descricao: 'Espera do hover, em ms. Sem valor, usa o do TooltipProvider.' },
        { nome: 'shortcut', tipo: 'string[]', descricao: "Atalho mostrado depois do texto: ['⌘', 'D']." },
        { nome: 'open', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'false', descricao: 'Começa aberta.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado ao abrir e ao fechar.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Não abre a dica.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da caixa da dica.' },
      ],
    },
    {
      nome: 'TooltipProvider',
      descricao: 'Agrupa dicas vizinhas. Não desenha nada.',
      props: [
        { nome: 'delay', tipo: 'number', descricao: 'Espera padrão, em ms, das dicas do grupo.' },
        { nome: 'timeout', tipo: 'number', padrao: '400', descricao: 'Janela, em ms, depois de uma dica fechar em que a próxima abre sem atraso.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'O trecho da tela que contém as dicas.' },
      ],
    },
  ],
}

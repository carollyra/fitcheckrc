import { Add, DocumentDownload, DocumentText, Folder2, Link21, Moon, SearchNormal1, Setting2 } from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { CommandPalette, type CommandGroup, type CommandItem } from '../../components/CommandPalette'
import { Kbd } from '../../components/Kbd'
import type { ComponenteDoc } from '../tipos'

type DemoProps = {
  rotulo: string
  /** Monta os grupos; `escolher` registra o comando escolhido para o exemplo mostrar. */
  grupos: (escolher: (nome: string) => () => void) => CommandGroup[]
  placeholder?: string
  emptyText?: ReactNode
  footer?: ReactNode
}

function Demo({ rotulo, grupos, placeholder = 'Buscar comando…', emptyText, footer }: DemoProps) {
  const [aberta, setAberta] = useState(false)
  const [ultimo, setUltimo] = useState('')
  return (
    <div className="flex flex-col items-center gap-12">
      <Button variant="tertiary" leftIcon={SearchNormal1} onClick={() => setAberta(true)}>
        {rotulo}
      </Button>
      <p aria-live="polite" className="min-h-20 text-ds-legenda text-ds-subtle">
        {ultimo && `Comando escolhido: ${ultimo}`}
      </p>
      <CommandPalette
        open={aberta}
        onOpenChange={setAberta}
        groups={grupos((nome) => () => setUltimo(nome))}
        placeholder={placeholder}
        emptyText={emptyText}
        footer={footer}
      />
    </div>
  )
}

const comando = (label: string, escolher: (nome: string) => () => void, extras: Partial<CommandItem> = {}): CommandItem => ({
  id: label,
  label,
  onSelect: escolher(label),
  ...extras,
})

const basico: DemoProps['grupos'] = (escolher) => [
  {
    label: 'Comandos',
    items: [comando('Nova análise', escolher), comando('Colar vaga', escolher), comando('Baixar PDF', escolher), comando('Ir para Currículos', escolher)],
  },
]

const emGrupos: DemoProps['grupos'] = (escolher) => [
  { label: 'Análise', items: [comando('Nova análise', escolher), comando('Colar vaga', escolher, { keywords: 'link url' })] },
  { label: 'Currículo', items: [comando('Baixar PDF', escolher, { keywords: 'exportar download' }), comando('Salvar versão', escolher)] },
  { label: 'Ir para', items: [comando('Ir para Currículos', escolher), comando('Ir para Vagas', escolher), comando('Ir para Planos', escolher)] },
]

const comIcones: DemoProps['grupos'] = (escolher) => [
  {
    label: 'Ações',
    items: [
      comando('Nova análise', escolher, { icon: Add, shortcut: ['⌘', 'N'] }),
      comando('Colar vaga', escolher, { icon: Link21, shortcut: ['⌘', 'V'], description: 'Link ou texto da vaga' }),
      comando('Baixar PDF', escolher, { icon: DocumentDownload, shortcut: ['⌘', 'D'] }),
    ],
  },
  {
    label: 'Ir para',
    items: [
      comando('Ir para Currículos', escolher, { icon: Folder2, shortcut: ['G', 'C'] }),
      comando('Ir para Vagas', escolher, { icon: DocumentText, shortcut: ['G', 'V'] }),
    ],
  },
  { label: 'Preferências', items: [comando('Trocar para o tema escuro', escolher, { icon: Moon }), comando('Abrir configurações', escolher, { icon: Setting2 })] },
]

const comDesabilitados: DemoProps['grupos'] = (escolher) => [
  {
    label: 'Currículo',
    items: [
      comando('Nova análise', escolher, { icon: Add }),
      comando('Baixar PDF', escolher, { icon: DocumentDownload, disabled: true, description: 'Faça uma análise primeiro' }),
      comando('Salvar versão', escolher, { icon: DocumentText, disabled: true, description: 'Faça uma análise primeiro' }),
      comando('Ir para Currículos', escolher, { icon: Folder2 }),
    ],
  },
]

const dica = (
  <span className="flex flex-wrap items-center gap-x-16 gap-y-6">
    <span className="flex items-center gap-6">
      <Kbd size="sm" keys={['↑', '↓']} /> navegar
    </span>
    <span className="flex items-center gap-6">
      <Kbd size="sm">Enter</Kbd> escolher
    </span>
    <span className="flex items-center gap-6">
      <Kbd size="sm">Esc</Kbd> fechar
    </span>
  </span>
)

export const doc: ComponenteDoc = {
  slug: 'command-palette',
  titulo: 'CommandPalette',
  descricao: 'Diálogo de busca que lista comandos e destinos, para chegar a qualquer ação só com o teclado.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Demo rotulo="Buscar comando" grupos={comIcones} footer={dica} />,
    codigo: `
const [aberta, setAberta] = useState(false)

<Button variant="tertiary" leftIcon={SearchNormal1} onClick={() => setAberta(true)}>
  Buscar comando
</Button>
<CommandPalette
  open={aberta}
  onOpenChange={setAberta}
  placeholder="Buscar comando…"
  groups={[
    {
      label: 'Ações',
      items: [
        { id: 'nova', label: 'Nova análise', icon: Add, shortcut: ['⌘', 'N'], onSelect: novaAnalise },
        { id: 'colar', label: 'Colar vaga', icon: Link21, shortcut: ['⌘', 'V'], onSelect: colarVaga },
        { id: 'pdf', label: 'Baixar PDF', icon: DocumentDownload, shortcut: ['⌘', 'D'], onSelect: baixarPdf },
      ],
    },
    { label: 'Ir para', items: [{ id: 'curriculos', label: 'Ir para Currículos', icon: Folder2, onSelect: irParaCurriculos }] },
  ]}
/>
`,
  },
  Vitrine: () => (
    <div className="flex w-[240px] flex-col overflow-hidden rounded-ds-md border border-ds-line bg-ds-elevated shadow-ds-2">
      <div className="flex h-36 items-center gap-8 border-b border-ds-hairline px-12 text-ds-legenda text-ds-placeholder">
        <SearchNormal1 size={14} color="currentColor" aria-hidden="true" />
        Buscar comando…
      </div>
      <div className="flex flex-col p-4 text-ds-legenda">
        <span className="rounded-ds-xs bg-ds-recessed px-8 py-6 font-medium text-ds-strong">Nova análise</span>
        <span className="px-8 py-6 text-ds-default">Colar vaga</span>
        <span className="px-8 py-6 text-ds-default">Baixar PDF</span>
      </div>
    </div>
  ),
  instalacao: {
    principal: `import { CommandPalette } from '@/ds'`,
    granular: `import { CommandPalette } from '@/ds/components/CommandPalette'`,
  },
  uso: `
import { CommandPalette, type CommandGroup } from '@/ds'

const grupos: CommandGroup[] = [
  {
    label: 'Comandos',
    items: [
      { id: 'nova', label: 'Nova análise', onSelect: novaAnalise },
      { id: 'pdf', label: 'Baixar PDF', onSelect: baixarPdf },
    ],
  },
]

export function Comandos() {
  const [aberta, setAberta] = useState(false)

  // ⌘K ou Ctrl+K abre de qualquer lugar
  useEffect(() => {
    const tecla = (evento: KeyboardEvent) => {
      if ((evento.metaKey || evento.ctrlKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault()
        setAberta(true)
      }
    }
    document.addEventListener('keydown', tecla)
    return () => document.removeEventListener('keydown', tecla)
  }, [])

  return <CommandPalette open={aberta} onOpenChange={setAberta} groups={grupos} />
}
`,
  quandoUsar: [
    'Para dar um atalho único a todas as ações e telas do produto, aberto por ⌘K.',
    'Quando há muitos destinos e a pessoa sabe o nome do que procura.',
    'Como complemento da navegação, para quem prefere o teclado.',
  ],
  quandoNaoUsar: [
    'Como único caminho para uma ação: tudo o que está na paleta também existe na interface.',
    'Para escolher um valor em um formulário: use Select ou Autocomplete.',
    'Para buscar conteúdo com resultados ricos, como trechos de currículos: isso pede uma tela de busca.',
  ],
  exemplos: [
    {
      titulo: 'Básico',
      descricao: 'Um botão abre a paleta. O foco vai direto para o campo, e digitar filtra a lista sem diferenciar acentos nem maiúsculas.',
      codigo: `
<Button variant="tertiary" leftIcon={SearchNormal1} onClick={() => setAberta(true)}>
  Abrir a paleta
</Button>
<CommandPalette
  open={aberta}
  onOpenChange={setAberta}
  groups={[
    {
      label: 'Comandos',
      items: [
        { id: 'nova', label: 'Nova análise', onSelect: novaAnalise },
        { id: 'colar', label: 'Colar vaga', onSelect: colarVaga },
        { id: 'pdf', label: 'Baixar PDF', onSelect: baixarPdf },
        { id: 'curriculos', label: 'Ir para Currículos', onSelect: irParaCurriculos },
      ],
    },
  ]}
/>
`,
      Preview: () => <Demo rotulo="Abrir a paleta" grupos={basico} />,
    },
    {
      titulo: 'Com grupos',
      descricao: 'Cada grupo tem um rótulo. Grupos sem nenhum item que combine com a busca somem. keywords faz "exportar" encontrar "Baixar PDF".',
      codigo: `
<CommandPalette
  open={aberta}
  onOpenChange={setAberta}
  groups={[
    { label: 'Análise', items: [
      { id: 'nova', label: 'Nova análise', onSelect: novaAnalise },
      { id: 'colar', label: 'Colar vaga', keywords: 'link url', onSelect: colarVaga },
    ] },
    { label: 'Currículo', items: [
      { id: 'pdf', label: 'Baixar PDF', keywords: 'exportar download', onSelect: baixarPdf },
      { id: 'salvar', label: 'Salvar versão', onSelect: salvarVersao },
    ] },
    { label: 'Ir para', items: [
      { id: 'curriculos', label: 'Ir para Currículos', onSelect: irParaCurriculos },
      { id: 'vagas', label: 'Ir para Vagas', onSelect: irParaVagas },
      { id: 'planos', label: 'Ir para Planos', onSelect: irParaPlanos },
    ] },
  ]}
/>
`,
      Preview: () => <Demo rotulo="Abrir com grupos" grupos={emGrupos} />,
    },
    {
      titulo: 'Com ícones e atalhos',
      descricao: 'icon ajuda a reconhecer o comando de relance. shortcut mostra o atalho que faz o mesmo sem abrir a paleta, e description acrescenta um detalhe.',
      codigo: `
{ id: 'nova', label: 'Nova análise', icon: Add, shortcut: ['⌘', 'N'], onSelect: novaAnalise }
{ id: 'colar', label: 'Colar vaga', icon: Link21, shortcut: ['⌘', 'V'], description: 'Link ou texto da vaga', onSelect: colarVaga }
{ id: 'pdf', label: 'Baixar PDF', icon: DocumentDownload, shortcut: ['⌘', 'D'], onSelect: baixarPdf }
{ id: 'curriculos', label: 'Ir para Currículos', icon: Folder2, shortcut: ['G', 'C'], onSelect: irParaCurriculos }
`,
      Preview: () => <Demo rotulo="Abrir com ícones e atalhos" grupos={comIcones} />,
    },
    {
      titulo: 'Itens desabilitados',
      descricao: 'O item aparece, mas as setas passam direto por ele e o Enter não o escolhe. Use description para dizer por que está indisponível.',
      codigo: `
{ id: 'nova', label: 'Nova análise', icon: Add, onSelect: novaAnalise }
{ id: 'pdf', label: 'Baixar PDF', icon: DocumentDownload, disabled: true, description: 'Faça uma análise primeiro', onSelect: baixarPdf }
{ id: 'salvar', label: 'Salvar versão', icon: DocumentText, disabled: true, description: 'Faça uma análise primeiro', onSelect: salvarVersao }
{ id: 'curriculos', label: 'Ir para Currículos', icon: Folder2, onSelect: irParaCurriculos }
`,
      Preview: () => <Demo rotulo="Abrir com itens desabilitados" grupos={comDesabilitados} />,
    },
    {
      titulo: 'Sem resultados',
      descricao: 'Quando nada combina com a busca, entra o emptyText. Abra e digite algo que não existe, como "xyz".',
      codigo: `
<CommandPalette
  open={aberta}
  onOpenChange={setAberta}
  groups={grupos}
  emptyText="Nenhum comando com esse nome. Tente “análise”, “vaga” ou “PDF”."
/>
`,
      Preview: () => <Demo rotulo="Abrir e buscar “xyz”" grupos={basico} emptyText="Nenhum comando com esse nome. Tente “análise”, “vaga” ou “PDF”." />,
    },
    {
      titulo: 'Com rodapé',
      descricao: 'footer é uma faixa fixa embaixo da lista, boa para lembrar as teclas.',
      codigo: `
<CommandPalette
  open={aberta}
  onOpenChange={setAberta}
  groups={grupos}
  footer={
    <>
      <Kbd size="sm" keys={['↑', '↓']} /> navegar
      <Kbd size="sm">Enter</Kbd> escolher
      <Kbd size="sm">Esc</Kbd> fechar
    </>
  }
/>
`,
      Preview: () => <Demo rotulo="Abrir com rodapé" grupos={emGrupos} footer={dica} />,
    },
  ],
  diretrizes: [
    {
      titulo: 'Comandos começam pelo verbo',
      texto: 'Use o mesmo texto do botão que faz a ação na interface: "Nova análise", "Baixar PDF". Destinos começam por "Ir para".',
    },
    {
      titulo: 'Poucos grupos, na ordem de uso',
      texto: 'Ações do momento primeiro, navegação depois, preferências por último. Dentro do grupo, o mais usado em cima.',
    },
    {
      titulo: 'O atalho abre, mas não é segredo',
      texto: 'Mostre ⌘K em algum lugar visível, como no campo de busca do cabeçalho, e mantenha um botão que abre a paleta com o mouse.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Padrão combobox com listbox',
      texto: 'O campo é role="combobox" e a lista é role="listbox", com os grupos anunciados pelo rótulo. O foco nunca sai do campo: a opção ativa é informada por aria-activedescendant, e a pessoa continua digitando enquanto navega.',
    },
    {
      titulo: 'Nome acessível',
      texto: 'label dá nome ao diálogo, ao campo e à lista. O padrão é "Paleta de comandos"; troque quando a paleta tiver um propósito mais específico.',
    },
    {
      titulo: 'Foco e fundo',
      texto: 'Ao abrir, o foco vai para o campo e fica preso no diálogo; a página de trás não rola. Ao fechar, por Esc, clique fora ou escolha, o foco volta a quem abriu.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['↓ e ↑', 'Move a opção ativa, pulando as desabilitadas e dando a volta no fim.'],
          ['Home e End', 'Vai para a primeira e a última opção disponível.'],
          ['Enter', 'Escolhe a opção ativa e fecha a paleta.'],
          ['Esc', 'Fecha sem escolher.'],
          ['Qualquer letra', 'Filtra a lista e volta a opção ativa para o topo.'],
        ],
      },
    },
    {
      titulo: 'Itens desabilitados e lista vazia',
      texto: 'Itens desabilitados levam aria-disabled e não recebem a seleção. A mensagem de lista vazia é role="status", então é lida assim que a busca fica sem resultado.',
    },
  ],
  api: [
    {
      nome: 'CommandPalette',
      props: [
        { nome: 'open', tipo: 'boolean', obrigatoria: true, descricao: 'Se a paleta está aberta.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', obrigatoria: true, descricao: 'Chamado ao fechar por Esc, clique fora ou escolha.' },
        { nome: 'groups', tipo: 'CommandGroup[]', obrigatoria: true, descricao: 'Os grupos de comandos, na ordem em que aparecem.' },
        { nome: 'label', tipo: 'string', padrao: "'Paleta de comandos'", descricao: 'Nome acessível do diálogo, do campo e da lista.' },
        { nome: 'placeholder', tipo: 'string', padrao: "'Buscar…'", descricao: 'Texto do campo vazio.' },
        { nome: 'emptyText', tipo: 'ReactNode', padrao: "'Nada encontrado.'", descricao: 'Mensagem quando a busca não encontra nada.' },
        { nome: 'closeOnSelect', tipo: 'boolean', padrao: 'true', descricao: 'Fecha ao escolher um item.' },
        { nome: 'footer', tipo: 'ReactNode', descricao: 'Faixa fixa embaixo da lista.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do painel.' },
      ],
    },
    {
      nome: 'CommandGroup',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Rótulo do grupo. Precisa ser único.' },
        { nome: 'items', tipo: 'CommandItem[]', obrigatoria: true, descricao: 'Os comandos do grupo.' },
      ],
    },
    {
      nome: 'CommandItem',
      props: [
        { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador único na paleta.' },
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do comando.' },
        { nome: 'onSelect', tipo: '() => void', obrigatoria: true, descricao: 'O que acontece ao escolher.' },
        { nome: 'description', tipo: 'string', descricao: 'Texto menor, depois do nome. Também entra na busca.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do nome.' },
        { nome: 'shortcut', tipo: 'string[]', descricao: "Atalho mostrado no fim da linha: ['⌘', 'N']." },
        { nome: 'keywords', tipo: 'string', descricao: 'Palavras extras que também encontram o item.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o item sem deixar escolher.' },
      ],
    },
  ],
}

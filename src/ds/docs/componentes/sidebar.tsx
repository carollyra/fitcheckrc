import { Archive, Bookmark, Card, Chart, Clock, Crown, DocumentCopy, DocumentText, HambergerMenu, Lock, Setting2, User } from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { Sidebar, type SidebarGroup, type SidebarItem } from '../../components/Sidebar'
import type { ComponenteDoc } from '../tipos'

/** Moldura de altura fixa: cada exemplo mostra a barra dentro de uma tela em miniatura. */
function Moldura({ children, estreita = false }: { children: ReactNode; estreita?: boolean }) {
  return (
    <div
      className={
        'relative mx-auto flex h-[420px] w-full rounded-ds-md border border-ds-hairline bg-ds-base ' +
        (estreita ? 'max-w-[360px] flex-col overflow-hidden' : 'overflow-x-auto overflow-y-hidden')
      }
    >
      {children}
    </div>
  )
}

function Pagina({ titulo, children }: { titulo: string; children?: ReactNode }) {
  return (
    <div className="flex min-w-[200px] flex-1 flex-col gap-8 overflow-hidden p-24">
      <p className="ds-rotulo">Área logada</p>
      <p aria-live="polite" className="truncate text-ds-texto-grande font-semibold text-ds-strong">
        {titulo}
      </p>
      <div className="text-ds-legenda text-ds-subtle">{children}</div>
    </div>
  )
}

const Marca = () => <span className="text-ds-corpo font-semibold text-ds-strong">Fitcheck</span>

const secoes: { label: string; icon: SidebarItem['icon']; badge?: number | string }[] = [
  { label: 'Análises', icon: Chart, badge: 3 },
  { label: 'Currículos', icon: DocumentText },
  { label: 'Vagas salvas', icon: Bookmark },
  { label: 'Conta', icon: User },
]

/** Guarda a seção atual e devolve os grupos com o item ativo marcado. */
function useSecoes(inicial = 'Análises') {
  const [atual, setAtual] = useState(inicial)
  const itens: SidebarItem[] = secoes.map((secao) => ({ ...secao, active: secao.label === atual, onClick: () => setAtual(secao.label) }))
  const grupos: SidebarGroup[] = [{ items: itens }]
  return { atual, setAtual, itens, grupos }
}

function Basica() {
  const { atual, grupos } = useSecoes()
  return (
    <Moldura>
      <Sidebar label="Área logada, básica" header={<Marca />} groups={grupos} />
      <Pagina titulo={atual}>Escolha uma seção na barra ao lado.</Pagina>
    </Moldura>
  )
}

function Recolher() {
  const { atual, grupos } = useSecoes()
  const [recolhida, setRecolhida] = useState(false)
  return (
    <Moldura>
      <Sidebar label="Área logada, com recolher" header={<Marca />} groups={grupos} collapsed={recolhida} onCollapsedChange={setRecolhida} />
      <Pagina titulo={atual}>A barra está {recolhida ? 'recolhida' : 'expandida'}.</Pagina>
    </Moldura>
  )
}

function SoIcones() {
  const { atual, grupos } = useSecoes()
  return (
    <Moldura>
      <Sidebar label="Área logada, só ícones" groups={grupos} collapsed />
      <Pagina titulo={atual}>Passe o mouse ou leve o foco a um ícone para ver o nome.</Pagina>
    </Moldura>
  )
}

function Espiar() {
  const { atual, grupos } = useSecoes()
  return (
    <Moldura>
      <Sidebar label="Área logada, espiar" header={<Marca />} groups={grupos} collapsed peek />
      <Pagina titulo={atual}>A barra abre por cima desta área e o conteúdo não se mexe.</Pagina>
    </Moldura>
  )
}

function Redimensionavel() {
  const { atual, grupos } = useSecoes()
  const [largura, setLargura] = useState(240)
  return (
    <Moldura>
      <Sidebar label="Área logada, redimensionável" header={<Marca />} groups={grupos} resizable width={largura} onWidthChange={setLargura} minWidth={180} maxWidth={320} />
      <Pagina titulo={atual}>Largura da barra: {largura}px.</Pagina>
    </Moldura>
  )
}

function LadoDireito() {
  const { atual, grupos } = useSecoes()
  return (
    <Moldura>
      <Pagina titulo={atual}>A barra fica depois do conteúdo, com a borda virada para ele.</Pagina>
      <Sidebar label="Área logada, à direita" side="right" header={<Marca />} groups={grupos} />
    </Moldura>
  )
}

function Carregando() {
  const { atual, grupos } = useSecoes()
  const [carregando, setCarregando] = useState(true)
  const recarregar = () => {
    setCarregando(true)
    window.setTimeout(() => setCarregando(false), 1600)
  }
  return (
    <Moldura>
      <Sidebar label="Área logada, carregando" header={<Marca />} groups={grupos} loading={carregando} />
      <Pagina titulo={carregando ? 'Carregando' : atual}>
        <Button size="sm" variant="tertiary" onClick={carregando ? () => setCarregando(false) : recarregar}>
          {carregando ? 'Mostrar itens' : 'Carregar de novo'}
        </Button>
      </Pagina>
    </Moldura>
  )
}

const versoes = Array.from({ length: 18 }, (_, indice) => `Versão ${indice + 1}`)

function RolagemAteOAtivo() {
  const [atual, setAtual] = useState('Versão 16')
  const grupos: SidebarGroup[] = [
    {
      title: 'Versões do currículo',
      items: versoes.map((nome) => ({ label: nome, icon: DocumentCopy, active: nome === atual, onClick: () => setAtual(nome) })),
    },
  ]
  return (
    <Moldura>
      <Sidebar label="Versões do currículo" header={<Marca />} groups={grupos} />
      <Pagina titulo={atual}>
        <div className="flex flex-wrap gap-8">
          <Button size="sm" variant="tertiary" onClick={() => setAtual('Versão 1')}>
            Ir para a primeira
          </Button>
          <Button size="sm" variant="tertiary" onClick={() => setAtual('Versão 18')}>
            Ir para a última
          </Button>
        </div>
      </Pagina>
    </Moldura>
  )
}

function TelasDeslizantes() {
  const [atual, setAtual] = useState('Análises')
  const item = (label: string, icon: SidebarItem['icon'], items?: SidebarItem[]): SidebarItem => ({
    label,
    icon,
    items,
    active: !items && label === atual,
    onClick: items ? undefined : () => setAtual(label),
  })
  const grupos: SidebarGroup[] = [
    {
      items: [
        item('Análises', Chart),
        item('Currículos', DocumentText, [item('Todos os currículos', DocumentText), item('Versões por vaga', DocumentCopy), item('Arquivados', Archive)]),
        item('Vagas salvas', Bookmark),
        item('Conta', User, [item('Perfil', User), item('Plano e cobrança', Card), item('Privacidade', Lock)]),
      ],
    },
  ]
  return (
    <Moldura>
      <Sidebar label="Área logada, com submenus" header={<Marca />} groups={grupos} />
      <Pagina titulo={atual}>Currículos e Conta abrem uma segunda tela dentro da barra.</Pagina>
    </Moldura>
  )
}

function Completo() {
  const [atual, setAtual] = useState('Análises')
  const [recolhida, setRecolhida] = useState(false)
  const item = (label: string, icon: SidebarItem['icon'], resto: Partial<SidebarItem> = {}): SidebarItem => ({
    label,
    icon,
    active: label === atual,
    onClick: () => setAtual(label),
    ...resto,
  })
  const grupos: SidebarGroup[] = [
    { title: 'Trabalho', items: [item('Análises', Chart, { badge: 3 }), item('Currículos', DocumentText), item('Vagas salvas', Bookmark), item('Histórico', Clock)] },
    {
      title: 'Conta',
      collapsible: true,
      items: [item('Perfil', User), item('Plano', Crown, { badge: 'Pro' }), item('Preferências', Setting2), item('Cobrança', Card, { disabled: true })],
    },
  ]
  return (
    <Moldura>
      <Sidebar
        label="Área logada, completa"
        header={<Marca />}
        groups={grupos}
        collapsed={recolhida}
        onCollapsedChange={setRecolhida}
        resizable
        footer={
          recolhida ? (
            <span className="sr-only">Plano Grátis: 3 análises por dia</span>
          ) : (
            <div className="flex flex-col gap-2 px-8">
              <span className="text-ds-legenda font-medium text-ds-strong">Plano Grátis</span>
              <span className="text-ds-pequeno text-ds-subtle">3 análises por dia</span>
            </div>
          )
        }
      />
      <Pagina titulo={atual}>Grupos com título, um grupo que recolhe, contagem, selo, item indisponível, rodapé e alça de largura.</Pagina>
    </Moldura>
  )
}

function Mobile({ modo }: { modo: 'drawer' | 'fullscreen' }) {
  const { atual, grupos } = useSecoes()
  const [aberta, setAberta] = useState(false)
  return (
    <Moldura estreita>
      <div className="flex h-56 shrink-0 items-center gap-8 border-b border-ds-hairline px-12">
        <Button iconOnly={HambergerMenu} variant="ghost" size="sm" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={aberta} onClick={() => setAberta(true)} />
        <Marca />
      </div>
      <Pagina titulo={atual}>Toque no botão de menu para abrir a navegação.</Pagina>
      <Sidebar label="Menu da área logada" mode={modo} contained open={aberta} onOpenChange={setAberta} header={<Marca />} groups={grupos} />
    </Moldura>
  )
}

export const doc: ComponenteDoc = {
  slug: 'sidebar',
  titulo: 'Sidebar',
  descricao: 'Navegação lateral da área logada: recolhe, muda de largura, abre submenus e vira gaveta no celular.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: Recolher,
    codigo: `
const [recolhida, setRecolhida] = useState(false)

<Sidebar
  label="Área logada"
  header={<Marca />}
  collapsed={recolhida}
  onCollapsedChange={setRecolhida}
  groups={[
    {
      items: [
        { label: 'Análises', icon: Chart, to: '/analises', active: true, badge: 3 },
        { label: 'Currículos', icon: DocumentText, to: '/curriculos' },
        { label: 'Vagas salvas', icon: Bookmark, to: '/vagas' },
        { label: 'Conta', icon: User, to: '/conta' },
      ],
    },
  ]}
/>
`,
  },
  Vitrine: () => (
    <div className="flex h-[150px] w-[240px] overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-base">
      <Sidebar
        label="Miniatura da barra lateral"
        className="w-full"
        scrollToActive={false}
        groups={[
          {
            items: [
              { label: 'Análises', icon: Chart, active: true, badge: 3 },
              { label: 'Currículos', icon: DocumentText },
              { label: 'Vagas salvas', icon: Bookmark },
            ],
          },
        ]}
      />
    </div>
  ),
  instalacao: {
    principal: `import { Sidebar } from '@/ds'`,
    granular: `import { Sidebar } from '@/ds/components/Sidebar'`,
  },
  uso: `
import { Sidebar } from '@/ds'
import { Bookmark, Chart, DocumentText, User } from 'iconsax-react'

export function AreaLogada({ children }) {
  return (
    <div className="flex h-dvh">
      <Sidebar
        label="Área logada"
        groups={[
          {
            items: [
              { label: 'Análises', icon: Chart, to: '/analises', active: true },
              { label: 'Currículos', icon: DocumentText, to: '/curriculos' },
              { label: 'Vagas salvas', icon: Bookmark, to: '/vagas' },
              { label: 'Conta', icon: User, to: '/conta' },
            ],
          },
        ]}
      />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  )
}
`,
  quandoUsar: [
    'Para a navegação principal de uma área logada, com quatro ou mais destinos.',
    'Quando os destinos se agrupam por assunto e a pessoa alterna entre eles o tempo todo.',
    'Quando a tela tem largura para manter a navegação sempre à vista; no celular, ela vira gaveta.',
  ],
  quandoNaoUsar: [
    'Para duas ou três seções de uma mesma página: use Tabs.',
    'Para o site público e a landing: use Navbar.',
    'Para o índice de um texto longo: use TableOfContents.',
    'Para ações (salvar, excluir): a barra leva a lugares, não executa comandos.',
  ],
  exemplos: [
    {
      titulo: 'Básica',
      descricao: 'Um grupo de itens com ícone e rótulo. O item da página atual fica marcado e leva aria-current.',
      disposicao: 'livre',
      codigo: `
<Sidebar
  label="Área logada"
  header={<Marca />}
  groups={[
    {
      items: [
        { label: 'Análises', icon: Chart, to: '/analises', active: true, badge: 3 },
        { label: 'Currículos', icon: DocumentText, to: '/curriculos' },
        { label: 'Vagas salvas', icon: Bookmark, to: '/vagas' },
        { label: 'Conta', icon: User, to: '/conta' },
      ],
    },
  ]}
/>
`,
      Preview: Basica,
    },
    {
      titulo: 'Recolher/expandir',
      descricao: 'Com onCollapsedChange, o topo ganha o botão que alterna entre a barra inteira e a faixa de ícones.',
      disposicao: 'livre',
      codigo: `
const [recolhida, setRecolhida] = useState(false)

<Sidebar label="Área logada" header={<Marca />} groups={grupos} collapsed={recolhida} onCollapsedChange={setRecolhida} />
`,
      Preview: Recolher,
    },
    {
      titulo: 'Só ícones',
      descricao: 'Com collapsed e sem o botão, a barra fica sempre estreita. O nome de cada item aparece numa dica ao lado e continua sendo lido pelo leitor de tela.',
      disposicao: 'livre',
      codigo: `<Sidebar label="Área logada" groups={grupos} collapsed />`,
      Preview: SoIcones,
    },
    {
      titulo: 'Espiar no hover',
      descricao: 'Com peek, a barra recolhida abre por cima do conteúdo enquanto o mouse ou o foco estiver nela, sem empurrar a página.',
      disposicao: 'livre',
      codigo: `<Sidebar label="Área logada" header={<Marca />} groups={grupos} collapsed peek />`,
      Preview: Espiar,
    },
    {
      titulo: 'Redimensionável',
      descricao: 'A alça na borda muda a largura por arrasto ou pelas setas, dentro dos limites. Dois cliques voltam à largura inicial.',
      disposicao: 'livre',
      codigo: `
const [largura, setLargura] = useState(240)

<Sidebar
  label="Área logada"
  header={<Marca />}
  groups={grupos}
  resizable
  width={largura}
  onWidthChange={setLargura}
  minWidth={180}
  maxWidth={320}
/>
`,
      Preview: Redimensionavel,
    },
    {
      titulo: 'Lado direito',
      descricao: 'side="right" vira a borda, a alça e a dica para o outro lado. A posição no layout é de quem usa: a barra vem depois do conteúdo.',
      disposicao: 'livre',
      codigo: `
<div className="flex">
  <main className="flex-1">…</main>
  <Sidebar label="Área logada" side="right" header={<Marca />} groups={grupos} />
</div>
`,
      Preview: LadoDireito,
    },
    {
      titulo: 'Carregando (skeleton)',
      descricao: 'Enquanto os itens não chegam, loading mostra linhas de esqueleto e marca a navegação com aria-busy.',
      disposicao: 'livre',
      codigo: `<Sidebar label="Área logada" header={<Marca />} groups={grupos} loading={carregando} />`,
      Preview: Carregando,
    },
    {
      titulo: 'Rolagem automática até o item ativo',
      descricao: 'Em listas longas, a barra rola sozinha até o item ativo quando aparece e quando ele muda. Só a lista rola, a página fica onde está.',
      disposicao: 'livre',
      codigo: `
const [atual, setAtual] = useState('Versão 16')

<Sidebar
  label="Versões do currículo"
  groups={[
    {
      title: 'Versões do currículo',
      items: versoes.map((nome) => ({
        label: nome,
        icon: DocumentCopy,
        active: nome === atual,
        onClick: () => setAtual(nome),
      })),
    },
  ]}
/>
`,
      Preview: RolagemAteOAtivo,
    },
    {
      titulo: 'Telas deslizantes',
      descricao: 'Um item com items abre uma segunda tela dentro da barra, que entra deslizando e traz um botão Voltar. O foco acompanha a troca nos dois sentidos.',
      disposicao: 'livre',
      codigo: `
<Sidebar
  label="Área logada"
  header={<Marca />}
  groups={[
    {
      items: [
        { label: 'Análises', icon: Chart, to: '/analises', active: true },
        {
          label: 'Currículos',
          icon: DocumentText,
          items: [
            { label: 'Todos os currículos', icon: DocumentText, to: '/curriculos' },
            { label: 'Versões por vaga', icon: DocumentCopy, to: '/curriculos/versoes' },
            { label: 'Arquivados', icon: Archive, to: '/curriculos/arquivados' },
          ],
        },
        { label: 'Vagas salvas', icon: Bookmark, to: '/vagas' },
        {
          label: 'Conta',
          icon: User,
          items: [
            { label: 'Perfil', icon: User, to: '/conta' },
            { label: 'Plano e cobrança', icon: Card, to: '/conta/plano' },
            { label: 'Privacidade', icon: Lock, to: '/conta/privacidade' },
          ],
        },
      ],
    },
  ]}
/>
`,
      Preview: TelasDeslizantes,
    },
    {
      titulo: 'Exemplo completo',
      descricao: 'A área logada do Fitcheck: grupos com título, um grupo que recolhe, contagem, selo, item indisponível, rodapé, botão de recolher e alça de largura.',
      disposicao: 'livre',
      codigo: `
<Sidebar
  label="Área logada"
  header={<Marca />}
  collapsed={recolhida}
  onCollapsedChange={setRecolhida}
  resizable
  groups={[
    {
      title: 'Trabalho',
      items: [
        { label: 'Análises', icon: Chart, to: '/analises', active: true, badge: 3 },
        { label: 'Currículos', icon: DocumentText, to: '/curriculos' },
        { label: 'Vagas salvas', icon: Bookmark, to: '/vagas' },
        { label: 'Histórico', icon: Clock, to: '/historico' },
      ],
    },
    {
      title: 'Conta',
      collapsible: true,
      items: [
        { label: 'Perfil', icon: User, to: '/conta' },
        { label: 'Plano', icon: Crown, to: '/conta/plano', badge: 'Pro' },
        { label: 'Preferências', icon: Setting2, to: '/conta/preferencias' },
        { label: 'Cobrança', icon: Card, disabled: true },
      ],
    },
  ]}
  footer={<PlanoAtual />}
/>
`,
      Preview: Completo,
    },
    {
      titulo: 'Mobile (gaveta)',
      descricao: 'Com mode="drawer", a barra some do layout e abre por cima do conteúdo, com fundo escurecido. Fecha no Esc, no toque fora, no botão de fechar e ao escolher um item.',
      disposicao: 'livre',
      codigo: `
const [aberta, setAberta] = useState(false)

<Button iconOnly={HambergerMenu} variant="ghost" aria-label="Abrir menu" aria-haspopup="dialog" aria-expanded={aberta} onClick={() => setAberta(true)} />
<Sidebar label="Menu da área logada" mode="drawer" open={aberta} onOpenChange={setAberta} header={<Marca />} groups={grupos} />
`,
      Preview: () => <Mobile modo="drawer" />,
    },
    {
      titulo: 'Tela cheia no mobile',
      descricao: 'Com mode="fullscreen", o menu ocupa a tela inteira, sem fundo escurecido. Bom para navegações longas em telas pequenas.',
      disposicao: 'livre',
      codigo: `
const [aberta, setAberta] = useState(false)

<Sidebar label="Menu da área logada" mode="fullscreen" open={aberta} onOpenChange={setAberta} header={<Marca />} groups={grupos} />
`,
      Preview: () => <Mobile modo="fullscreen" />,
    },
  ],
  secoes: [
    {
      titulo: 'Dentro de uma moldura',
      descricao: 'Nos exemplos desta página a gaveta fica presa à moldura, para não cobrir a documentação.',
      topicos: [
        {
          titulo: 'A prop contained',
          texto: 'Por padrão, a gaveta e a tela cheia vão para um portal no fim do body, cobrem a janela e travam a rolagem da página. Com contained, elas ficam presas ao ancestral posicionado mais próximo, que precisa de position: relative e overflow: hidden. Use só em previews e protótipos.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Rótulos e ícones',
      texto: 'Um substantivo curto por item e um ícone que continue reconhecível sozinho, porque no modo estreito é só ele que aparece.',
    },
    {
      titulo: 'Um item ativo',
      texto: 'Só um item leva active de cada vez: o da página em que a pessoa está. Dentro de um submenu, o ativo é o destino final, não o item que abriu a tela.',
    },
    {
      titulo: 'Submenus rasos',
      texto: 'As telas deslizantes aceitam vários níveis, mas pare no segundo. Se a navegação pede mais, reorganize os grupos.',
    },
    {
      titulo: 'Largura',
      texto: 'O padrão é 240px e a faixa de ícones tem 64px. Ao permitir o arrasto, mantenha o mínimo em que os rótulos mais comuns ainda cabem sem cortar.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo da navegação',
      texto: 'A lista fica dentro de um nav com o nome da prop label. Se a página tem mais de uma navegação, dê um nome diferente a cada uma: "Área logada", "Versões do currículo".',
    },
    {
      titulo: 'Item atual e indisponível',
      texto: 'O item ativo leva aria-current="page". O indisponível leva aria-disabled, perde o destino e continua no caminho do Tab, para ser anunciado.',
    },
    {
      titulo: 'Modo estreito',
      texto: 'Os rótulos continuam no HTML, escondidos só da vista, então o nome acessível de cada item não muda. A dica visual é decorativa. O botão de recolher informa o estado por aria-expanded e muda o próprio nome.',
    },
    {
      titulo: 'Alça de largura',
      texto: 'A alça é um role="separator" focável, com aria-orientation="vertical", aria-controls apontando para a navegação e aria-valuenow, aria-valuemin e aria-valuemax em pixels.',
    },
    {
      titulo: 'Gaveta e tela cheia',
      texto: 'Abrem como role="dialog" com aria-modal: o foco entra no painel, fica preso nele e volta ao botão que abriu quando fecha. O botão que abre deve levar aria-haspopup="dialog" e aria-expanded.',
    },
    {
      titulo: 'Carregando',
      texto: 'A navegação leva aria-busy e um aviso role="status" diz "Carregando navegação". As linhas de esqueleto ficam fora da árvore de acessibilidade.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Anda pelos controles da barra na ordem: botão de recolher, itens, rodapé e alça.'],
          ['Enter', 'Segue o link, abre o submenu ou aciona o Voltar.'],
          ['Espaço', 'Aciona os itens que são botões, como os que abrem submenu.'],
          ['Seta para a direita / esquerda', 'Com o foco na alça, aumenta ou diminui a largura em 16px.'],
          ['Home / End', 'Com o foco na alça, vai para a largura mínima ou máxima.'],
          ['Esc', 'Fecha a gaveta ou a tela cheia e devolve o foco a quem abriu.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A troca de tela desliza 24px e a gaveta entra pela lateral. Com a preferência por menos movimento, as duas viram um fade, a largura muda sem transição e a rolagem até o item ativo é instantânea.',
    },
  ],
  api: [
    {
      nome: 'Sidebar',
      props: [
        { nome: 'groups', tipo: 'SidebarGroup[]', obrigatoria: true, descricao: 'Os grupos de itens, na ordem em que aparecem.' },
        { nome: 'label', tipo: 'string', padrao: "'Seções'", descricao: 'Nome da navegação para leitores de tela.' },
        { nome: 'collapsed', tipo: 'boolean', padrao: 'false', descricao: 'Mostra só os ícones, em 64px.' },
        { nome: 'onCollapsedChange', tipo: '(collapsed: boolean) => void', descricao: 'Com ela, o topo mostra o botão de recolher.' },
        { nome: 'peek', tipo: 'boolean', padrao: 'false', descricao: 'Recolhida, abre por cima do conteúdo no hover e no foco.' },
        { nome: 'side', tipo: "'left' | 'right'", padrao: "'left'", descricao: 'Lado da borda, da alça, da dica e da gaveta.' },
        { nome: 'resizable', tipo: 'boolean', padrao: 'false', descricao: 'Mostra a alça que muda a largura.' },
        { nome: 'width', tipo: 'number', descricao: 'Largura em px, no modo controlado.' },
        { nome: 'defaultWidth', tipo: 'number', padrao: '240', descricao: 'Largura inicial. Dois cliques na alça voltam a ela.' },
        { nome: 'onWidthChange', tipo: '(width: number) => void', descricao: 'Chamado a cada mudança de largura.' },
        { nome: 'minWidth', tipo: 'number', padrao: '200', descricao: 'Limite inferior da largura.' },
        { nome: 'maxWidth', tipo: 'number', padrao: '400', descricao: 'Limite superior da largura.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Troca os itens por linhas de esqueleto.' },
        { nome: 'scrollToActive', tipo: 'boolean', padrao: 'true', descricao: 'Rola a lista até o item ativo.' },
        { nome: 'mode', tipo: "'inline' | 'drawer' | 'fullscreen'", padrao: "'inline'", descricao: 'No layout, como gaveta ou em tela cheia.' },
        { nome: 'open', tipo: 'boolean', padrao: 'false', descricao: 'Abre a gaveta ou a tela cheia.' },
        { nome: 'onOpenChange', tipo: '(open: boolean) => void', descricao: 'Chamado quando a gaveta pede para fechar.' },
        { nome: 'contained', tipo: 'boolean', padrao: 'false', descricao: 'Prende a gaveta ao ancestral posicionado, sem portal.' },
        { nome: 'header', tipo: 'ReactNode', descricao: 'Topo da barra: marca ou seletor de conta.' },
        { nome: 'footer', tipo: 'ReactNode', descricao: 'Rodapé fixo no fim da barra.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do elemento raiz.' },
      ],
    },
    {
      nome: 'SidebarGroup',
      descricao: 'Formato de cada grupo da prop groups.',
      props: [
        { nome: 'items', tipo: 'SidebarItem[]', obrigatoria: true, descricao: 'Os itens do grupo.' },
        { nome: 'title', tipo: 'string', descricao: 'Título do grupo. Sem ele, os itens ficam soltos.' },
        { nome: 'collapsible', tipo: 'boolean', padrao: 'false', descricao: 'O título vira um botão que abre e fecha o grupo.' },
        { nome: 'defaultOpen', tipo: 'boolean', padrao: 'true', descricao: 'Estado inicial do grupo que recolhe.' },
      ],
    },
    {
      nome: 'SidebarItem',
      descricao: 'Formato de cada item. Com to ou href é um link; sem eles, um botão.',
      props: [
        { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Texto do item e nome acessível.' },
        { nome: 'icon', tipo: 'Icon', obrigatoria: true, descricao: 'Ícone iconsax. Fica preenchido no item ativo.' },
        { nome: 'to', tipo: 'string', descricao: 'Rota interna (react-router).' },
        { nome: 'href', tipo: 'string', descricao: 'Endereço de um link comum.' },
        { nome: 'onClick', tipo: '() => void', descricao: 'Chamado ao acionar o item.' },
        { nome: 'active', tipo: 'boolean', padrao: 'false', descricao: 'Página atual: marca o item e leva aria-current.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga o item e tira o destino, mantendo o foco.' },
        { nome: 'badge', tipo: 'number | string', descricao: 'Contagem (número) ou selo curto (texto).' },
        { nome: 'items', tipo: 'SidebarItem[]', descricao: 'Submenu: o item abre uma tela deslizante com estes itens.' },
      ],
    },
  ],
}

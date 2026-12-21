import {
  Briefcase,
  Chart,
  Clock,
  DocumentText,
  Element3,
  Home2,
  MessageQuestion,
  MessageText1,
  Profile,
  Setting2,
  Tag,
  TickCircle,
} from 'iconsax-react'
import { useState, type ReactNode } from 'react'
import { Breadcrumbs, type BreadcrumbsSize } from '../../components/Breadcrumbs'
import { Button } from '../../components/Button'
import { Footer } from '../../components/Footer'
import { Link, type LinkSize, type LinkVariant } from '../../components/Link'
import { Navbar } from '../../components/Navbar'
import { Pagination, type PaginationSize } from '../../components/Pagination'
import { Sidebar, type SidebarGroup } from '../../components/Sidebar'
import { Tabs, type TabsSize } from '../../components/Tabs'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const TAMANHOS = ['sm', 'md', 'lg'] as const

const anular = (evento: { preventDefault: () => void }) => evento.preventDefault()

/* ---------------------------------- Navbar ---------------------------------- */

const marca = (
  <a href="#topo" onClick={anular} className="ds-foco rounded-ds-xs text-ds-headline text-ds-fg">
    Fitcheck
  </a>
)

const linksDaBarra = [
  { label: 'Análise', href: '#analise', active: true },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Preços', href: '#precos' },
]

const acoesDaBarra = (
  <>
    <Button variant="ghost" size="sm">
      Entrar
    </Button>
    <Button size="sm">Analisar currículo</Button>
  </>
)

/** Fundo com a grade técnica, para o vidro da barra ter o que desfocar. */
function Palco({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={`ds-grade relative isolate overflow-hidden bg-ds-bg ${className ?? ''}`}>{children}</div>
}

function PaginaNavbar() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0!"
        descricao="Role dentro da moldura: a barra começa transparente e, depois de 8px, vira uma pílula de vidro com borda fina."
        codigo={`
import { Navbar } from '@/ds/components/Navbar'
import { Button } from '@/ds/components/Button'

<Navbar
  brand={<a href="/">Fitcheck</a>}
  links={[
    { label: 'Análise', to: '/analise', active: true },
    { label: 'Como funciona', to: '/como-funciona' },
    { label: 'Preços', to: '/precos' },
  ]}
  actions={
    <>
      <Button variant="ghost" size="sm">Entrar</Button>
      <Button size="sm">Analisar currículo</Button>
    </>
  }
/>
`}
      >
        <div tabIndex={0} role="group" aria-label="Página de exemplo com rolagem" style={{ height: 420 }} className="ds-foco relative isolate overflow-y-auto">
          <Navbar brand={marca} links={linksDaBarra} actions={acoesDaBarra} />
          <Palco className="-mt-64 px-24 pt-128 pb-48">
            <div className="mx-auto flex max-w-ds-prosa flex-col items-center gap-12 text-center">
              <p className="text-ds-title1 text-ds-fg">
                Seu currículo, <span className="ds-destaque">sob medida</span> para a vaga
              </p>
              <p className="text-ds-subheadline text-ds-fg-muted">Role para ver a barra mudar de estado.</p>
            </div>
          </Palco>
          <div className="flex flex-col gap-16 p-24">
            {['Aderência à vaga', 'Palavras-chave que faltam', 'Sugestões de ajuste', 'Edição por chat', 'Versão final em PDF'].map((titulo) => (
              <div key={titulo} className="flex flex-col gap-8 rounded-ds-lg border border-ds-border bg-ds-surface p-20">
                <p className="text-ds-headline text-ds-fg">{titulo}</p>
                <div className="h-8 w-2/3 rounded-ds-full bg-ds-bg-muted" />
                <div className="h-8 w-1/2 rounded-ds-full bg-ds-bg-muted" />
              </div>
            ))}
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A barra aceita só a marca, marca com links, ou o conjunto completo com ações.">
        <Exemplo disposicao="livre" className="p-0!">
          <Palco className="flex flex-col gap-8 py-16">
            <Navbar sticky={false} brand={marca} links={linksDaBarra} actions={acoesDaBarra} />
            <Navbar sticky={false} brand={marca} links={linksDaBarra} />
            <Navbar sticky={false} brand={marca} actions={acoesDaBarra} />
          </Palco>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="No topo e depois de rolar, lado a lado. A prop scrolled força o estado, o que serve para documentação e testes.">
        <Exemplo
          disposicao="livre"
          className="p-0!"
          codigo={`
<Navbar scrolled={false} brand={marca} links={links} actions={acoes} />
<Navbar scrolled brand={marca} links={links} actions={acoes} />
`}
        >
          <div className="grid gap-px bg-ds-border md:grid-cols-2">
            {[false, true].map((rolada) => (
              <Palco key={String(rolada)} className="flex h-160 flex-col justify-between pb-12">
                <Navbar sticky={false} scrolled={rolada} brand={marca} links={linksDaBarra} actions={acoesDaBarra} />
                <span className="text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">{rolada ? 'scrolled' : 'scrolled={false}'}</span>
              </Palco>
            ))}
          </div>
          <div className="border-t border-ds-border">
            {[false, true].map((rolada) => (
              <Palco key={String(rolada)} className="flex h-112 flex-col justify-between border-b border-ds-border pb-12 last:border-b-0">
                <Navbar sticky={false} scrolled={rolada} brand={marca} links={linksDaBarra} actions={acoesDaBarra} />
                <span className="text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">{rolada ? 'scrolled, largura cheia' : 'scrolled={false}, largura cheia'}</span>
              </Palco>
            ))}
          </div>
        </Exemplo>
        <Variantes colunas={4}>
          <Variante rotulo="link">
            <span className="inline-flex h-36 items-center rounded-ds-full px-12 text-ds-subheadline text-ds-fg-muted">Preços</span>
          </Variante>
          <Variante rotulo="link hover">
            <span className="inline-flex h-36 items-center rounded-ds-full bg-ds-hover px-12 text-ds-subheadline text-ds-fg">Preços</span>
          </Variante>
          <Variante rotulo="link focus-visible">
            <span className="inline-flex h-36 items-center rounded-ds-full px-12 text-ds-subheadline text-ds-fg-muted outline-2 outline-offset-2 outline-ds-focus">Preços</span>
          </Variante>
          <Variante rotulo="link ativo">
            <span className="inline-flex h-36 items-center rounded-ds-full px-12 text-ds-subheadline font-medium text-ds-fg">Análise</span>
          </Variante>
        </Variantes>
      </Secao>

      <Secao
        titulo="Menu mobile"
        descricao="Quando o contêiner tem menos de 768px, links e ações vão para um painel. Ao abrir, o foco entra no primeiro link; Esc fecha e devolve o foco ao botão."
      >
        <Exemplo fundo="suave">
          <div style={{ width: 360, height: 400 }} className="relative isolate max-w-full overflow-y-auto rounded-ds-lg border border-ds-border bg-ds-bg">
            <Navbar brand={marca} links={linksDaBarra} actions={acoesDaBarra} />
            <div className="flex flex-col gap-12 p-20">
              {[1, 2, 3, 4, 5].map((linha) => (
                <div key={linha} className="h-72 rounded-ds-md bg-ds-bg-muted" />
              ))}
            </div>
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Os links ficam dentro de um nav com nome e o link da página atual leva aria-current="page". O botão do menu informa aria-expanded e
          aria-controls. Com movimento reduzido, a troca de estado acontece sem transição.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'brand', tipo: 'ReactNode', obrigatoria: true, descricao: 'Marca, à esquerda. Normalmente um link para a página inicial.' },
            { nome: 'links', tipo: '{ label: string; href?: string; to?: string; active?: boolean }[]', padrao: '[]', descricao: 'Links principais. Use to para rotas do app e href para o resto.' },
            { nome: 'actions', tipo: 'ReactNode', descricao: 'Ações à direita. No menu mobile vão para o fim do painel, em largura total, e fecham o menu ao serem acionadas.' },
            { nome: 'scrolled', tipo: 'boolean', descricao: 'Força o estado. Sem a prop, a barra observa a rolagem sozinha.' },
            { nome: 'scrollContainer', tipo: 'RefObject<HTMLElement | null>', descricao: 'Elemento que rola. Sem a prop, usa o ancestral com rolagem mais próximo ou a janela.' },
            { nome: 'sticky', tipo: 'boolean', padrao: 'true', descricao: 'Gruda no topo do contêiner de rolagem.' },
            { nome: 'label', tipo: 'string', padrao: "'Principal'", descricao: 'Nome da navegação para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no header.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------- Breadcrumbs -------------------------------- */

const trilha = [
  { label: 'Início', href: '#inicio' },
  { label: 'Análises', href: '#analises' },
  { label: 'Designer de produto', href: '#vaga' },
  { label: 'Aderência' },
]

const trilhaLonga = [
  { label: 'Início', href: '#inicio' },
  { label: 'Análises', href: '#analises' },
  { label: '2026', href: '#2026' },
  { label: 'Designer de produto na Nuvem', href: '#vaga' },
  { label: 'Currículo ajustado', href: '#curriculo' },
  { label: 'Palavras-chave' },
]

function PaginaBreadcrumbs() {
  return (
    <>
      <Exemplo
        descricao="A trilha abaixo tem seis níveis e mostra quatro. Clique nas reticências para abrir o caminho todo."
        codigo={`
import { Breadcrumbs } from '@/ds/components/Breadcrumbs'
import { Home2 } from 'iconsax-react'

<Breadcrumbs
  homeIcon={Home2}
  maxItems={4}
  items={[
    { label: 'Início', to: '/' },
    { label: 'Análises', to: '/analises' },
    { label: '2026', to: '/analises/2026' },
    { label: 'Designer de produto na Nuvem', to: '/analises/2026/nuvem' },
    { label: 'Currículo ajustado', to: '/analises/2026/nuvem/curriculo' },
    { label: 'Palavras-chave' },
  ]}
/>
`}
      >
        <div onClick={anular}>
          <Breadcrumbs homeIcon={Home2} maxItems={4} items={trilhaLonga} />
        </div>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={2}>
          <Variante rotulo="padrão">
            <Breadcrumbs items={trilha} />
          </Variante>
          <Variante rotulo="homeIcon">
            <Breadcrumbs homeIcon={Home2} items={trilha} />
          </Variante>
          <Variante rotulo='separator="/"'>
            <Breadcrumbs separator="/" items={trilha} />
          </Variante>
          <Variante rotulo="maxItems={3}">
            <Breadcrumbs maxItems={3} items={trilhaLonga} />
          </Variante>
          <Variante rotulo="ícone por item">
            <Breadcrumbs
              items={[
                { label: 'Análises', href: '#analises', icon: Chart },
                { label: 'Vagas', href: '#vagas', icon: Briefcase },
                { label: 'Etiquetas', icon: Tag },
              ]}
            />
          </Variante>
          <Variante rotulo="um nível">
            <Breadcrumbs homeIcon={Home2} items={[{ label: 'Início' }]} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: BreadcrumbsSize) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <Breadcrumbs size={tamanho} homeIcon={Home2} items={[trilha[0], trilha[1], trilha[3]]} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          <Variante rotulo="link">
            <span className="text-ds-footnote text-ds-fg-muted">Análises</span>
          </Variante>
          <Variante rotulo="link hover">
            <span className="text-ds-footnote text-ds-fg underline underline-offset-4">Análises</span>
          </Variante>
          <Variante rotulo="link focus-visible">
            <span className="rounded-ds-xs text-ds-footnote text-ds-fg-muted outline-2 outline-offset-2 outline-ds-focus">Análises</span>
          </Variante>
          <Variante rotulo="atual">
            <span className="text-ds-footnote font-medium text-ds-fg">Aderência</span>
          </Variante>
          <Variante rotulo="recolhido">
            <Breadcrumbs maxItems={2} items={trilha} />
          </Variante>
          <Variante rotulo="reticências hover">
            <span className="flex min-h-28 items-center rounded-ds-xs bg-ds-hover px-6 text-ds-footnote text-ds-fg">…</span>
          </Variante>
          <Variante rotulo="rótulo longo">
            <Breadcrumbs items={[{ label: 'Análises', href: '#a' }, { label: 'Pessoa desenvolvedora front-end sênior com foco em acessibilidade' }]} />
          </Variante>
          <Variante rotulo="expandido">
            <Breadcrumbs size="sm" items={trilha.slice(2)} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A trilha é um nav com nome e uma lista ordenada. O último item não é link e leva aria-current="page". Os separadores ficam fora da
          leitura e o botão das reticências diz quantos níveis esconde.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: '{ label: string; href?: string; to?: string; icon?: Icon }[]', obrigatoria: true, descricao: 'Do nível mais alto até a página atual. O último é a página atual.' },
            { nome: 'maxItems', tipo: 'number', padrao: '0', descricao: 'A partir de quantos itens o meio é recolhido em reticências. Zero nunca recolhe.' },
            { nome: 'homeIcon', tipo: 'Icon', descricao: 'Ícone do primeiro item, quando ele não traz o seu.' },
            { nome: 'separator', tipo: 'ReactNode', padrao: 'seta', descricao: 'Separador entre os itens.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Tamanho do texto: 12, 13 ou 15px.' },
            { nome: 'label', tipo: 'string', padrao: "'Trilha'", descricao: 'Nome da navegação para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no nav.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------- Tabs ----------------------------------- */

const abas = [
  { value: 'aderencia', label: 'Aderência', icon: Chart, content: 'Seu currículo cobre 78% dos requisitos da vaga. Faltam duas palavras-chave para passar de 85%.' },
  { value: 'etiquetas', label: 'Etiquetas', icon: Tag, count: 12, content: 'Doze palavras-chave da vaga. Nove já aparecem no currículo e três ainda não.' },
  { value: 'chat', label: 'Edição por chat', icon: MessageText1, content: 'Peça ajustes em linguagem natural e veja o currículo mudar ao lado.' },
  { value: 'historico', label: 'Histórico', icon: Clock, disabled: true, content: 'Versões anteriores.' },
]

const abasSimples = abas.map(({ value, label }) => ({ value, label })).slice(0, 3)

function PaginaTabs() {
  const [aba, setAba] = useState('aderencia')

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { Tabs } from '@/ds/components/Tabs'
import { Chart, Tag, MessageText1, Clock } from 'iconsax-react'

const [aba, setAba] = useState('aderencia')

<Tabs
  label="Resultado da análise"
  value={aba}
  onValueChange={setAba}
  items={[
    { value: 'aderencia', label: 'Aderência', icon: Chart, content: <Aderencia /> },
    { value: 'etiquetas', label: 'Etiquetas', icon: Tag, count: 12, content: <Etiquetas /> },
    { value: 'chat', label: 'Edição por chat', icon: MessageText1, content: <Chat /> },
    { value: 'historico', label: 'Histórico', icon: Clock, disabled: true },
  ]}
/>
`}
      >
        <Tabs label="Resultado da análise" value={aba} onValueChange={setAba} items={abas} />
        <p className="mt-16 font-ds-mono text-ds-caption1 text-ds-fg-subtle">value: {aba}</p>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Underline separa seções de uma página. Pill funciona como um seletor compacto, para trocar a visão de um mesmo conteúdo.">
        <Variantes colunas={2}>
          <Variante rotulo="underline">
            <Tabs label="Variante underline" items={abasSimples} />
          </Variante>
          <Variante rotulo="pill">
            <Tabs label="Variante pill" variant="pill" items={abasSimples} />
          </Variante>
          <Variante rotulo="underline fullWidth">
            <Tabs label="Underline em largura total" fullWidth items={abasSimples} className="w-full" />
          </Variante>
          <Variante rotulo="pill fullWidth">
            <Tabs label="Pill em largura total" variant="pill" fullWidth items={abasSimples} className="w-full" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: TabsSize) => (
            <Variante key={tamanho} rotulo={`underline ${tamanho}`}>
              <Tabs label={`Underline ${tamanho}`} size={tamanho} items={abasSimples.slice(0, 2)} />
            </Variante>
          ))}
          {TAMANHOS.map((tamanho: TabsSize) => (
            <Variante key={tamanho} rotulo={`pill ${tamanho}`}>
              <Tabs label={`Pill ${tamanho}`} variant="pill" size={tamanho} items={abasSimples.slice(0, 2)} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Com ícone e contador">
        <Exemplo
          codigo={`
<Tabs
  variant="pill"
  label="Etiquetas da vaga"
  items={[
    { value: 'todas', label: 'Todas', count: 12 },
    { value: 'presentes', label: 'Presentes', icon: TickCircle, count: 9 },
    { value: 'faltando', label: 'Faltando', icon: Tag, count: 3 },
  ]}
/>
`}
        >
          <Tabs
            variant="pill"
            label="Etiquetas da vaga"
            items={[
              { value: 'todas', label: 'Todas', count: 12 },
              { value: 'presentes', label: 'Presentes', icon: TickCircle, count: 9 },
              { value: 'faltando', label: 'Faltando', icon: Tag, count: 3 },
            ]}
          />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <span className="inline-flex h-40 items-center text-ds-subheadline font-medium text-ds-fg-muted">Etiquetas</span>
          </Variante>
          <Variante rotulo="hover">
            <span className="inline-flex h-40 items-center text-ds-subheadline font-medium text-ds-fg">Etiquetas</span>
          </Variante>
          <Variante rotulo="selecionada">
            <span className="relative inline-flex h-40 items-center text-ds-subheadline font-medium text-ds-fg">
              Etiquetas
              <span className="absolute inset-x-0 bottom-0 h-2 rounded-ds-full bg-ds-fg" />
            </span>
          </Variante>
          <Variante rotulo="focus-visible">
            <span className="inline-flex h-40 items-center rounded-ds-xs px-4 text-ds-subheadline font-medium text-ds-fg outline-2 outline-offset-2 outline-ds-focus">
              Etiquetas
            </span>
          </Variante>
          <Variante rotulo="disabled">
            <span className="inline-flex h-40 items-center text-ds-subheadline font-medium text-ds-fg-disabled">Histórico</span>
          </Variante>
          <Variante rotulo="pill selecionada">
            <span className="inline-flex rounded-ds-full bg-ds-bg-muted p-4">
              <span className="inline-flex h-32 items-center rounded-ds-full bg-ds-surface-raised px-14 text-ds-subheadline font-medium text-ds-fg shadow-ds-1">Etiquetas</span>
            </span>
          </Variante>
          <Variante rotulo="pill hover">
            <span className="inline-flex rounded-ds-full bg-ds-bg-muted p-4">
              <span className="inline-flex h-32 items-center rounded-ds-full px-14 text-ds-subheadline font-medium text-ds-fg">Etiquetas</span>
            </span>
          </Variante>
          <Variante rotulo="pill disabled">
            <span className="inline-flex rounded-ds-full bg-ds-bg-muted p-4">
              <span className="inline-flex h-32 items-center rounded-ds-full px-14 text-ds-subheadline font-medium text-ds-fg-disabled">Histórico</span>
            </span>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Segue o padrão de abas com ativação automática: Tab entra na aba selecionada, as setas esquerda e direita trocam de aba, Home e End vão
          para a primeira e a última, e as desabilitadas são puladas. O painel recebe foco logo depois da lista, para o conteúdo ser lido sem
          passar pelas outras abas.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: 'TabItem[]', obrigatoria: true, descricao: 'Abas, na ordem em que aparecem.' },
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do grupo de abas para leitores de tela.' },
            { nome: 'value', tipo: 'string', descricao: 'Aba selecionada, no modo controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: 'primeira aba livre', descricao: 'Aba inicial, no modo não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado quando a aba muda.' },
            { nome: 'variant', tipo: "'underline' | 'pill'", padrao: "'underline'", descricao: 'Linha com indicador deslizante ou seletor em pílula.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura das abas.' },
            { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'As abas dividem a largura disponível por igual.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no contêiner.' },
          ]}
        />
        <Props
          titulo="TabItem"
          linhas={[
            { nome: 'value', tipo: 'string', obrigatoria: true, descricao: 'Identificador da aba.' },
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Texto da aba.' },
            { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
            { nome: 'count', tipo: 'number', descricao: 'Contador em mono ao lado do texto.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Aba indisponível: não recebe clique e é pulada pelas setas.' },
            { nome: 'content', tipo: 'ReactNode', descricao: 'Conteúdo do painel. Sem ele, o painel fica por conta de quem usa.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* -------------------------------- Pagination -------------------------------- */

function PaginaPagination() {
  const [pagina, setPagina] = useState(3)

  return (
    <>
      <Exemplo
        codigo={`
import { Pagination } from '@/ds/components/Pagination'

const [pagina, setPagina] = useState(3)

<Pagination count={12} page={pagina} onPageChange={setPagina} />
`}
      >
        <div className="flex flex-col items-center gap-16">
          <Pagination count={12} page={pagina} onPageChange={setPagina} />
          <p className="text-ds-footnote text-ds-fg-muted">
            Análises {(pagina - 1) * 10 + 1} a {pagina * 10} de 120
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A versão compacta troca os números por um resumo. Em telas estreitas, a versão completa se comporta como a compacta.">
        <Variantes colunas={2}>
          <Variante rotulo="completa">
            <Pagination count={12} defaultPage={6} label="Paginação completa" />
          </Variante>
          <Variante rotulo="compact">
            <Pagination compact count={12} defaultPage={3} label="Paginação compacta" />
          </Variante>
          <Variante rotulo="siblings={0}">
            <Pagination count={12} defaultPage={6} siblings={0} label="Sem vizinhas" />
          </Variante>
          <Variante rotulo="poucas páginas">
            <Pagination count={5} defaultPage={2} label="Poucas páginas" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: PaginationSize) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <Pagination size={tamanho} count={3} defaultPage={2} label={`Paginação ${tamanho}`} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="Nas pontas, anterior ou próxima ficam desabilitadas, mas continuam alcançáveis pelo teclado.">
        <Variantes colunas={4}>
          <Variante rotulo="página">
            <span className="flex size-40 items-center justify-center rounded-ds-full text-ds-subheadline font-medium text-ds-fg-secondary">4</span>
          </Variante>
          <Variante rotulo="hover">
            <span className="flex size-40 items-center justify-center rounded-ds-full bg-ds-hover text-ds-subheadline font-medium text-ds-fg">4</span>
          </Variante>
          <Variante rotulo="pressed">
            <span className="flex size-40 items-center justify-center rounded-ds-full bg-ds-pressed text-ds-subheadline font-medium text-ds-fg">4</span>
          </Variante>
          <Variante rotulo="focus-visible">
            <span className="flex size-40 items-center justify-center rounded-ds-full text-ds-subheadline font-medium text-ds-fg-secondary outline-2 outline-offset-2 outline-ds-focus">4</span>
          </Variante>
          <Variante rotulo="atual">
            <span className="flex size-40 items-center justify-center rounded-ds-full bg-ds-fg text-ds-subheadline font-medium text-ds-fg-inverse">4</span>
          </Variante>
          <Variante rotulo="primeira página">
            <Pagination compact count={12} page={1} label="Na primeira página" />
          </Variante>
          <Variante rotulo="última página">
            <Pagination compact count={12} page={12} label="Na última página" />
          </Variante>
          <Variante rotulo="disabled">
            <Pagination compact disabled count={12} page={3} label="Paginação desabilitada" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A paginação é um nav com nome. Cada botão diz a página a que leva, a atual leva aria-current="page" e as reticências ficam fora da
          leitura. Na versão compacta, o resumo "3 de 12" é anunciado quando muda.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'count', tipo: 'number', obrigatoria: true, descricao: 'Total de páginas.' },
            { nome: 'page', tipo: 'number', descricao: 'Página atual, no modo controlado. Começa em 1.' },
            { nome: 'defaultPage', tipo: 'number', padrao: '1', descricao: 'Página inicial, no modo não controlado.' },
            { nome: 'onPageChange', tipo: '(page: number) => void', descricao: 'Chamado quando a página muda.' },
            { nome: 'siblings', tipo: 'number', padrao: '1', descricao: 'Quantas páginas aparecem de cada lado da atual.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Botões de 32, 40 ou 48px.' },
            { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Só anterior, resumo e próxima.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia toda a navegação.' },
            { nome: 'label', tipo: 'string', padrao: "'Paginação'", descricao: 'Nome da navegação para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no nav.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------- Sidebar ---------------------------------- */

const ITENS_DA_BARRA = [
  { id: 'painel', label: 'Painel', icon: Element3 },
  { id: 'analises', label: 'Análises', icon: Chart, badge: 4 },
  { id: 'curriculos', label: 'Currículos', icon: DocumentText },
  { id: 'vagas', label: 'Vagas salvas', icon: Briefcase, badge: 12 },
  { id: 'etiquetas', label: 'Etiquetas', icon: Tag },
  { id: 'chat', label: 'Edição por chat', icon: MessageText1, badge: 'Novo' },
  { id: 'historico', label: 'Histórico', icon: Clock, disabled: true },
  { id: 'ajustes', label: 'Ajustes', icon: Setting2 },
  { id: 'ajuda', label: 'Ajuda', icon: MessageQuestion },
]

function gruposDaBarra(ativo: string, aoEscolher: (id: string) => void = () => {}): SidebarGroup[] {
  const item = (id: string) => {
    const { id: chave, ...resto } = ITENS_DA_BARRA.find((linha) => linha.id === id)!
    return { ...resto, active: chave === ativo, onClick: () => aoEscolher(chave) }
  }
  return [
    { items: [item('painel')] },
    { title: 'Trabalho', items: [item('analises'), item('curriculos'), item('vagas')] },
    { title: 'Ferramentas', collapsible: true, items: [item('etiquetas'), item('chat'), item('historico')] },
    { title: 'Conta', collapsible: true, defaultOpen: false, items: [item('ajustes'), item('ajuda')] },
  ]
}

const cabecalhoDaBarra = <span className="text-ds-headline text-ds-fg">Fitcheck</span>

function RodapeDaBarra({ recolhida = false }: { recolhida?: boolean }) {
  return (
    <div className="flex items-center gap-10">
      <span className="flex size-32 shrink-0 items-center justify-center rounded-ds-full bg-ds-brand-subtle text-ds-brand-fg">
        <Profile size={16} color="currentColor" aria-hidden="true" />
      </span>
      {!recolhida && (
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-ds-footnote font-medium text-ds-fg">Carol Mendes</span>
          <span className="truncate text-ds-caption1 text-ds-fg-muted">Plano Sob medida</span>
        </span>
      )}
    </div>
  )
}

function PaginaSidebar() {
  const [ativo, setAtivo] = useState('analises')
  const [recolhida, setRecolhida] = useState(false)
  const titulo = ITENS_DA_BARRA.find((item) => item.id === ativo)?.label

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0!"
        codigo={`
import { Sidebar } from '@/ds/components/Sidebar'
import { Chart, DocumentText, Briefcase, Tag, MessageText1 } from 'iconsax-react'

const [recolhida, setRecolhida] = useState(false)

<Sidebar
  collapsed={recolhida}
  onCollapsedChange={setRecolhida}
  header={<span>Fitcheck</span>}
  footer={<Conta />}
  groups={[
    {
      title: 'Trabalho',
      items: [
        { label: 'Análises', icon: Chart, to: '/analises', active: true, badge: 4 },
        { label: 'Currículos', icon: DocumentText, to: '/curriculos' },
        { label: 'Vagas salvas', icon: Briefcase, to: '/vagas', badge: 12 },
      ],
    },
    {
      title: 'Ferramentas',
      collapsible: true,
      items: [
        { label: 'Etiquetas', icon: Tag, to: '/etiquetas' },
        { label: 'Edição por chat', icon: MessageText1, to: '/chat', badge: 'Novo' },
      ],
    },
  ]}
/>
`}
      >
        <div style={{ height: 480 }} className="flex">
          <Sidebar
            collapsed={recolhida}
            onCollapsedChange={setRecolhida}
            header={cabecalhoDaBarra}
            footer={<RodapeDaBarra recolhida={recolhida} />}
            groups={gruposDaBarra(ativo, setAtivo)}
          />
          <div className="flex min-w-0 flex-1 flex-col gap-12 p-24">
            <p className="text-ds-title3 text-ds-fg">{titulo}</p>
            <div className="h-8 w-2/3 rounded-ds-full bg-ds-bg-muted" />
            <div className="h-8 w-1/2 rounded-ds-full bg-ds-bg-muted" />
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Expandida mostra rótulos, títulos de grupo e selos. Recolhida fica só com os ícones: o nome aparece numa dica ao passar o mouse ou focar, e o selo vira um ponto.">
        <Variantes colunas={2}>
          <Variante rotulo="expandida" className="items-stretch">
            <div style={{ height: 420 }} className="overflow-hidden rounded-ds-md border border-ds-border">
              <Sidebar header={cabecalhoDaBarra} footer={<RodapeDaBarra />} groups={gruposDaBarra('painel')} label="Barra expandida" />
            </div>
          </Variante>
          <Variante rotulo="collapsed" className="items-stretch">
            <div style={{ height: 420 }} className="overflow-hidden rounded-ds-md border border-ds-border">
              <Sidebar collapsed footer={<RodapeDaBarra recolhida />} groups={gruposDaBarra('painel')} label="Barra recolhida" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          {[
            { rotulo: 'default', classe: 'text-ds-fg-secondary' },
            { rotulo: 'hover', classe: 'bg-ds-hover text-ds-fg' },
            { rotulo: 'pressed', classe: 'bg-ds-pressed text-ds-fg' },
            { rotulo: 'focus-visible', classe: 'text-ds-fg-secondary outline-2 outline-offset-2 outline-ds-focus' },
          ].map(({ rotulo, classe }) => (
            <Variante key={rotulo} rotulo={rotulo}>
              <span className={`flex h-36 w-full items-center gap-10 rounded-ds-sm px-10 text-ds-footnote ${classe}`}>
                <Chart size={16} color="currentColor" aria-hidden="true" />
                Análises
              </span>
            </Variante>
          ))}
          <Variante rotulo="ativo">
            <Sidebar className="h-auto w-full border-r-0 bg-transparent" groups={[{ items: [{ label: 'Análises', icon: Chart, active: true }] }]} label="Item ativo" />
          </Variante>
          <Variante rotulo="disabled">
            <Sidebar className="h-auto w-full border-r-0 bg-transparent" groups={[{ items: [{ label: 'Histórico', icon: Clock, disabled: true }] }]} label="Item desabilitado" />
          </Variante>
          <Variante rotulo="com contador">
            <Sidebar className="h-auto w-full border-r-0 bg-transparent" groups={[{ items: [{ label: 'Vagas', icon: Briefcase, badge: 12 }] }]} label="Item com contador" />
          </Variante>
          <Variante rotulo="com selo">
            <Sidebar className="h-auto w-full border-r-0 bg-transparent" groups={[{ items: [{ label: 'Chat', icon: MessageText1, badge: 'Novo' }] }]} label="Item com selo" />
          </Variante>
          <Variante rotulo="grupo aberto">
            <Sidebar className="h-auto w-full border-r-0 bg-transparent" groups={[{ title: 'Conta', collapsible: true, items: [{ label: 'Ajustes', icon: Setting2 }] }]} label="Grupo aberto" />
          </Variante>
          <Variante rotulo="grupo fechado">
            <Sidebar
              className="h-auto w-full border-r-0 bg-transparent"
              groups={[{ title: 'Conta', collapsible: true, defaultOpen: false, items: [{ label: 'Ajustes', icon: Setting2 }] }]}
              label="Grupo fechado"
            />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          A barra é um nav com nome e o item da página atual leva aria-current="page". O título de um grupo recolhível é um botão com
          aria-expanded, e os itens de um grupo fechado saem da ordem de tabulação. No modo recolhido, o nome de cada item continua disponível
          para leitores de tela.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'groups', tipo: 'SidebarGroup[]', obrigatoria: true, descricao: 'Grupos de itens, de cima para baixo.' },
            { nome: 'collapsed', tipo: 'boolean', padrao: 'false', descricao: 'Só os ícones, com o nome numa dica.' },
            { nome: 'onCollapsedChange', tipo: '(collapsed: boolean) => void', descricao: 'Com esta prop, a barra mostra o botão de recolher.' },
            { nome: 'header', tipo: 'ReactNode', descricao: 'Topo da barra: marca ou seletor de conta. Some no modo recolhido.' },
            { nome: 'footer', tipo: 'ReactNode', descricao: 'Rodapé fixo no fim da barra, depois de um divisor tracejado.' },
            { nome: 'label', tipo: 'string', padrao: "'Seções'", descricao: 'Nome da navegação para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no aside.' },
          ]}
        />
        <Props
          titulo="SidebarGroup"
          linhas={[
            { nome: 'items', tipo: 'SidebarItem[]', obrigatoria: true, descricao: 'Itens do grupo.' },
            { nome: 'title', tipo: 'string', descricao: 'Título do grupo. Sem título, os itens ficam soltos.' },
            { nome: 'collapsible', tipo: 'boolean', padrao: 'false', descricao: 'O título vira um botão que abre e fecha o grupo, com animação de altura.' },
            { nome: 'defaultOpen', tipo: 'boolean', padrao: 'true', descricao: 'Estado inicial de um grupo recolhível.' },
          ]}
        />
        <Props
          titulo="SidebarItem"
          linhas={[
            { nome: 'label', tipo: 'string', obrigatoria: true, descricao: 'Nome do item.' },
            { nome: 'icon', tipo: 'Icon', obrigatoria: true, descricao: 'Ícone iconsax. Fica preenchido quando o item está ativo.' },
            { nome: 'to', tipo: 'string', descricao: 'Rota interna (react-router).' },
            { nome: 'href', tipo: 'string', descricao: 'Endereço comum (âncora).' },
            { nome: 'onClick', tipo: '() => void', descricao: 'Sem to nem href, o item é um botão.' },
            { nome: 'active', tipo: 'boolean', padrao: 'false', descricao: 'Página atual.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Item indisponível.' },
            { nome: 'badge', tipo: 'number | string', descricao: 'Contador (número) ou selo curto (texto), em mono.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------------------------------- Footer ---------------------------------- */

const colunasDoRodape = [
  { title: 'Produto', links: [{ label: 'Análise de currículo', href: '#analise' }, { label: 'Etiquetas da vaga', href: '#etiquetas' }, { label: 'Edição por chat', href: '#chat' }] },
  { title: 'Empresa', links: [{ label: 'Sobre', href: '#sobre' }, { label: 'Preços', href: '#precos' }, { label: 'Blog', href: 'https://example.com', external: true }] },
  { title: 'Ajuda', links: [{ label: 'Central de ajuda', href: '#ajuda' }, { label: 'Fale com a gente', href: '#contato' }] },
]

const legais = [
  { label: 'Termos de uso', href: '#termos' },
  { label: 'Privacidade', href: '#privacidade' },
]

const marcaDoRodape = <span className="text-ds-headline text-ds-fg">Fitcheck</span>

function PaginaFooter() {
  const [variante, setVariante] = useState('completo')

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0!"
        codigo={`
import { Footer } from '@/ds/components/Footer'

<Footer
  brand={<Logo />}
  tagline="Seu currículo medido contra cada vaga."
  columns={[
    {
      title: 'Produto',
      links: [
        { label: 'Análise de currículo', to: '/analise' },
        { label: 'Edição por chat', to: '/chat' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre', to: '/sobre' },
        { label: 'Blog', href: 'https://example.com', external: true },
      ],
    },
  ]}
  legal={[
    { label: 'Termos de uso', to: '/termos' },
    { label: 'Privacidade', to: '/privacidade' },
  ]}
  copyright="© 2026 Fitcheck"
  version="v2.4.0"
  status={{ label: 'Operacional' }}
/>
`}
      >
        <div className="flex justify-center p-24 pb-32">
          <Tabs
            variant="pill"
            size="sm"
            label="Variante do rodapé"
            value={variante}
            onValueChange={setVariante}
            items={[
              { value: 'completo', label: 'completo' },
              { value: 'simples', label: 'simples' },
            ]}
          />
        </div>
        <div onClick={anular}>
          <Footer
            variant={variante === 'simples' ? 'simples' : 'completo'}
            brand={marcaDoRodape}
            tagline="Seu currículo medido contra cada vaga, antes de enviar."
            columns={colunasDoRodape}
            legal={legais}
            copyright="© 2026 Fitcheck"
            version="v2.4.0"
            status={{ label: 'Operacional' }}
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Completo para páginas públicas. Simples para telas do app, onde o rodapé só precisa dos links legais.">
        <Exemplo titulo="completo" disposicao="livre" className="p-0!">
          <div onClick={anular}>
            <Footer brand={marcaDoRodape} tagline="Seu currículo medido contra cada vaga." columns={colunasDoRodape} legal={legais} copyright="© 2026 Fitcheck" version="v2.4.0" status={{ label: 'Operacional' }} />
          </div>
        </Exemplo>
        <Exemplo titulo="simples" disposicao="livre" className="p-0!" codigo={`<Footer variant="simples" brand={<Logo />} legal={legais} copyright="© 2026 Fitcheck" version="v2.4.0" />`}>
          <div onClick={anular}>
            <Footer variant="simples" brand={marcaDoRodape} legal={legais} copyright="© 2026 Fitcheck" version="v2.4.0" />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Metadados" descricao="Versão e estado do serviço ficam em mono na linha final. O ponto do estado segue o tom: success, warning ou danger.">
        <Variantes colunas={3}>
          {(
            [
              { label: 'Operacional', tone: 'success' },
              { label: 'Instabilidade', tone: 'warning' },
              { label: 'Fora do ar', tone: 'danger' },
            ] as const
          ).map((estado) => (
            <Variante key={estado.tone} rotulo={`status ${estado.tone}`}>
              <Footer variant="simples" className="bg-transparent" brand={null} version="v2.4.0" status={estado} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="Os links do rodapé usam o Link na variante muted.">
        <Variantes colunas={4}>
          <Variante rotulo="link">
            <span className="text-ds-footnote text-ds-fg-muted">Privacidade</span>
          </Variante>
          <Variante rotulo="link hover">
            <span className="text-ds-footnote text-ds-fg underline underline-offset-4">Privacidade</span>
          </Variante>
          <Variante rotulo="link focus-visible">
            <span className="rounded-ds-xs text-ds-footnote text-ds-fg-muted outline-2 outline-offset-2 outline-ds-focus">Privacidade</span>
          </Variante>
          <Variante rotulo="link externo">
            <div onClick={anular}>
              <Link variant="muted" size="sm" href="https://example.com" external>
                Blog
              </Link>
            </div>
          </Variante>
        </Variantes>
        <Exemplo titulo="Em contêiner estreito" descricao="As colunas se reorganizam pela largura do próprio rodapé." fundo="suave">
          <div style={{ width: 360 }} className="max-w-full overflow-hidden rounded-ds-lg border border-ds-border" onClick={anular}>
            <Footer brand={marcaDoRodape} tagline="Seu currículo medido contra cada vaga." columns={colunasDoRodape} legal={legais} copyright="© 2026 Fitcheck" version="v2.4.0" status={{ label: 'Operacional' }} />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'brand', tipo: 'ReactNode', obrigatoria: true, descricao: 'Marca: logotipo ou nome.' },
            { nome: 'variant', tipo: "'completo' | 'simples'", padrao: "'completo'", descricao: 'Completo traz marca, colunas e linha final. Simples cabe em uma linha.' },
            { nome: 'tagline', tipo: 'ReactNode', descricao: 'Frase curta embaixo da marca. Só na variante completa.' },
            { nome: 'columns', tipo: '{ title: string; links: FooterLink[] }[]', padrao: '[]', descricao: 'Colunas de links. Só na variante completa.' },
            { nome: 'legal', tipo: 'FooterLink[]', padrao: '[]', descricao: 'Links legais da linha final. FooterLink é { label, href?, to?, external? }.' },
            { nome: 'copyright', tipo: 'ReactNode', descricao: 'Texto de direitos, em mono.' },
            { nome: 'version', tipo: 'string', descricao: 'Versão do produto, em mono na linha final.' },
            { nome: 'status', tipo: "{ label: string; tone?: 'success' | 'warning' | 'danger' }", descricao: 'Estado do serviço, em mono com um ponto colorido. O tom padrão é success.' },
            { nome: 'extra', tipo: 'ReactNode', descricao: 'Espaço livre na linha final: redes sociais, seletor de idioma.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no footer.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ----------------------------------- Link ----------------------------------- */

const VARIANTES_DE_LINK: LinkVariant[] = ['inline', 'standalone', 'muted']

function PaginaLink() {
  const [cliques, setCliques] = useState(0)
  const contar = (evento: { preventDefault: () => void }) => {
    evento.preventDefault()
    setCliques((total) => total + 1)
  }

  return (
    <>
      <Exemplo
        codigo={`
import { Link } from '@/ds/components/Link'

<p>
  Sua aderência subiu para 82%. Veja <Link to="/analises/42">o que mudou</Link> desde a última versão.
</p>
<Link variant="standalone" to="/analises">Ver todas as análises</Link>
`}
      >
        <div className="flex max-w-ds-prosa flex-col items-start gap-16">
          <p className="text-ds-body text-ds-fg-secondary">
            Sua aderência subiu para 82%. Veja{' '}
            <Link href="#mudancas" onClick={contar}>
              o que mudou
            </Link>{' '}
            desde a última versão.
          </p>
          <Link variant="standalone" href="#analises" onClick={contar}>
            Ver todas as análises
          </Link>
          <p className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">cliques: {cliques}</p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Inline vai dentro de um parágrafo e por isso é sublinhado. Standalone fica sozinho e ganha uma seta que desliza no hover. Muted serve a rodapés e metadados.">
        <Variantes colunas={3}>
          {VARIANTES_DE_LINK.map((variante) => (
            <Variante key={variante} rotulo={variante}>
              <div onClick={anular}>
                <Link variant={variante} size="md" href="#exemplo">
                  Ver análise completa
                </Link>
              </div>
            </Variante>
          ))}
          {VARIANTES_DE_LINK.map((variante) => (
            <Variante key={variante} rotulo={`${variante} external`}>
              <Link variant={variante} size="md" href="https://example.com" external>
                Abrir vaga original
              </Link>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos" descricao="Sem a prop size, o link inline herda o tamanho do texto em volta.">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho: LinkSize) => (
            <Variante key={tamanho} rotulo={tamanho}>
              <div onClick={anular}>
                <Link variant="standalone" size={tamanho} href="#exemplo">
                  Ajustar currículo
                </Link>
              </div>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <div onClick={anular}>
              <Link size="md" href="#exemplo">
                Ver etiquetas
              </Link>
            </div>
          </Variante>
          <Variante rotulo="hover">
            <div onClick={anular}>
              <Link size="md" href="#exemplo" className="decoration-ds-brand-fg">
                Ver etiquetas
              </Link>
            </div>
          </Variante>
          <Variante rotulo="pressed">
            <div onClick={anular}>
              <Link size="md" href="#exemplo" className="text-ds-brand-pressed decoration-ds-brand-fg">
                Ver etiquetas
              </Link>
            </div>
          </Variante>
          <Variante rotulo="focus-visible">
            <div onClick={anular}>
              <Link size="md" href="#exemplo" className="outline-2 outline-offset-2 outline-ds-focus">
                Ver etiquetas
              </Link>
            </div>
          </Variante>
          <Variante rotulo="disabled">
            <Link size="md" href="#exemplo" disabled>
              Ver etiquetas
            </Link>
          </Variante>
          <Variante rotulo="standalone hover">
            <span className="inline-flex items-center gap-4 text-ds-subheadline font-medium text-ds-brand-hover">
              Ver etiquetas
              <span aria-hidden="true" className="translate-x-4">
                →
              </span>
            </span>
          </Variante>
          <Variante rotulo="standalone disabled">
            <Link variant="standalone" href="#exemplo" disabled>
              Ver etiquetas
            </Link>
          </Variante>
          <Variante rotulo="muted hover">
            <div onClick={anular}>
              <Link variant="muted" href="#exemplo" className="text-ds-fg underline">
                Ver etiquetas
              </Link>
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Link leva a algum lugar, botão faz alguma coisa: para ações, use o Button na variante link. O link externo abre em nova aba com
          rel="noopener noreferrer" e avisa isso a leitores de tela. Desabilitado, perde o destino e é anunciado como indisponível.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'href', tipo: 'string', descricao: 'Endereço comum: renderiza uma âncora.' },
            { nome: 'to', tipo: 'string', descricao: 'Rota interna: renderiza o Link do react-router.' },
            { nome: 'variant', tipo: "'inline' | 'standalone' | 'muted'", padrao: "'inline'", descricao: 'Sublinhado no texto, sozinho com seta, ou discreto.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: 'herda (inline) ou md', descricao: 'Texto de 13, 15 ou 17px.' },
            { nome: 'external', tipo: 'boolean', padrao: 'false', descricao: 'Abre em nova aba, com ícone e aviso para leitores de tela.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Tira o destino e marca aria-disabled.' },
            { nome: '...a', tipo: 'AnchorHTMLAttributes', descricao: 'Aceita os atributos nativos de âncora.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  { slug: 'navbar', titulo: 'Navbar', grupo: 'Componentes', secao: 'Navegação', descricao: 'Barra superior que começa transparente e vira vidro ao rolar.', Conteudo: PaginaNavbar },
  { slug: 'breadcrumbs', titulo: 'Breadcrumbs', grupo: 'Componentes', secao: 'Navegação', descricao: 'Trilha que mostra onde a pessoa está e deixa voltar níveis.', Conteudo: PaginaBreadcrumbs },
  { slug: 'tabs', titulo: 'Tabs', grupo: 'Componentes', secao: 'Navegação', descricao: 'Abas que alternam painéis de um mesmo contexto, com indicador que desliza.', Conteudo: PaginaTabs },
  { slug: 'pagination', titulo: 'Pagination', grupo: 'Componentes', secao: 'Navegação', descricao: 'Navega entre páginas de uma lista longa.', Conteudo: PaginaPagination },
  { slug: 'sidebar', titulo: 'Sidebar', grupo: 'Componentes', secao: 'Navegação', descricao: 'Navegação lateral agrupada, com grupos que recolhem e modo só de ícones.', Conteudo: PaginaSidebar },
  { slug: 'footer', titulo: 'Footer', grupo: 'Componentes', secao: 'Navegação', descricao: 'Rodapé da página, com divisor tracejado no topo e metadados em mono.', Conteudo: PaginaFooter },
  { slug: 'link', titulo: 'Link', grupo: 'Componentes', secao: 'Navegação', descricao: 'Link de texto para rotas do app e endereços externos.', Conteudo: PaginaLink },
]

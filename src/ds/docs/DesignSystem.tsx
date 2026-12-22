import {
  ArrowDown2,
  ArrowLeft2,
  ArrowRight2,
  CloseCircle,
  Copy,
  DocumentText,
  HambergerMenu,
  Keyboard,
  Link2,
  Moon,
  SearchNormal1,
  Sound,
  Star1,
  Sun1,
  TickCircle,
  Verify,
  VideoSlash,
} from 'iconsax-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { cn } from '../../lib/cn'
import { CommandPalette, type CommandGroup } from '../components/CommandPalette'
import { Icon, type Glifo } from '../components/Icon'
import { Tooltip } from '../components/Tooltip'
import { TemaProvider, useTema } from '../tema'
import { VERSAO } from '../versao'
import { paraMarkdown } from './markdown'
import { grupos, paginas, paginasDoGrupo } from './registro'
import type { PaginaDoc, StatusDoc } from './tipos'

const RAIZ = '/design-system'
const ehMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)

export function DesignSystem() {
  return (
    <TemaProvider>
      <Documentacao />
    </TemaProvider>
  )
}

function Documentacao() {
  const { slug } = useParams()
  const navegar = useNavigate()
  const { tema, alternarTema } = useTema()
  const [menuAberto, setMenuAberto] = useState(false)
  const [paleta, setPaleta] = useState(false)
  const artigo = useRef<HTMLElement>(null)
  const pagina = paginas.find((item) => item.slug === slug)

  useEffect(() => {
    const anterior = document.title
    document.title = pagina ? `${pagina.titulo} · Design system Fitcheck` : 'Design system Fitcheck'
    return () => {
      document.title = anterior
    }
  }, [pagina])

  useEffect(() => {
    const atalho = (evento: KeyboardEvent) => {
      if (evento.key.toLowerCase() !== 'k' || !(evento.metaKey || evento.ctrlKey)) return
      evento.preventDefault()
      setPaleta((aberta) => !aberta)
    }
    window.addEventListener('keydown', atalho)
    return () => window.removeEventListener('keydown', atalho)
  }, [])

  const comandos = useMemo<CommandGroup[]>(
    () => [
      ...grupos.map((grupo) => ({
        label: grupo,
        items: paginasDoGrupo(grupo).map((item) => ({
          id: item.slug,
          label: item.titulo,
          description: item.descricao,
          onSelect: () => navegar(`${RAIZ}/${item.slug}`),
        })),
      })),
      {
        label: 'Ações',
        items: [
          {
            id: 'acao-tema',
            label: tema === 'dark' ? 'Mudar para o modo claro' : 'Mudar para o modo escuro',
            icon: tema === 'dark' ? Sun1 : Moon,
            keywords: 'tema claro escuro dark light',
            onSelect: alternarTema,
          },
        ],
      },
    ],
    [navegar, tema, alternarTema],
  )

  if (!slug) return <Navigate to={`${RAIZ}/${paginas[0].slug}`} replace />
  if (!pagina) return <Navigate to={RAIZ} replace />

  const indice = paginas.indexOf(pagina)

  return (
    <div className="ds min-h-dvh">
      <a href="#conteudo" className="ds-foco sr-only rounded-ds-sm bg-ds-base px-12 py-8 focus:not-sr-only focus:fixed focus:top-8 focus:left-8 focus:z-(--ds-z-tooltip)">
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-(--ds-z-sticky) flex h-48 items-center gap-12 border-b border-ds-hairline bg-ds-canvas px-16">
        <button
          type="button"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          className="ds-foco flex size-32 cursor-pointer items-center justify-center rounded-ds-sm text-ds-strong hover:bg-ds-hover lg:hidden"
        >
          <Icon icon={menuAberto ? CloseCircle : HambergerMenu} size={20} />
        </button>
        <Link to={RAIZ} className="ds-foco rounded-ds-xs text-ds-legenda font-semibold text-ds-strong">
          Fitcheck
        </Link>
        <div className="ml-auto flex items-center gap-8">
          <BotaoTema />
          <Link
            to={`${RAIZ}/changelog`}
            className="ds-foco rounded-ds-full border border-ds-hairline px-8 py-2 text-ds-pequeno text-ds-subtle tabular-nums transition-colors duration-200 hover:text-ds-strong"
          >
            v{VERSAO}
          </Link>
        </div>
      </header>

      <div className="flex w-full">
        <aside
          className={cn(
            'fixed inset-x-0 top-48 bottom-0 z-(--ds-z-overlay) overflow-y-auto border-r border-ds-hairline bg-ds-canvas px-12 pt-12 pb-40',
            'lg:sticky lg:z-auto lg:block lg:h-[calc(100dvh-48px)] lg:w-[248px] lg:shrink-0',
            menuAberto ? 'block' : 'hidden',
          )}
        >
          <button
            type="button"
            onClick={() => setPaleta(true)}
            aria-keyshortcuts="Meta+K Control+K"
            className="ds-foco mb-12 flex h-36 w-full cursor-pointer items-center gap-8 rounded-ds-sm border border-ds-hairline bg-ds-base px-10 text-ds-legenda text-ds-subtle transition-colors duration-200 hover:border-ds-line"
          >
            <Icon icon={SearchNormal1} size={14} />
            Buscar
            <span className="ml-auto flex gap-2">
              <kbd className="rounded-ds-xs border border-ds-hairline bg-ds-tint px-4 text-ds-pequeno">{ehMac ? '⌘' : 'Ctrl'}</kbd>
              <kbd className="rounded-ds-xs border border-ds-hairline bg-ds-tint px-4 text-ds-pequeno">K</kbd>
            </span>
          </button>
          <Menu atual={pagina.slug} aoNavegar={() => setMenuAberto(false)} />
        </aside>

        <main id="conteudo" className="min-w-0 flex-1 px-20 pt-40 pb-96 md:px-40 lg:px-56">
          <article ref={artigo} className="mx-auto flex max-w-[880px] flex-col gap-40">
            <header className="flex flex-col gap-10 border-b border-ds-hairline pb-24">
              <div className="flex flex-wrap items-center gap-12">
                <h1 className="text-ds-subtitulo font-semibold text-ds-strong">{pagina.titulo}</h1>
                {pagina.status && (
                  <ul role="list" data-doc-fora className="flex items-center gap-4">
                    {pagina.status.map((status) => (
                      <li key={status}>
                        <Selo status={status} />
                      </li>
                    ))}
                  </ul>
                )}
                <CopiarPagina artigo={artigo} className="ml-auto" />
              </div>
              <p className="max-w-ds-prosa text-ds-corpo text-ds-subtle">{pagina.descricao}</p>
            </header>

            <div key={pagina.slug} className="flex flex-col gap-56">
              <pagina.Conteudo />
            </div>

            <nav aria-label="Páginas vizinhas" data-doc-fora className="flex justify-between gap-16 border-t border-ds-hairline pt-24">
              <Vizinha pagina={paginas[indice - 1]} sentido="anterior" />
              <Vizinha pagina={paginas[indice + 1]} sentido="proxima" />
            </nav>
          </article>
        </main>

        <NestaPagina chave={pagina.slug} />
      </div>

      <CommandPalette
        open={paleta}
        onOpenChange={setPaleta}
        groups={comandos}
        label="Buscar no design system"
        placeholder="Buscar componentes, blocos e páginas…"
        footer="↑ ↓ para navegar · Enter para abrir · Esc para fechar"
      />
    </div>
  )
}

const SELOS: Record<StatusDoc, { icone: Glifo; texto: string }> = {
  estavel: { icone: Verify, texto: 'Estável: a API não muda sem aviso no changelog' },
  novo: { icone: Star1, texto: 'Novo nesta versão' },
  teclado: { icone: Keyboard, texto: 'Funciona inteiro pelo teclado' },
  'leitor-de-tela': { icone: Sound, texto: 'Anunciado por leitores de tela' },
  'movimento-reduzido': { icone: VideoSlash, texto: 'Respeita a preferência por menos movimento' },
}

function Selo({ status }: { status: StatusDoc }) {
  const selo = SELOS[status]
  return (
    <Tooltip content={selo.texto}>
      <span tabIndex={0} role="img" aria-label={selo.texto} className="ds-foco flex size-24 items-center justify-center rounded-ds-xs text-ds-subtle hover:text-ds-strong">
        <Icon icon={selo.icone} size={16} />
      </span>
    </Tooltip>
  )
}

/** Botão dividido: copia a página em markdown; o menu oferece o link e a versão em markdown numa aba. */
function CopiarPagina({ artigo, className }: { artigo: React.RefObject<HTMLElement | null>; className?: string }) {
  const [aberto, setAberto] = useState(false)
  const [feito, setFeito] = useState('')
  const caixa = useRef<HTMLDivElement>(null)
  const espera = useRef(0)

  useEffect(() => () => window.clearTimeout(espera.current), [])
  useEffect(() => {
    if (!aberto) return
    const fora = (evento: PointerEvent) => !caixa.current?.contains(evento.target as Node) && setAberto(false)
    const tecla = (evento: KeyboardEvent) => evento.key === 'Escape' && setAberto(false)
    document.addEventListener('pointerdown', fora)
    document.addEventListener('keydown', tecla)
    return () => {
      document.removeEventListener('pointerdown', fora)
      document.removeEventListener('keydown', tecla)
    }
  }, [aberto])

  const markdown = () => (artigo.current ? paraMarkdown(artigo.current) : '')
  const avisar = (texto: string) => {
    setFeito(texto)
    setAberto(false)
    window.clearTimeout(espera.current)
    espera.current = window.setTimeout(() => setFeito(''), 1600)
  }
  const copiar = async (texto: string, aviso: string) => {
    await navigator.clipboard.writeText(texto)
    avisar(aviso)
  }
  const abrir = () => {
    const url = URL.createObjectURL(new Blob([markdown()], { type: 'text/plain;charset=utf-8' }))
    window.open(url, '_blank', 'noopener')
    window.setTimeout(() => URL.revokeObjectURL(url), 60000)
    setAberto(false)
  }

  const item = 'ds-foco flex h-36 w-full cursor-pointer items-center gap-8 rounded-ds-sm px-10 text-left text-ds-legenda text-ds-default hover:bg-ds-hover hover:text-ds-strong'

  return (
    <div ref={caixa} data-doc-fora className={cn('relative flex', className)}>
      <button
        type="button"
        onClick={() => copiar(markdown(), 'Página copiada')}
        className="ds-foco flex h-32 cursor-pointer items-center gap-6 rounded-l-ds-sm border border-ds-hairline bg-ds-base px-10 text-ds-pequeno font-medium text-ds-strong transition-colors duration-200 hover:bg-ds-recessed"
      >
        <Icon icon={feito ? TickCircle : Copy} size={14} />
        {feito || 'Copiar página'}
      </button>
      <button
        type="button"
        aria-label="Mais opções para copiar"
        aria-haspopup="menu"
        aria-expanded={aberto}
        onClick={() => setAberto((valor) => !valor)}
        className="ds-foco -ml-px flex size-32 cursor-pointer items-center justify-center rounded-r-ds-sm border border-ds-hairline bg-ds-base text-ds-strong transition-colors duration-200 hover:bg-ds-recessed"
      >
        <Icon icon={ArrowDown2} size={14} />
      </button>
      {aberto && (
        <div role="menu" aria-label="Copiar página" className="absolute top-36 right-0 z-(--ds-z-dropdown) w-[232px] rounded-ds-md border border-ds-line bg-ds-elevated p-4 shadow-ds-3">
          <button type="button" role="menuitem" className={item} onClick={() => copiar(markdown(), 'Página copiada')}>
            <Icon icon={Copy} size={14} />
            Copiar como markdown
          </button>
          <button type="button" role="menuitem" className={item} onClick={() => copiar(window.location.href, 'Link copiado')}>
            <Icon icon={Link2} size={14} />
            Copiar link da página
          </button>
          <button type="button" role="menuitem" className={item} onClick={abrir}>
            <Icon icon={DocumentText} size={14} />
            Abrir em markdown
          </button>
        </div>
      )}
      <span aria-live="polite" className="sr-only">
        {feito}
      </span>
    </div>
  )
}

function Menu({ atual, aoNavegar }: { atual: string; aoNavegar: () => void }) {
  return (
    <nav aria-label="Design system" className="flex flex-col gap-20">
      {grupos.map((grupo) => {
        const lista = paginasDoGrupo(grupo)
        if (lista.length === 0) return null
        return (
          <div key={grupo} className="flex flex-col gap-4">
            {grupo !== 'Geral' && <p className="ds-rotulo px-10 pb-4">{grupo}</p>}
            <ul role="list">
              {lista.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`${RAIZ}/${item.slug}`}
                    aria-current={item.slug === atual ? 'page' : undefined}
                    onClick={aoNavegar}
                    className={cn(
                      'ds-foco block rounded-ds-sm px-10 py-6 text-ds-legenda transition-colors duration-200',
                      item.slug === atual ? 'bg-ds-recessed font-medium text-ds-strong' : 'text-ds-subtle hover:bg-ds-hover hover:text-ds-strong',
                    )}
                  >
                    {item.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </nav>
  )
}

function BotaoTema() {
  const { tema, alternarTema } = useTema()
  const escuro = tema === 'dark'
  return (
    <button
      type="button"
      role="switch"
      aria-checked={escuro}
      aria-label="Modo escuro"
      onClick={alternarTema}
      className="ds-foco flex size-32 cursor-pointer items-center justify-center rounded-ds-sm text-ds-subtle transition-colors duration-200 hover:bg-ds-hover hover:text-ds-strong"
    >
      <Icon icon={escuro ? Sun1 : Moon} size={16} />
    </button>
  )
}

function Vizinha({ pagina, sentido }: { pagina?: PaginaDoc; sentido: 'anterior' | 'proxima' }) {
  if (!pagina) return <span />
  const proxima = sentido === 'proxima'
  return (
    <Link
      to={`${RAIZ}/${pagina.slug}`}
      className={cn('ds-foco group flex flex-col gap-2 rounded-ds-sm px-12 py-8 hover:bg-ds-hover', proxima && 'items-end text-right')}
    >
      <span className="text-ds-pequeno text-ds-subtle">{proxima ? 'Próxima' : 'Anterior'}</span>
      <span className="flex items-center gap-4 text-ds-legenda font-medium text-ds-strong">
        {!proxima && <Icon icon={ArrowLeft2} size={14} />}
        {pagina.titulo}
        {proxima && <Icon icon={ArrowRight2} size={14} />}
      </span>
    </Link>
  )
}

type Ancora = { id: string; texto: string; nivel: number }

/** Índice da página, montado a partir dos títulos e subtítulos que estão na tela. */
function NestaPagina({ chave }: { chave: string }) {
  const [ancoras, setAncoras] = useState<Ancora[]>([])
  const [ativa, setAtiva] = useState('')

  useEffect(() => {
    const titulos = [...document.querySelectorAll<HTMLElement>('[data-doc-ancora]')]
    setAncoras(titulos.map((titulo) => ({ id: titulo.id, texto: titulo.textContent ?? '', nivel: Number(titulo.dataset.docAncora) || 2 })))
    setAtiva(titulos[0]?.id ?? '')
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting)
        if (visivel) setAtiva(visivel.target.id)
      },
      { rootMargin: '-64px 0px -70% 0px' },
    )
    titulos.forEach((titulo) => observador.observe(titulo))
    return () => observador.disconnect()
  }, [chave])

  return (
    <nav
      aria-label="Nesta página"
      className="sticky top-48 hidden h-[calc(100dvh-48px)] w-[232px] shrink-0 overflow-y-auto border-l border-ds-hairline px-20 pt-40 pb-40 xl:block"
    >
      {ancoras.length > 1 && (
        <>
          <p className="ds-rotulo mb-10">Nesta página</p>
          <ul role="list" className="flex flex-col">
            {ancoras.map((ancora) => (
              <li key={ancora.id}>
                <a
                  href={`#${ancora.id}`}
                  aria-current={ancora.id === ativa ? 'location' : undefined}
                  className={cn(
                    'ds-foco block rounded-ds-xs py-4 text-ds-pequeno transition-colors duration-200',
                    ancora.nivel > 2 && 'pl-12',
                    ancora.id === ativa ? 'font-medium text-ds-strong' : 'text-ds-subtle hover:text-ds-strong',
                  )}
                >
                  {ancora.texto}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </nav>
  )
}

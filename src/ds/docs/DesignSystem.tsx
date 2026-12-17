import { ArrowLeft2, ArrowRight2, CloseCircle, HambergerMenu, Moon, SearchNormal1, Sun1 } from 'iconsax-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { cn } from '../../lib/cn'
import { Icon } from '../components/Icon'
import { TemaProvider, useTema } from '../tema'
import { grupos, paginas, secoesDoGrupo } from './registro'
import type { PaginaDoc } from './tipos'

const RAIZ = '/design-system'
const semAcento = (texto: string) => texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function DesignSystem() {
  return (
    <TemaProvider>
      <Documentacao />
    </TemaProvider>
  )
}

function Documentacao() {
  const { slug } = useParams()
  const [busca, setBusca] = useState('')
  const [menuAberto, setMenuAberto] = useState(false)
  const pagina = paginas.find((item) => item.slug === slug)

  useEffect(() => {
    const anterior = document.title
    document.title = pagina ? `${pagina.titulo} · Design system Fitcheck` : 'Design system Fitcheck'
    return () => {
      document.title = anterior
    }
  }, [pagina])


  const filtradas = useMemo(() => {
    const termo = semAcento(busca.trim())
    if (!termo) return paginas
    return paginas.filter((item) => semAcento(`${item.titulo} ${item.secao ?? ''} ${item.descricao}`).includes(termo))
  }, [busca])

  if (!slug) return <Navigate to={`${RAIZ}/${paginas[0].slug}`} replace />
  if (!pagina) return <Navigate to={RAIZ} replace />

  const indice = paginas.indexOf(pagina)

  return (
    <div className="ds min-h-dvh">
      <a href="#conteudo" className="ds-foco sr-only rounded-ds-sm bg-ds-surface px-12 py-8 focus:not-sr-only focus:fixed focus:top-8 focus:left-8 focus:z-(--ds-z-tooltip)">
        Pular para o conteúdo
      </a>

      <header className="ds-vidro sticky top-0 z-(--ds-z-sticky) flex h-56 items-center gap-12 border-x-0 border-t-0 px-16 lg:px-24">
        <button
          type="button"
          onClick={() => setMenuAberto((aberto) => !aberto)}
          aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuAberto}
          className="ds-foco flex size-36 cursor-pointer items-center justify-center rounded-ds-sm text-ds-fg hover:bg-ds-hover lg:hidden"
        >
          <Icon icon={menuAberto ? CloseCircle : HambergerMenu} size={20} />
        </button>
        <Link to={RAIZ} className="ds-foco flex items-baseline gap-8 rounded-ds-xs text-ds-headline text-ds-fg">
          Fitcheck
          <span className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">sob medida</span>
        </Link>
        <div className="ml-auto flex items-center gap-8">
          <Busca valor={busca} aoMudar={setBusca} resultados={filtradas} className="hidden w-240 md:block" />
          <BotaoTema />
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-(--breakpoint-2xl)">
        <aside
          className={cn(
            'fixed inset-x-0 top-56 bottom-0 z-(--ds-z-overlay) overflow-y-auto border-r border-ds-border bg-ds-bg px-12 pt-16 pb-40',
            'lg:sticky lg:z-auto lg:block lg:h-[calc(100dvh-56px)] lg:w-240 lg:shrink-0',
            menuAberto ? 'block' : 'hidden',
          )}
        >
          <Busca valor={busca} aoMudar={setBusca} resultados={filtradas} className="mb-16 md:hidden" />
          <Menu lista={filtradas} atual={pagina.slug} aoNavegar={() => setMenuAberto(false)} />
        </aside>

        <main id="conteudo" className="min-w-0 flex-1 px-20 pt-40 pb-96 md:px-40 lg:px-56">
          <article className="mx-auto flex max-w-ds-conteudo flex-col gap-48 xl:mr-0 xl:ml-0">
            <header className="flex flex-col gap-10 border-b border-ds-border pb-32">
              <p className="text-ds-footnote text-ds-fg-subtle">
                {pagina.grupo}
                {pagina.secao ? ` · ${pagina.secao}` : ''}
              </p>
              <h1 className="text-ds-large-title text-ds-fg md:text-ds-h3">{pagina.titulo}</h1>
              <p className="max-w-ds-prosa text-ds-body text-ds-fg-muted">{pagina.descricao}</p>
            </header>

            <div key={pagina.slug} className="flex flex-col gap-56">
              <pagina.Conteudo />
            </div>

            <nav aria-label="Páginas vizinhas" className="flex justify-between gap-16 border-t border-ds-border pt-24">
              <Vizinha pagina={paginas[indice - 1]} sentido="anterior" />
              <Vizinha pagina={paginas[indice + 1]} sentido="proxima" />
            </nav>
          </article>
        </main>

        <NestaPagina chave={pagina.slug} />
      </div>
    </div>
  )
}

function Menu({ lista, atual, aoNavegar }: { lista: PaginaDoc[]; atual: string; aoNavegar: () => void }) {
  if (lista.length === 0) return <p className="px-12 text-ds-footnote text-ds-fg-muted">Nada encontrado.</p>

  return (
    <nav aria-label="Design system" className="flex flex-col gap-24">
      {grupos.map((grupo) => {
        const secoes = secoesDoGrupo(grupo, lista)
        if (secoes.length === 0) return null
        return (
          <div key={grupo} className="flex flex-col gap-8">
            <p className="px-12 text-ds-footnote font-semibold text-ds-fg">{grupo}</p>
            {secoes.map((secao) => (
              <div key={secao.titulo ?? grupo} className="flex flex-col">
                {secao.titulo && <p className="px-12 pt-8 pb-4 text-ds-caption2 tracking-rotulo text-ds-fg-subtle uppercase">{secao.titulo}</p>}
                <ul role="list">
                  {secao.paginas.map((item) => (
                    <li key={item.slug}>
                      <Link
                        to={`${RAIZ}/${item.slug}`}
                        aria-current={item.slug === atual ? 'page' : undefined}
                        onClick={aoNavegar}
                        className={cn(
                          'ds-foco block rounded-ds-sm px-12 py-6 text-ds-footnote transition-colors duration-200',
                          item.slug === atual ? 'bg-ds-bg-muted font-medium text-ds-fg' : 'text-ds-fg-muted hover:bg-ds-hover hover:text-ds-fg',
                        )}
                      >
                        {item.titulo}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )
      })}
    </nav>
  )
}

/** Busca: filtra o menu enquanto se digita; Enter abre o primeiro resultado e "/" foca o campo. */
function Busca({ valor, aoMudar, resultados, className }: { valor: string; aoMudar: (valor: string) => void; resultados: PaginaDoc[]; className?: string }) {
  const campo = useRef<HTMLInputElement>(null)
  const navegar = useNavigate()

  useEffect(() => {
    const atalho = (evento: KeyboardEvent) => {
      const alvo = evento.target as HTMLElement
      if (evento.key !== '/' || alvo.closest('input, textarea, [contenteditable]')) return
      if (!campo.current || campo.current.offsetParent === null) return
      evento.preventDefault()
      campo.current.focus()
    }
    window.addEventListener('keydown', atalho)
    return () => window.removeEventListener('keydown', atalho)
  }, [])

  return (
    <form
      role="search"
      className={cn('relative', className)}
      onSubmit={(evento) => {
        evento.preventDefault()
        if (resultados[0]) navegar(`${RAIZ}/${resultados[0].slug}`)
        aoMudar('')
      }}
    >
      <span className="pointer-events-none absolute top-1/2 left-10 -translate-y-1/2 text-ds-fg-subtle">
        <Icon icon={SearchNormal1} size={14} />
      </span>
      <input
        ref={campo}
        type="search"
        value={valor}
        onChange={(evento) => aoMudar(evento.target.value)}
        placeholder="Buscar"
        aria-label="Buscar no design system"
        className="ds-foco h-36 w-full rounded-ds-sm border border-ds-border bg-ds-bg-muted pr-32 pl-32 text-ds-footnote text-ds-fg placeholder:text-ds-fg-subtle"
      />
      <kbd className="pointer-events-none absolute top-1/2 right-8 hidden -translate-y-1/2 rounded-ds-xs border border-ds-border bg-ds-surface px-6 font-ds-mono text-ds-caption2 text-ds-fg-subtle md:block">
        /
      </kbd>
    </form>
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
      aria-label="Tema escuro"
      onClick={alternarTema}
      className="ds-foco flex size-36 cursor-pointer items-center justify-center rounded-ds-sm border border-ds-border bg-ds-surface text-ds-fg transition-colors duration-200 hover:bg-ds-bg-muted"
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
      <span className="text-ds-caption1 text-ds-fg-subtle">{proxima ? 'Próxima' : 'Anterior'}</span>
      <span className="flex items-center gap-4 text-ds-subheadline font-medium text-ds-fg">
        {!proxima && <Icon icon={ArrowLeft2} size={14} />}
        {pagina.titulo}
        {proxima && <Icon icon={ArrowRight2} size={14} />}
      </span>
    </Link>
  )
}

type Ancora = { id: string; texto: string }

/** Índice da página, montado a partir dos títulos de seção que estão na tela. */
function NestaPagina({ chave }: { chave: string }) {
  const [ancoras, setAncoras] = useState<Ancora[]>([])
  const [ativa, setAtiva] = useState('')

  useEffect(() => {
    const titulos = [...document.querySelectorAll<HTMLElement>('[data-doc-ancora]')]
    setAncoras(titulos.map((titulo) => ({ id: titulo.id, texto: titulo.textContent ?? '' })))
    setAtiva(titulos[0]?.id ?? '')
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting)
        if (visivel) setAtiva(visivel.target.id)
      },
      { rootMargin: '-80px 0px -70% 0px' },
    )
    titulos.forEach((titulo) => observador.observe(titulo))
    return () => observador.disconnect()
  }, [chave])

  if (ancoras.length < 2) return <div className="hidden w-200 shrink-0 xl:block" />

  return (
    <nav aria-label="Nesta página" className="sticky top-56 hidden h-[calc(100dvh-56px)] w-200 shrink-0 overflow-y-auto pt-48 pr-24 xl:block">
      <p className="mb-10 text-ds-caption2 tracking-rotulo text-ds-fg-subtle uppercase">Nesta página</p>
      <ul role="list" className="flex flex-col border-l border-ds-border">
        {ancoras.map((ancora) => (
          <li key={ancora.id}>
            <a
              href={`#${ancora.id}`}
              className={cn(
                'ds-foco -ml-px block border-l py-4 pl-12 text-ds-footnote transition-colors duration-200',
                ancora.id === ativa ? 'border-ds-brand text-ds-fg' : 'border-transparent text-ds-fg-muted hover:text-ds-fg',
              )}
            >
              {ancora.texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

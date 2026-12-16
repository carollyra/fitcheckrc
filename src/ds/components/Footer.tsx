import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Link } from './Link'

export type FooterLink = { label: string; href?: string; to?: string; external?: boolean }
export type FooterColumn = { title: string; links: FooterLink[] }
export type FooterVariant = 'completo' | 'simples'

export type FooterProps = {
  /** `completo` traz marca, colunas e linha final; `simples` cabe tudo em uma linha. */
  variant?: FooterVariant
  /** Marca: logotipo ou nome. */
  brand: ReactNode
  /** Frase curta embaixo da marca (só na variante completa). */
  tagline?: ReactNode
  /** Colunas de links (só na variante completa). */
  columns?: FooterColumn[]
  /** Links legais da linha final: termos, privacidade. */
  legal?: FooterLink[]
  /** Texto de direitos, por exemplo "© 2026 Fitcheck". */
  copyright?: ReactNode
  /** Espaço livre na linha final, à direita: redes sociais, seletor de idioma. */
  extra?: ReactNode
  className?: string
}

function ListaLegal({ links }: { links: FooterLink[] }) {
  return (
    <ul role="list" className="flex flex-wrap items-center gap-x-20 gap-y-8">
      {links.map(({ label, ...link }) => (
        <li key={label}>
          <Link variant="muted" size="sm" {...link}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

/** Rodapé da página, separado do conteúdo por uma linha de costura. */
export function Footer({ variant = 'completo', brand, tagline, columns = [], legal = [], copyright, extra, className }: FooterProps) {
  const direitos = copyright && <p className="text-ds-footnote text-ds-fg-subtle">{copyright}</p>

  if (variant === 'simples') {
    return (
      <footer className={cn('@container w-full bg-ds-bg font-ds-sans text-ds-fg', className)}>
        <div aria-hidden="true" className="ds-costura" />
        <div className="mx-auto flex max-w-ds-conteudo flex-col gap-16 px-20 py-24 @tela-md:flex-row @tela-md:items-center @tela-md:gap-24">
          <div className="flex items-center gap-16">
            {brand}
            {direitos}
          </div>
          <div className="flex flex-wrap items-center gap-x-24 gap-y-12 @tela-md:ml-auto">
            {legal.length > 0 && (
              <nav aria-label="Rodapé">
                <ListaLegal links={legal} />
              </nav>
            )}
            {extra}
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className={cn('@container w-full bg-ds-bg font-ds-sans text-ds-fg', className)}>
      <div aria-hidden="true" className="ds-costura" />
      <div className="mx-auto flex max-w-ds-conteudo flex-col gap-40 px-20 pt-48 pb-24 @tela-md:gap-56 @tela-md:pt-64">
        <div className="flex flex-col gap-40 @tela-md:flex-row @tela-md:gap-48">
          <div className="flex flex-col items-start gap-12 @tela-md:w-200 @tela-md:shrink-0">
            {brand}
            {tagline && <p className="text-ds-footnote text-ds-fg-muted">{tagline}</p>}
          </div>
          {columns.length > 0 && (
            <nav aria-label="Rodapé" className="grid flex-1 grid-cols-2 gap-x-24 gap-y-32 @tela-sm:auto-cols-fr @tela-sm:grid-flow-col @tela-sm:grid-cols-none">
              {columns.map((coluna) => (
                <div key={coluna.title} className="flex flex-col gap-12">
                  <p className="text-ds-footnote font-semibold text-ds-fg">{coluna.title}</p>
                  <ul role="list" className="flex flex-col gap-10">
                    {coluna.links.map(({ label, ...link }) => (
                      <li key={label}>
                        <Link variant="muted" size="sm" {...link}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>

        <div className="flex flex-col gap-16 border-t border-ds-border pt-24 @tela-sm:flex-row @tela-sm:items-center @tela-sm:justify-between">
          {direitos}
          <div className="flex flex-wrap items-center gap-x-24 gap-y-12">
            {legal.length > 0 && <ListaLegal links={legal} />}
            {extra}
          </div>
        </div>
      </div>
    </footer>
  )
}

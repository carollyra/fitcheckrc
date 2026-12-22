import { ArrowRight2 } from 'iconsax-react'
import type { ReactNode } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { Icon, type Glifo } from './Icon'
import { MenuSuspenso } from './menuSuspenso'

export type BreadcrumbItem = {
  label: string
  href?: string
  /** Rota interna (react-router). */
  to?: string
  icon?: Glifo
}

export type BreadcrumbsSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<BreadcrumbsSize, { texto: string; vao: string; icone: 14 | 16; altura: string }> = {
  sm: { texto: 'text-ds-pequeno', vao: 'gap-4', icone: 14, altura: 'min-h-24' },
  md: { texto: 'text-ds-legenda', vao: 'gap-6', icone: 14, altura: 'min-h-28' },
  lg: { texto: 'text-ds-corpo', vao: 'gap-8', icone: 16, altura: 'min-h-32' },
}

export type BreadcrumbsProps = {
  /** Do nível mais alto até a página atual. O último item é a página atual e não vira link. */
  items: BreadcrumbItem[]
  /** A partir de quantos itens o meio é recolhido em um menu "…". Zero nunca recolhe. */
  maxItems?: number
  /** Ícone do primeiro item, quando ele não traz o seu. */
  homeIcon?: Glifo
  /** Separador entre os itens. Por padrão, uma seta. */
  separator?: ReactNode
  size?: BreadcrumbsSize
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

const classeLink =
  'ds-foco inline-flex min-w-0 items-center gap-6 rounded-ds-xs text-ds-subtle underline-offset-4 transition-colors duration-200 ease-ds hover:text-ds-strong hover:underline'

/** Trilha de navegação: mostra onde a pessoa está e deixa voltar um ou mais níveis. */
export function Breadcrumbs({ items, maxItems = 0, homeIcon, separator, size = 'md', label = 'Trilha', className }: BreadcrumbsProps) {
  const medida = tamanhos[size]
  const recolher = maxItems > 1 && items.length > maxItems

  /* Recolhido: fica o primeiro, o menu "…" com os níveis do meio e os últimos, até completar maxItems. */
  const finais = Math.max(1, maxItems - 1)
  const ocultos = recolher ? items.slice(1, items.length - finais) : []
  const visiveis: Array<BreadcrumbItem | 'reticencias'> = recolher ? [items[0], 'reticencias', ...items.slice(-finais)] : items

  return (
    <nav aria-label={label} className={cn('min-w-0 font-ds-sans', className)}>
      <ol role="list" className={cn('flex flex-wrap items-center', medida.vao, medida.texto)}>
        {visiveis.map((item, posicao) => {
          const ultimo = posicao === visiveis.length - 1
          const separadorDepois = !ultimo && (
            <span aria-hidden="true" className="flex shrink-0 items-center text-ds-inactive">
              {separator ?? <Icon icon={ArrowRight2} size={14} />}
            </span>
          )

          if (item === 'reticencias') {
            return (
              <li key="reticencias" className={cn('flex items-center', medida.vao)}>
                <MenuSuspenso
                  label="Níveis ocultos"
                  itens={ocultos.map((oculto) => ({ label: oculto.label, icon: oculto.icon, href: oculto.href, to: oculto.to }))}
                  gatilho={(props) => (
                    <button
                      type="button"
                      {...props}
                      aria-label={`Mostrar ${ocultos.length} ${ocultos.length === 1 ? 'nível oculto' : 'níveis ocultos'}`}
                      className={cn(
                        'ds-foco flex min-w-24 cursor-pointer items-center justify-center rounded-ds-xs px-6 text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed aria-expanded:bg-ds-hover aria-expanded:text-ds-strong',
                        medida.altura,
                      )}
                    >
                      …
                    </button>
                  )}
                />
                {separadorDepois}
              </li>
            )
          }

          const icone = item.icon ?? (posicao === 0 ? homeIcon : undefined)
          const conteudo = (
            <>
              {icone && <Icon icon={icone} size={medida.icone} />}
              <span className="max-w-[20em] truncate">{item.label}</span>
            </>
          )

          return (
            <li key={`${item.label}-${posicao}`} className={cn('flex min-w-0 items-center', medida.vao, medida.altura)}>
              {ultimo ? (
                <span aria-current="page" className="inline-flex min-w-0 items-center gap-6 font-medium text-ds-strong">
                  {conteudo}
                </span>
              ) : item.to !== undefined ? (
                <LinkDeRota to={item.to} className={classeLink}>
                  {conteudo}
                </LinkDeRota>
              ) : item.href !== undefined ? (
                <a href={item.href} className={classeLink}>
                  {conteudo}
                </a>
              ) : (
                <span className="inline-flex min-w-0 items-center gap-6 text-ds-subtle">{conteudo}</span>
              )}
              {separadorDepois}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

import { ArrowDown2, SidebarLeft, SidebarRight } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useId, useState, type FocusEvent, type MouseEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type SidebarItem = {
  label: string
  icon: Glifo
  href?: string
  /** Rota interna (react-router). */
  to?: string
  onClick?: () => void
  /** Página atual: recebe `aria-current="page"`. */
  active?: boolean
  disabled?: boolean
  /** Contador (número) ou selo curto (texto). */
  badge?: number | string
}

export type SidebarGroup = {
  /** Título do grupo. Sem título, os itens ficam soltos. */
  title?: string
  items: SidebarItem[]
  /** O título vira um botão que abre e fecha o grupo. */
  collapsible?: boolean
  defaultOpen?: boolean
}

export type SidebarProps = {
  groups: SidebarGroup[]
  /** Só os ícones, com o nome numa dica ao passar o mouse ou focar. */
  collapsed?: boolean
  /** Com esta prop, a barra mostra o botão de recolher. */
  onCollapsedChange?: (collapsed: boolean) => void
  /** Topo da barra: marca ou seletor de conta. */
  header?: ReactNode
  /** Rodapé fixo no fim da barra. */
  footer?: ReactNode
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

type Dica = { texto: string; topo: number; esquerda: number }

const classeItem =
  'ds-foco group/item relative flex h-36 w-full cursor-pointer items-center gap-10 rounded-ds-sm text-left text-ds-footnote transition-colors duration-200 ease-ds select-none ' +
  'aria-disabled:cursor-not-allowed aria-disabled:text-ds-fg-disabled aria-disabled:hover:bg-transparent'

/** Navegação lateral agrupada, com grupos que recolhem e um modo estreito só com ícones. */
export function Sidebar({ groups, collapsed = false, onCollapsedChange, header, footer, label = 'Seções', className }: SidebarProps) {
  const [dica, setDica] = useState<Dica | null>(null)

  const mostrarDica = (texto: string) => (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => {
    if (!collapsed) return
    const caixa = evento.currentTarget.getBoundingClientRect()
    setDica({ texto, topo: caixa.top + caixa.height / 2, esquerda: caixa.right + 10 })
  }
  const esconderDica = () => setDica(null)

  return (
    <aside
      className={cn(
        'flex h-full shrink-0 flex-col border-r border-ds-border bg-ds-bg-subtle font-ds-sans text-ds-fg transition-[width] duration-300 ease-ds motion-reduce:transition-none',
        collapsed ? 'w-64' : 'w-240',
        className,
      )}
    >
      {(header || onCollapsedChange) && (
        <div className={cn('flex h-56 shrink-0 items-center gap-8 px-12', collapsed ? 'justify-center' : 'justify-between')}>
          {!collapsed && <div className="min-w-0 flex-1 truncate pl-8">{header}</div>}
          {onCollapsedChange && (
            <button
              type="button"
              aria-label={collapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
              aria-expanded={!collapsed}
              onClick={() => {
                esconderDica()
                onCollapsedChange(!collapsed)
              }}
              className="ds-foco flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-ds-fg-muted transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed"
            >
              <Icon icon={collapsed ? SidebarRight : SidebarLeft} size={16} />
            </button>
          )}
        </div>
      )}

      <nav aria-label={label} className="flex min-h-0 flex-1 flex-col gap-16 overflow-x-hidden overflow-y-auto px-12 py-8">
        {groups.map((grupo, posicao) => (
          <Grupo
            key={grupo.title ?? posicao}
            grupo={grupo}
            recolhida={collapsed}
            primeiro={posicao === 0}
            mostrarDica={mostrarDica}
            esconderDica={esconderDica}
          />
        ))}
      </nav>

      {footer && (
        <div className="shrink-0">
          <div aria-hidden="true" className="ds-costura mx-12" />
          <div className={cn('overflow-hidden p-12', collapsed && 'flex justify-center')}>{footer}</div>
        </div>
      )}

      {dica &&
        createPortal(
          <div
            aria-hidden="true"
            style={{ top: dica.topo, left: dica.esquerda }}
            className="pointer-events-none fixed z-(--ds-z-tooltip) -translate-y-1/2 rounded-ds-xs bg-ds-surface-inverse px-8 py-4 font-ds-sans text-ds-caption1 font-medium whitespace-nowrap text-ds-fg-inverse shadow-ds-2"
          >
            {dica.texto}
          </div>,
          document.body,
        )}
    </aside>
  )
}

type GrupoProps = {
  grupo: SidebarGroup
  recolhida: boolean
  primeiro: boolean
  mostrarDica: (texto: string) => (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => void
  esconderDica: () => void
}

function Grupo({ grupo, recolhida, primeiro, mostrarDica, esconderDica }: GrupoProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const [aberto, setAberto] = useState(grupo.defaultOpen ?? true)
  /* No modo estreito não há título para clicar, então o grupo fica sempre aberto. */
  const visivel = recolhida || !grupo.collapsible || aberto

  const lista = (
    <ul role="list" className="flex flex-col gap-2">
      {grupo.items.map((item) => (
        <li key={item.label}>
          <Item item={item} recolhida={recolhida} aoEntrar={mostrarDica(item.label)} aoSair={esconderDica} />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="flex flex-col gap-4">
      {grupo.title &&
        (recolhida ? (
          !primeiro && <div aria-hidden="true" className="ds-costura mx-4 mb-8" />
        ) : grupo.collapsible ? (
          <button
            type="button"
            aria-expanded={aberto}
            aria-controls={id}
            onClick={() => setAberto((valor) => !valor)}
            className="ds-foco flex h-28 w-full cursor-pointer items-center justify-between rounded-ds-xs px-10 text-ds-caption1 font-medium text-ds-fg-subtle transition-colors duration-200 ease-ds hover:text-ds-fg"
          >
            <span className="truncate">{grupo.title}</span>
            <Icon
              icon={ArrowDown2}
              size={14}
              className={cn('transition-transform duration-200 ease-ds motion-reduce:transition-none', !aberto && '-rotate-90')}
            />
          </button>
        ) : (
          <p className="flex h-28 items-center truncate px-10 text-ds-caption1 font-medium text-ds-fg-subtle">{grupo.title}</p>
        ))}

      {grupo.collapsible ? (
        <motion.div
          id={id}
          initial={false}
          animate={{ height: visivel ? 'auto' : 0, opacity: visivel ? 1 : 0 }}
          transition={reduzir ? { duration: 0 } : molaSuave}
          inert={!visivel}
          /* A folga negativa deixa o anel de foco dos itens inteiro mesmo com o corte da animação. */
          className="-m-4 overflow-hidden p-4"
        >
          {lista}
        </motion.div>
      ) : (
        lista
      )}
    </div>
  )
}

type ItemProps = { item: SidebarItem; recolhida: boolean; aoEntrar: (evento: MouseEvent<HTMLElement> | FocusEvent<HTMLElement>) => void; aoSair: () => void }

function Item({ item, recolhida, aoEntrar, aoSair }: ItemProps) {
  const numero = typeof item.badge === 'number'
  const classes = cn(
    classeItem,
    recolhida ? 'justify-center px-0' : 'px-10',
    item.active ? 'bg-ds-pressed font-medium text-ds-fg' : 'text-ds-fg-secondary hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed',
  )

  const conteudo = (
    <>
      <span className="relative flex">
        <Icon icon={item.icon} size={16} variant={item.active ? 'Bold' : 'Linear'} />
        {recolhida && item.badge !== undefined && (
          <span aria-hidden="true" className="absolute -top-2 -right-2 size-6 rounded-ds-full bg-ds-brand ring-2 ring-ds-bg-subtle" />
        )}
      </span>
      <span className={cn('min-w-0 flex-1 truncate', recolhida && 'sr-only')}>{item.label}</span>
      {item.badge !== undefined && (
        <span
          className={cn(
            'shrink-0 rounded-ds-full text-ds-caption2 font-medium',
            recolhida && 'sr-only',
            numero ? 'min-w-20 bg-ds-border px-6 py-2 text-center text-ds-fg-secondary' : 'bg-ds-brand-subtle px-6 py-2 text-ds-brand-fg',
            item.disabled && 'bg-ds-bg-muted text-ds-fg-disabled',
          )}
        >
          {item.badge}
        </span>
      )}
    </>
  )

  const comuns = {
    className: classes,
    'aria-current': item.active ? ('page' as const) : undefined,
    onMouseEnter: aoEntrar,
    onMouseLeave: aoSair,
    onFocus: aoEntrar,
    onBlur: aoSair,
  }

  if (item.disabled) {
    return (
      <span role="link" aria-disabled="true" tabIndex={0} {...comuns}>
        {conteudo}
      </span>
    )
  }
  if (item.to !== undefined) {
    return (
      <LinkDeRota to={item.to} onClick={item.onClick} {...comuns}>
        {conteudo}
      </LinkDeRota>
    )
  }
  if (item.href !== undefined) {
    return (
      <a href={item.href} onClick={item.onClick} {...comuns}>
        {conteudo}
      </a>
    )
  }
  return (
    <button type="button" onClick={item.onClick} {...comuns}>
      {conteudo}
    </button>
  )
}

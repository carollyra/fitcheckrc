import { More } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Breadcrumbs, type BreadcrumbItem } from '../components/Breadcrumbs'
import { Button } from '../components/Button'
import { Dropdown } from '../components/Dropdown'
import type { Glifo } from '../components/Icon'
import { Tabs, type TabItem } from '../components/Tabs'

export type PageHeaderAction = {
  label: string
  onClick?: () => void
  /** Com `href`, a ação é um link de verdade. */
  href?: string
  icon?: Glifo
  /** A ação principal da página. Só a primeira marcada como `primary` fica em destaque. */
  variant?: 'primary' | 'secondary'
  loading?: boolean
  disabled?: boolean
}

export type PageHeaderProps = {
  title: ReactNode
  description?: ReactNode
  /** Do nível mais alto até a página atual. */
  breadcrumbs?: BreadcrumbItem[]
  /** Selo ao lado do título, como o status do currículo. */
  badge?: ReactNode
  /** Ações da página. Uma principal e as demais secundárias. */
  actions?: PageHeaderAction[]
  /** Quantas ações secundárias ficam à vista antes de irem para o menu "Mais ações". */
  maxVisibleActions?: number
  /** Abas embaixo do cabeçalho. O painel de cada aba fica por conta da página. */
  tabs?: TabItem[]
  tab?: string
  defaultTab?: string
  onTabChange?: (tab: string) => void
  /** Nome do grupo de abas para leitores de tela. */
  tabsLabel?: string
  /** Nível do título. Uma página tem um único `h1`. */
  titleAs?: 'h1' | 'h2'
  className?: string
}

function MenuDeAcoes({ acoes, className }: { acoes: PageHeaderAction[]; className?: string }) {
  if (acoes.length === 0) return null
  return (
    <span className={cn('shrink-0', className)}>
      <Dropdown.Root placement="bottom-end">
        <Dropdown.Trigger>
          <Button variant="tertiary" iconOnly={More} aria-label="Mais ações" />
        </Dropdown.Trigger>
        <Dropdown.Content aria-label="Mais ações">
          {acoes.map((acao) => (
            <Dropdown.Item
              key={acao.label}
              icon={acao.icon}
              disabled={acao.disabled || acao.loading}
              onSelect={() => {
                if (acao.href !== undefined) window.location.assign(acao.href)
                else acao.onClick?.()
              }}
            >
              {acao.label}
            </Dropdown.Item>
          ))}
        </Dropdown.Content>
      </Dropdown.Root>
    </span>
  )
}

/**
 * Cabeçalho de página: trilha, título, descrição, ações e abas. Decide sozinho qual ação fica em
 * destaque e quais vão para o menu, pela quantidade de ações e pela largura disponível.
 */
export function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  actions = [],
  maxVisibleActions = 2,
  tabs,
  tab,
  defaultTab,
  onTabChange,
  tabsLabel = 'Seções da página',
  titleAs: Titulo = 'h1',
  className,
}: PageHeaderProps) {
  /* Uma ação principal por página: a primeira marcada vence e as outras descem para secundárias. */
  const principal = actions.find((acao) => acao.variant === 'primary')
  const secundarias = actions.filter((acao) => acao !== principal)
  const aVista = secundarias.slice(0, Math.max(0, maxVisibleActions))
  const excedentes = secundarias.slice(aVista.length)
  const comAbas = tabs !== undefined && tabs.length > 0

  return (
    <header className={cn('@container flex w-full min-w-0 flex-col gap-16 font-ds-sans text-ds-strong', !comAbas && 'border-b border-ds-hairline pb-20', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} maxItems={4} />}

      <div className="flex flex-col gap-16 @min-[640px]:flex-row @min-[640px]:items-start @min-[640px]:justify-between">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-6">
            <Titulo className="min-w-0 text-ds-titulo-card text-ds-strong">{title}</Titulo>
            {badge}
          </div>
          {description && <p className="max-w-ds-prosa text-ds-corpo text-ds-subtle">{description}</p>}
        </div>

        {actions.length > 0 && (
          <div role="group" aria-label="Ações da página" className="flex shrink-0 flex-row-reverse items-center justify-end gap-8 @min-[640px]:flex-row">
            {/* Com espaço, as secundárias ficam à vista e só o excedente vai para o menu. */}
            <MenuDeAcoes acoes={excedentes} className="hidden @min-[640px]:block" />
            {aVista.length > 0 && (
              <div className="hidden items-center gap-8 @min-[640px]:flex">
                {aVista.map((acao) => (
                  <Button key={acao.label} variant="tertiary" leftIcon={acao.icon} href={acao.href} loading={acao.loading} disabled={acao.disabled} onClick={acao.onClick}>
                    {acao.label}
                  </Button>
                ))}
              </div>
            )}
            {/* Sem espaço, todas as secundárias moram no menu e a principal continua à vista. */}
            <MenuDeAcoes acoes={secundarias} className="@min-[640px]:hidden" />
            {principal && (
              <Button leftIcon={principal.icon} href={principal.href} loading={principal.loading} disabled={principal.disabled} onClick={principal.onClick}>
                {principal.label}
              </Button>
            )}
          </div>
        )}
      </div>

      {comAbas && <Tabs items={tabs} value={tab} defaultValue={defaultTab} onValueChange={onTabChange} label={tabsLabel} />}
    </header>
  )
}

import { Add, HambergerMenu } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from 'react'
import { Link as LinkDeRota } from 'react-router'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { useEsc } from './sobreposicao'

export type NavbarLink = {
  label: string
  /** Endereço comum (âncora). */
  href?: string
  /** Rota interna (react-router). */
  to?: string
  /** Página atual: recebe `aria-current="page"`. */
  active?: boolean
}

export type NavbarProps = {
  /** Marca, à esquerda. Normalmente um link para a página inicial. */
  brand: ReactNode
  links?: NavbarLink[]
  /** Ações à direita. No menu mobile, vão para o fim do painel, ocupam a largura toda e fecham o menu ao serem acionadas. */
  actions?: ReactNode
  /** Flutua presa no topo da janela. Desligue para usar a barra dentro de um quadro. */
  fixed?: boolean
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

const classeLink =
  'ds-foco inline-flex items-center whitespace-nowrap rounded-ds-xs text-ds-legenda transition-colors duration-200 ease-ds hover:text-ds-strong'

function ItemDeLink({ link, className, aoClicar }: { link: NavbarLink; className?: string; aoClicar?: () => void }) {
  const props = {
    'aria-current': link.active ? ('page' as const) : undefined,
    onClick: aoClicar,
    className: cn(classeLink, link.active ? 'font-medium text-ds-strong' : 'text-ds-default', className),
  }
  return link.to !== undefined ? (
    <LinkDeRota to={link.to} {...props}>
      {link.label}
    </LinkDeRota>
  ) : (
    <a href={link.href} {...props}>
      {link.label}
    </a>
  )
}

/** Ação de texto da barra, no mesmo peso dos links (por exemplo, "Entrar"). */
export function NavbarAcao({ className, type = 'button', ...resto }: ComponentProps<'button'>) {
  return <button type={type} className={cn(classeLink, 'cursor-pointer text-ds-default', className)} {...resto} />
}

/**
 * Barra superior flutuante: creme translúcido, cantos de 16px e sombra leve.
 * A troca para o menu mobile segue a largura do próprio contêiner, não a da janela.
 */
export function Navbar({ brand, links = [], actions, fixed = true, label = 'Principal', className }: NavbarProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  const painel = useRef<HTMLDivElement>(null)
  const idPainel = useId()
  const [menu, setMenu] = useState(false)

  const fechar = (devolverFoco: boolean) => {
    setMenu(false)
    if (devolverFoco) botao.current?.focus()
  }

  useEsc(menu, () => fechar(true))

  useEffect(() => {
    if (!menu) return
    painel.current?.querySelector<HTMLElement>('a, button')?.focus()
    const fora = (evento: PointerEvent) => {
      if (!raiz.current?.contains(evento.target as Node)) setMenu(false)
    }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [menu])

  return (
    <header
      ref={raiz}
      onBlur={(evento) => {
        /* O foco saiu da barra pelo teclado: o painel não fica aberto para trás. */
        if (menu && evento.relatedTarget && !evento.currentTarget.contains(evento.relatedTarget)) setMenu(false)
      }}
      className={cn(
        '@container z-(--ds-z-sticky) font-ds-sans text-ds-strong',
        fixed ? 'fixed top-[18px] left-1/2 w-[min(1100px,calc(100%-32px))] -translate-x-1/2' : 'relative w-full',
        className,
      )}
    >
      <div className="relative">
        <div className="flex items-center gap-28 rounded-[16px] border border-ds-hairline bg-ds-glass py-10 pr-10 pl-[22px] text-ds-legenda shadow-ds-2 backdrop-blur-[16px]">
          <div className="flex shrink-0 items-center">{brand}</div>

          {links.length > 0 && (
            <nav aria-label={label} className="hidden @tela-md:block">
              <ul role="list" className="flex items-center gap-28">
                {links.map((link) => (
                  <li key={link.label}>
                    <ItemDeLink link={link} />
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {actions && <div className="ml-auto hidden items-center gap-28 @tela-md:flex">{actions}</div>}

          <button
            ref={botao}
            type="button"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menu}
            aria-controls={idPainel}
            onClick={() => setMenu((aberto) => !aberto)}
            className="ds-foco ml-auto flex size-[43px] shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-ds-strong transition-colors duration-200 ease-ds hover:bg-ds-hover active:bg-ds-pressed @tela-md:hidden"
          >
            <Icon icon={menu ? Add : HambergerMenu} size={20} className={cn('transition-transform duration-200 ease-ds', menu && 'rotate-45')} />
          </button>
        </div>

        <AnimatePresence>
          {menu && (
            <motion.div
              ref={painel}
              id={idPainel}
              initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduzir ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.98, transition: transicao(0.12) }}
              transition={reduzir ? transicao(0.12) : molaSuave}
              style={{ transformOrigin: 'top center' }}
              className="absolute inset-x-0 top-full mt-8 flex flex-col rounded-[16px] border border-ds-hairline bg-ds-glass p-8 shadow-ds-2 backdrop-blur-[16px] @tela-md:hidden"
            >
              {links.length > 0 && (
                <nav aria-label={label}>
                  <ul role="list" className="flex flex-col">
                    {links.map((link) => (
                      <li key={link.label}>
                        <ItemDeLink link={link} className="h-44 w-full px-14 text-ds-corpo" aoClicar={() => fechar(false)} />
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {actions && (
                // O clique sobe das ações até aqui: quem agiu não precisa mais do menu aberto.
                <div
                  onClick={() => fechar(false)}
                  className={cn('flex flex-col gap-8 p-4 *:min-h-44 *:w-full *:justify-center', links.length > 0 && 'mt-8 border-t border-ds-hairline pt-12')}
                >
                  {actions}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

import { Add, HambergerMenu } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react'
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
  /** Força o estado. Sem a prop, a barra observa a rolagem sozinha. */
  scrolled?: boolean
  /** Elemento que rola. Sem a prop, usa o ancestral com rolagem mais próximo ou a janela. */
  scrollContainer?: RefObject<HTMLElement | null>
  /** Gruda no topo do contêiner de rolagem. */
  sticky?: boolean
  /** Nome da navegação para leitores de tela. */
  label?: string
  className?: string
}

/* Depois deste tanto de rolagem a barra vira vidro. */
const LIMIAR = 8

function ancestralComRolagem(elemento: HTMLElement | null): HTMLElement | null {
  let atual = elemento?.parentElement ?? null
  while (atual && atual !== document.body && atual !== document.documentElement) {
    const { overflowY } = getComputedStyle(atual)
    if (overflowY === 'auto' || overflowY === 'scroll') return atual
    atual = atual.parentElement
  }
  return null
}

const classeLink =
  'ds-foco inline-flex items-center whitespace-nowrap rounded-ds-full text-ds-subheadline transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed'

function ItemDeLink({ link, className, aoClicar }: { link: NavbarLink; className?: string; aoClicar?: () => void }) {
  const props = {
    'aria-current': link.active ? ('page' as const) : undefined,
    onClick: aoClicar,
    className: cn(classeLink, link.active ? 'font-medium text-ds-fg' : 'text-ds-fg-muted', className),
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

/**
 * Barra superior. Transparente no topo; ao rolar vira uma pílula de vidro com borda fina.
 * A troca para o menu mobile segue a largura do próprio contêiner, não a da janela.
 */
export function Navbar({ brand, links = [], actions, scrolled, scrollContainer, sticky = true, label = 'Principal', className }: NavbarProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  const painel = useRef<HTMLDivElement>(null)
  const idPainel = useId()
  const [rolou, setRolou] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    if (scrolled !== undefined) return
    const alvo = scrollContainer?.current ?? ancestralComRolagem(raiz.current)
    const fonte: HTMLElement | Window = alvo ?? window
    const ler = () => setRolou((alvo ? alvo.scrollTop : window.scrollY) > LIMIAR)
    ler()
    fonte.addEventListener('scroll', ler, { passive: true })
    return () => fonte.removeEventListener('scroll', ler)
  }, [scrolled, scrollContainer])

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

  const vidro = (scrolled ?? rolou) || menu

  return (
    <header
      ref={raiz}
      onBlur={(evento) => {
        /* O foco saiu da barra pelo teclado: o painel não fica aberto para trás. */
        if (menu && evento.relatedTarget && !evento.currentTarget.contains(evento.relatedTarget)) setMenu(false)
      }}
      className={cn('@container z-(--ds-z-sticky) w-full font-ds-sans text-ds-fg', sticky && 'sticky top-0', className)}
    >
      <div className={cn('relative transition-[padding] duration-300 ease-ds motion-reduce:transition-none', vidro ? 'px-12 pt-8' : 'px-0 pt-0')}>
        <div
          className={cn(
            'mx-auto flex max-w-ds-conteudo items-center gap-8 rounded-ds-full transition-all duration-300 ease-ds motion-reduce:transition-none',
            vidro ? 'ds-vidro h-52 pr-8 pl-20 shadow-ds-1' : 'h-64 border border-transparent px-20',
          )}
        >
          <div className="flex shrink-0 items-center">{brand}</div>

          {links.length > 0 && (
            <nav aria-label={label} className="ml-16 hidden @tela-md:block">
              <ul role="list" className="flex items-center gap-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <ItemDeLink link={link} className="h-36 px-12" />
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {actions && <div className="ml-auto hidden items-center gap-8 @tela-md:flex">{actions}</div>}

          <button
            ref={botao}
            type="button"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menu}
            aria-controls={idPainel}
            onClick={() => setMenu((aberto) => !aberto)}
            className="ds-foco ml-auto flex size-40 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-fg transition-colors duration-200 ease-ds hover:bg-ds-hover active:bg-ds-pressed @tela-md:hidden"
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
              className="ds-vidro absolute inset-x-12 top-full mt-8 flex flex-col rounded-ds-lg p-8 shadow-ds-3 @tela-md:hidden"
            >
              {links.length > 0 && (
                <nav aria-label={label}>
                  <ul role="list" className="flex flex-col">
                    {links.map((link) => (
                      <li key={link.label}>
                        <ItemDeLink link={link} className="h-44 w-full px-12 text-ds-callout" aoClicar={() => fechar(false)} />
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
              {actions && (
                // O clique sobe das ações até aqui: quem agiu não precisa mais do menu aberto.
                <div
                  onClick={() => fechar(false)}
                  className={cn('flex flex-col gap-8 p-4 *:w-full', links.length > 0 && 'mt-8 border-t border-ds-border pt-12')}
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

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SearchNormal1 } from 'iconsax-react'
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'
import { useEsc, usePrenderFoco, useTravarRolagem } from './sobreposicao'

export type CommandItem = {
  id: string
  label: string
  /** Texto menor, à direita do rótulo. */
  description?: string
  icon?: Glifo
  /** Atalho mostrado no fim da linha: `['⌘', 'K']`. */
  shortcut?: string[]
  /** Palavras extras que também encontram o item. */
  keywords?: string
  disabled?: boolean
  onSelect: () => void
}

export type CommandGroup = { label: string; items: CommandItem[] }

export type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  groups: CommandGroup[]
  /** Nome acessível do diálogo. */
  label?: string
  placeholder?: string
  emptyText?: ReactNode
  /** Fecha ao escolher um item. */
  closeOnSelect?: boolean
  footer?: ReactNode
  className?: string
}

const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

/**
 * Paleta de comandos: um diálogo com campo de busca e lista filtrada, navegável pelas setas.
 * Segue o padrão combobox com listbox: o foco fica no campo e a opção ativa é anunciada por aria-activedescendant.
 */
export function CommandPalette({
  open,
  onOpenChange,
  groups,
  label = 'Paleta de comandos',
  placeholder = 'Buscar…',
  emptyText = 'Nada encontrado.',
  closeOnSelect = true,
  footer,
  className,
}: CommandPaletteProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const caixa = useRef<HTMLDivElement>(null)
  const lista = useRef<HTMLDivElement>(null)
  const [termo, setTermo] = useState('')
  const [ativo, setAtivo] = useState(0)

  const filtrados = useMemo(() => {
    const busca = semAcento(termo.trim())
    return groups
      .map((grupo) => ({
        ...grupo,
        items: grupo.items.filter((item) => !busca || semAcento(`${item.label} ${item.description ?? ''} ${item.keywords ?? ''}`).includes(busca)),
      }))
      .filter((grupo) => grupo.items.length > 0)
  }, [groups, termo])
  const plano = useMemo(() => filtrados.flatMap((grupo) => grupo.items), [filtrados])

  const fechar = () => onOpenChange(false)
  useEsc(open, fechar)
  usePrenderFoco(caixa, open)
  useTravarRolagem(open)

  /* A opção ativa nunca começa num item desabilitado. */
  const primeiroLivre = Math.max(0, plano.findIndex((item) => !item.disabled))
  const ultimoLivre = Math.max(0, plano.findLastIndex((item) => !item.disabled))
  const marcado = plano[ativo]?.disabled ? primeiroLivre : ativo

  /* Cada abertura começa com a busca limpa. */
  const [eraAberta, setEraAberta] = useState(open)
  if (eraAberta !== open) {
    setEraAberta(open)
    if (open) {
      setTermo('')
      setAtivo(0)
    }
  }

  useEffect(() => {
    lista.current?.querySelector('[data-ativo="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [marcado, termo])

  const escolher = (item: CommandItem | undefined) => {
    if (!item || item.disabled) return
    item.onSelect()
    if (closeOnSelect) fechar()
  }

  const mover = (passo: number) => {
    if (plano.length === 0) return
    let proximo = marcado
    for (let i = 0; i < plano.length; i++) {
      proximo = (proximo + passo + plano.length) % plano.length
      if (!plano[proximo].disabled) break
    }
    setAtivo(proximo)
  }

  const tecla = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === 'ArrowDown') {
      evento.preventDefault()
      mover(1)
    } else if (evento.key === 'ArrowUp') {
      evento.preventDefault()
      mover(-1)
    } else if (evento.key === 'Home') {
      evento.preventDefault()
      setAtivo(primeiroLivre)
    } else if (evento.key === 'End') {
      evento.preventDefault()
      setAtivo(ultimoLivre)
    } else if (evento.key === 'Enter') {
      evento.preventDefault()
      escolher(plano[marcado])
    }
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="ds fixed inset-0 z-(--ds-z-modal) flex items-start justify-center bg-transparent px-16 pt-[12vh]">
          <motion.div
            aria-hidden="true"
            onClick={fechar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transicao()}
            className="absolute inset-0 bg-ds-overlay"
          />
          <motion.div
            ref={caixa}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={reduzir ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduzir ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.99, transition: transicao(0.12) }}
            transition={reduzir ? transicao() : molaSuave}
            className={cn(
              'relative flex max-h-[min(480px,70vh)] w-full max-w-[560px] flex-col overflow-hidden rounded-ds-lg border border-ds-line bg-ds-elevated shadow-ds-4 outline-none',
              className,
            )}
          >
            <div className="flex items-center gap-10 border-b border-ds-hairline px-16">
              <Icon icon={SearchNormal1} size={16} className="shrink-0 text-ds-subtle" />
              <input
                data-autofocus
                role="combobox"
                aria-expanded="true"
                aria-controls={`${id}-lista`}
                aria-activedescendant={plano[marcado] && !plano[marcado].disabled ? `${id}-${plano[marcado].id}` : undefined}
                aria-autocomplete="list"
                aria-label={label}
                value={termo}
                onChange={(evento) => {
                  setTermo(evento.target.value)
                  setAtivo(0)
                }}
                onKeyDown={tecla}
                placeholder={placeholder}
                autoComplete="off"
                spellCheck={false}
                className="h-52 min-w-0 flex-1 bg-transparent text-ds-corpo text-ds-strong outline-none placeholder:text-ds-placeholder"
              />
              <kbd className="rounded-ds-xs border border-ds-hairline bg-ds-tint px-6 py-2 text-ds-pequeno text-ds-subtle">Esc</kbd>
            </div>

            <div ref={lista} id={`${id}-lista`} role="listbox" aria-label={label} className="min-h-0 flex-1 overflow-y-auto p-8">
              {plano.length === 0 && (
                <p role="status" className="px-12 py-24 text-center text-ds-legenda text-ds-subtle">
                  {emptyText}
                </p>
              )}
              {filtrados.map((grupo) => (
                <div key={grupo.label} role="group" aria-label={grupo.label} className="flex flex-col">
                  <p aria-hidden="true" className="ds-rotulo px-10 pt-10 pb-6">
                    {grupo.label}
                  </p>
                  {grupo.items.map((item) => {
                    const indice = plano.indexOf(item)
                    const selecionado = indice === marcado && !item.disabled
                    return (
                      <div
                        key={item.id}
                        id={`${id}-${item.id}`}
                        role="option"
                        aria-selected={selecionado}
                        aria-disabled={item.disabled || undefined}
                        data-ativo={selecionado}
                        onPointerMove={() => !item.disabled && setAtivo(indice)}
                        onClick={() => escolher(item)}
                        className={cn(
                          'flex h-40 cursor-pointer items-center gap-10 rounded-ds-sm px-10 text-ds-legenda text-ds-default',
                          selecionado && 'bg-ds-recessed text-ds-strong',
                          item.disabled && 'cursor-not-allowed text-ds-placeholder',
                        )}
                      >
                        {item.icon && <Icon icon={item.icon} size={16} className="shrink-0 text-ds-subtle" />}
                        <span className="min-w-0 truncate font-medium">{item.label}</span>
                        {item.description && <span className="min-w-0 flex-1 truncate text-ds-subtle">{item.description}</span>}
                        {item.shortcut && (
                          <span className="ml-auto flex shrink-0 gap-4">
                            {item.shortcut.map((parte, posicao) => (
                              <kbd key={`${parte}-${posicao}`} className="rounded-ds-xs border border-ds-hairline bg-ds-tint px-6 py-2 text-ds-pequeno text-ds-subtle">
                                {parte}
                              </kbd>
                            ))}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>

            {footer && <div className="border-t border-ds-hairline px-16 py-10 text-ds-pequeno text-ds-subtle">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

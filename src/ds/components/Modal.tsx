import { Add } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { useDialogoModal } from './sobreposicao'

export type ModalSize = 'sm' | 'md' | 'lg'

const larguras: Record<ModalSize, number> = { sm: 400, md: 520, lg: 720 }

export type ModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** Ações do rodapé, alinhadas à direita. A principal vem por último. */
  footer?: ReactNode
  size?: ModalSize
  /** `false` desliga o fechar por Esc e por clique fora: só os botões fecham. */
  dismissible?: boolean
  /** Esconde o botão de fechar do canto. Garanta outra saída no rodapé. */
  hideClose?: boolean
  children?: ReactNode
  className?: string
}

/**
 * Diálogo modal. Prende o foco enquanto aberto e o devolve a quem abriu; para o foco começar
 * num campo específico, marque-o com `data-autofocus`.
 */
export function Modal({ open, onOpenChange, title, description, footer, size = 'md', dismissible = true, hideClose = false, children, className }: ModalProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const fechar = () => onOpenChange(false)
  const painel = useDialogoModal(open, fechar, dismissible)

  return createPortal(
    <AnimatePresence>
      {open && (
        <div key="modal" className="fixed inset-0 z-(--ds-z-modal) flex items-center justify-center p-16 font-ds-sans text-ds-fg md:p-24">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: transicao(0.16) }}
            transition={transicao(0.32)}
            onClick={dismissible ? fechar : undefined}
            className="absolute inset-0 bg-ds-overlay backdrop-blur-ds-sm"
          />
          <motion.div
            ref={painel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-titulo`}
            aria-describedby={description ? `${id}-descricao` : undefined}
            tabIndex={-1}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.97, transition: transicao(0.16) }}
            transition={reduzir ? transicao(0.12) : molaSuave}
            style={{ maxWidth: larguras[size] }}
            className={cn(
              'relative flex max-h-full w-full flex-col rounded-ds-xl border border-ds-border bg-ds-surface-raised shadow-ds-4 outline-none',
              className,
            )}
          >
            <div className="flex items-start gap-16 px-24 pt-24 pb-4">
              <div className="flex min-w-0 flex-1 flex-col gap-6">
                <h2 id={`${id}-titulo`} className="text-ds-texto-grande font-semibold text-ds-fg">
                  {title}
                </h2>
                {description && (
                  <p id={`${id}-descricao`} className="text-ds-legenda text-ds-fg-muted">
                    {description}
                  </p>
                )}
              </div>
              {!hideClose && (
              <button
                type="button"
                aria-label="Fechar"
                onClick={fechar}
                className="ds-foco -mt-4 -mr-8 flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-fg-muted transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-fg active:bg-ds-pressed"
              >
                <Icon icon={Add} size={24} className="rotate-45" />
              </button>
            )}
            </div>
            {children && <div className="min-h-0 flex-1 overflow-y-auto px-24 py-16 text-ds-legenda text-ds-fg-secondary">{children}</div>}
            {footer && <div className="flex flex-col-reverse gap-8 px-24 pt-12 pb-24 sm:flex-row sm:justify-end">{footer}</div>}
            {!footer && <div className="h-8 shrink-0" />}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

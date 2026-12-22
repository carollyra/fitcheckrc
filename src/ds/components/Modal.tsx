import type { ReactNode } from 'react'
import { Dialog, type DialogSize } from './Dialog'

/* O Modal virou Dialog. Este arquivo mantém o nome antigo funcionando e repassa as peças novas. */
export * from './Dialog'
export * from './LayerDialog'

export type ModalSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<ModalSize, DialogSize> = { sm: 'sm', md: 'base', lg: 'lg' }

export type ModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** Ações do rodapé, alinhadas à direita. A principal vem por último. */
  footer?: ReactNode
  size?: ModalSize
  /** `false` desliga o fechar por clique fora. */
  dismissible?: boolean
  /** Esconde o botão de fechar do canto. Garanta outra saída no rodapé. */
  hideClose?: boolean
  children?: ReactNode
  className?: string
}

/** @deprecated Use `Dialog` (composto) ou `LayerDialog` (com rodapé de ações). */
export function Modal({ open, onOpenChange, title, description, footer, size = 'md', dismissible = true, hideClose = false, children, className }: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange} disablePointerDismissal={!dismissible}>
      <Dialog.Content size={tamanhos[size]} className={className}>
        <Dialog.Title>{title}</Dialog.Title>
        {description && <Dialog.Description>{description}</Dialog.Description>}
        {!hideClose && <Dialog.Close />}
        {children}
        {footer && <div className="flex flex-col-reverse gap-8 pt-12 sm:flex-row sm:justify-end">{footer}</div>}
      </Dialog.Content>
    </Dialog.Root>
  )
}

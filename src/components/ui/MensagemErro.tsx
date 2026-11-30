import { InfoCircle } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

type MensagemErroProps = {
  id: string
  /** Fica no DOM mesmo oculta, para o leitor de tela anunciar quando aparecer. */
  visivel: boolean
  children: ReactNode
  className?: string
}

/** Mensagem curta de validação abaixo de um campo. */
export function MensagemErro({ id, visivel, children, className }: MensagemErroProps) {
  return (
    <p
      id={id}
      role="alert"
      className={cn('flex items-center gap-6 text-body-sm text-yellow-700', visivel ? 'animate-fade-up' : 'sr-only', className)}
    >
      {visivel && (
        <>
          <Icon icon={InfoCircle} />
          {children}
        </>
      )}
    </p>
  )
}

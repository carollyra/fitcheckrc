import { InfoCircle } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from './Icon'

type MensagemErroProps = {
  id: string
  /** Fica no DOM mesmo oculta, para o leitor de tela anunciar quando aparecer. */
  visivel: boolean
  /** `aviso` (amarelo) para a caixa de prompt; `erro` (vermelho) para campos de formulário. */
  tom?: 'aviso' | 'erro'
  children: ReactNode
  className?: string
}

/** Mensagem curta de validação abaixo de um campo. */
export function MensagemErro({ id, visivel, tom = 'aviso', children, className }: MensagemErroProps) {
  return (
    <p
      id={id}
      role="alert"
      className={cn(
        'flex items-center gap-6 text-body-sm',
        tom === 'erro' ? 'text-red-700' : 'text-yellow-700',
        visivel ? 'animate-fade-up' : 'sr-only',
        className,
      )}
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

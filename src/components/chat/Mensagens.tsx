import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Mensagem do Fitcheck: ✦ seguido do texto. */
export function MensagemAssistente({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-start gap-12 text-body-md font-normal', className)}>
      <span aria-hidden="true" className="font-display font-semibold tracking-logo text-primary-500">
        ✦
      </span>
      <p className="min-w-0 flex-1 text-neutral-700">
        <span className="sr-only">Fitcheck: </span>
        {children}
      </p>
    </div>
  )
}

/** Mensagem da pessoa, alinhada à direita. */
export function MensagemUsuario({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end p-10">
      <p className="max-w-bubble rounded-xl bg-neutral-50 px-12 py-16 text-body-md font-normal break-words text-neutral-900">
        <span className="sr-only">Você: </span>
        {children}
      </p>
    </div>
  )
}

export function IndicadorDigitando() {
  return (
    <MensagemAssistente>
      <span aria-hidden="true" className="animate-pulse text-neutral-400">
        digitando…
      </span>
      <span className="sr-only">escrevendo uma resposta</span>
    </MensagemAssistente>
  )
}

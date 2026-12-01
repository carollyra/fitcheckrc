import { forwardRef, useId, type InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'
import { MensagemErro } from './MensagemErro'

type CampoTextoProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  rotulo: string
  /** Esconde o rótulo na tela (continua disponível para leitores de tela). */
  rotuloOculto?: boolean
  /** Mensagem de validação; vazia esconde o erro. */
  erro?: string
}

/** Rótulo + campo + mensagem de erro, ligados por id. */
export const CampoTexto = forwardRef<HTMLInputElement, CampoTextoProps>(function CampoTexto(
  { rotulo, rotuloOculto = false, erro, className, ...props },
  ref,
) {
  const id = useId()
  const erroId = useId()

  return (
    <div className={cn('flex flex-col gap-8', className)}>
      <label htmlFor={id} className={rotuloOculto ? 'sr-only' : 'text-label text-neutral-700'}>
        {rotulo}
      </label>
      <input
        ref={ref}
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? erroId : undefined}
        className={cn(
          'h-44 w-full rounded-md border bg-neutral-0 px-12 text-body-sm text-neutral-900 outline-none placeholder:text-neutral-400',
          'transition-[border-color,box-shadow] duration-200 ease-apple',
          'focus-visible:border-primary-500 focus-visible:ring-3 focus-visible:ring-primary-100',
          erro ? 'border-red-500' : 'border-neutral-200',
        )}
        {...props}
      />
      <MensagemErro id={erroId} visivel={Boolean(erro)} tom="erro">
        {erro}
      </MensagemErro>
    </div>
  )
})

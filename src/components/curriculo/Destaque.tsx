import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

type DestaqueProps = {
  ativo: boolean
  children: ReactNode
  /** `tag`: etiqueta curta (ex.: "Figma"). `texto`: trecho corrido. */
  formato?: 'tag' | 'texto'
}

/** Marca um trecho alterado na folha: fundo verde suave com ✦. Some na impressão. */
export function Destaque({ ativo, children, formato = 'texto' }: DestaqueProps) {
  if (!ativo) return <>{children}</>

  return (
    <span
      className={cn(
        'animate-destaque rounded-sm bg-green-100 print:bg-transparent print:p-0',
        formato === 'tag'
          ? 'inline-flex items-center gap-4 px-8 py-2 text-label text-green-700 print:text-neutral-700'
          : 'box-decoration-clone px-4 py-2',
      )}
    >
      <span aria-hidden="true" className="text-primary-500 print:hidden">
        ✦{formato === 'texto' ? ' ' : ''}
      </span>
      {children}
      <span className="sr-only"> (alteração aplicada)</span>
    </span>
  )
}

import { cn } from '../../lib/cn'

const tons = {
  primary: 'bg-primary-50 text-primary-500',
  success: 'bg-green-100 text-green-700',
  warning: 'bg-yellow-100 text-yellow-700',
} as const

type CardPassoProps = {
  numero: string
  titulo: string
  descricao: string
  tom?: keyof typeof tons
  className?: string
}

/** Passo numerado da explicação "Como funciona". */
export function CardPasso({ numero, titulo, descricao, tom = 'primary', className }: CardPassoProps) {
  return (
    <div className={cn('flex flex-col items-start gap-12 rounded-lg p-24', className)}>
      <span className={cn('flex size-40 items-center justify-center rounded-full text-label', tons[tom])}>{numero}</span>
      <h3 className="font-display text-title font-semibold text-neutral-900">{titulo}</h3>
      <p className="text-body-sm text-neutral-500">{descricao}</p>
    </div>
  )
}

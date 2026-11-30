import { cn } from '../../lib/cn'

type BotaoSocialProps = {
  nome: string
  logo: string
  onClick: () => void
  className?: string
}

/** Botão de entrar com um provedor (Google, Apple, LinkedIn), só com o logo oficial. */
export function BotaoSocial({ nome, logo, onClick, className }: BotaoSocialProps) {
  return (
    <button
      type="button"
      aria-label={`Entrar com ${nome}`}
      onClick={onClick}
      className={cn(
        'flex h-48 cursor-pointer items-center justify-center rounded-md border border-neutral-200 bg-neutral-0 shadow-sm',
        'transition-[background-color,box-shadow] duration-200 ease-apple hover:bg-neutral-50 hover:shadow-md',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
        className,
      )}
    >
      <img src={logo} alt="" />
    </button>
  )
}

import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { itemLista } from '../../lib/lista'

type Variant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'subtle'
  | 'shortcut'
  | 'glass'
  | 'frosted'
  | 'elevated'
  | 'danger'
  | 'muted'
  | 'ghost'
type Size = 'xs' | 'sm' | 'chip' | 'md' | 'lg' | 'cta'

const variants: Record<Variant, string> = {
  /* Fundo escuro — "Criar conta" no card recomendado, "Aplicar" no mockup */
  primary: 'rounded-full bg-neutral-900 text-neutral-0 shadow-sm hover:bg-neutral-700',
  /* Fundo lilás — "Começar agora", "Assinar o Pro" */
  secondary: 'rounded-full bg-primary-50 text-primary-600 shadow-sm hover:bg-primary-100',
  /* Chips do PromptBox — "Anexar currículo", "Complementar currículo" */
  outline: 'rounded-full border border-neutral-200 bg-neutral-0 text-neutral-700 hover:bg-neutral-50',
  /* Chip com borda mais leve — "Complementar currículo" */
  subtle: 'rounded-full border border-neutral-100 bg-neutral-0 text-neutral-700 hover:bg-neutral-50',
  /* Atalhos de mensagem no chat */
  shortcut: 'rounded-full border-neutral-100 bg-neutral-0 text-neutral-900',
  /* Botão translúcido do header sobre o vídeo */
  glass:
    'rounded-md border border-neutral-0/40 bg-neutral-0/40 text-neutral-900 backdrop-blur-glass hover:bg-neutral-0/60',
  /* Botão branco com borda translúcida — "Baixar currículo" */
  frosted:
    'rounded-full border border-neutral-0/60 bg-neutral-0 text-neutral-700 shadow-sm backdrop-blur-glass hover:bg-neutral-50',
  /* Botão branco flutuante — CTA da tela de análise */
  elevated: 'rounded-full bg-neutral-0 text-neutral-900 shadow-md hover:shadow-lg',
  /* Ação destrutiva — "Excluir" */
  danger: 'rounded-full bg-red-500 text-neutral-0 shadow-sm hover:bg-red-700',
  /* Cinza claro ao lado do "Aplicar" — "Descartar" no antes e depois da Home */
  muted: 'rounded-full bg-neutral-100 text-neutral-900 shadow-sm hover:bg-neutral-200',
  /* Só texto, discreto — "Ver de novo" */
  ghost: 'rounded-full text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900',
}

const sizes: Record<Size, string> = {
  xs: 'gap-6 px-14 py-6 text-label',
  sm: 'h-32 gap-4 px-12 text-label',
  chip: 'gap-6 px-14 py-8 text-body-sm',
  md: 'h-40 gap-6 px-16 text-label',
  lg: 'h-40 gap-12 px-28 text-body-md font-medium',
  /* Botão de largura cheia dos modais — "Conhecer o Pro" */
  cta: 'h-44 gap-6 px-16 text-label',
}

type ButtonProps<T extends ElementType> = {
  as?: T
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: ReactNode
} & Omit<ComponentPropsWithRef<T>, 'as' | 'children'>

export function Button<T extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps<T>) {
  const Component: ElementType = as ?? 'button'
  const isNativeButton = Component === 'button'

  return (
    <Component
      {...(isNativeButton ? { type: 'button' } : null)}
      {...props}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap',
        // Atalhos seguem o padrão das listas (hover e foco translúcidos); os demais, o anel de foco padrão.
        variant === 'shortcut'
          ? itemLista
          : 'transition-[color,background-color,box-shadow] duration-200 ease-apple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        className,
      )}
    >
      {children}
    </Component>
  )
}

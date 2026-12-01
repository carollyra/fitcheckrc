import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { cn } from '../../lib/cn'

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
type Size = 'xs' | 'sm' | 'chip' | 'md' | 'lg' | 'cta'

const variants: Record<Variant, string> = {
  /* Fundo escuro — "Criar conta" no card recomendado, "Aplicar" no mockup */
  primary: 'bg-neutral-900 text-neutral-0 shadow-sm hover:bg-neutral-700',
  /* Fundo lilás — "Começar agora", "Assinar o Pro" */
  secondary: 'bg-primary-50 text-primary-600 shadow-sm hover:bg-primary-100',
  /* Chips do PromptBox — "Anexar currículo", "Complementar currículo" */
  outline: 'border border-neutral-200 bg-neutral-0 text-neutral-700 hover:bg-neutral-50',
  /* Chip com borda mais leve — "Complementar currículo" */
  subtle: 'border border-neutral-100 bg-neutral-0 text-neutral-700 hover:bg-neutral-50',
  /* Atalhos de mensagem no chat */
  shortcut: 'border border-neutral-100 bg-neutral-0 text-neutral-900 hover:bg-neutral-50',
  /* Botão translúcido do header sobre o vídeo */
  glass:
    'rounded-md border border-neutral-0/40 bg-neutral-0/40 text-neutral-900 backdrop-blur-glass hover:bg-neutral-0/60',
  /* Botão branco com borda translúcida — "Baixar currículo" */
  frosted:
    'border border-neutral-0/60 bg-neutral-0 text-neutral-700 shadow-sm backdrop-blur-glass hover:bg-neutral-50',
  /* Botão branco flutuante — CTA da tela de análise */
  elevated: 'bg-neutral-0 text-neutral-900 shadow-md hover:shadow-lg',
  /* Ação destrutiva — "Excluir" */
  danger: 'bg-red-500 text-neutral-0 shadow-sm hover:bg-red-700',
}

const sizes: Record<Size, string> = {
  xs: 'gap-6 px-14 py-6 text-label',
  sm: 'h-32 gap-4 px-12 text-label',
  chip: 'h-36 gap-6 px-16 text-body-sm',
  md: 'h-40 gap-6 px-16 text-label',
  lg: 'h-40 gap-12 px-24 text-body-md font-medium',
  /* Botão de largura cheia dos modais — "Conhecer o Pro" */
  cta: 'h-44 gap-6 px-16 text-label',
}

type ButtonProps<T extends ElementType> = {
  as?: T
  variant?: Variant
  size?: Size
  fullWidth?: boolean
  children: ReactNode
} & Omit<ComponentPropsWithoutRef<T>, 'as' | 'children'>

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
        'inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full',
        'transition-[color,background-color,box-shadow] duration-200 ease-apple',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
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

import type { ComponentPropsWithRef, ElementType, ReactNode } from 'react'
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
  | 'brand'
  | 'neutral'
  | 'dark'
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
  shortcut:
    'rounded-full border border-neutral-100 bg-neutral-0 text-neutral-900 hover:border-neutral-200 hover:bg-neutral-50',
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
  /* button type=primary (Figma): lilás forte, cantos de 10px */
  brand: 'rounded-md bg-primary-600 text-neutral-0 shadow-sm hover:bg-primary-700',
  /* button type=secondary (Figma): branco com borda, cantos de 10px */
  neutral: 'rounded-md border border-neutral-200 bg-neutral-0 text-neutral-900 shadow-sm hover:bg-neutral-50',
  /* Escuro com cantos de 10px — "Nova análise" no histórico vazio, CTA do Pro */
  dark: 'rounded-md bg-neutral-900 text-neutral-0 shadow-sm hover:bg-neutral-700',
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
        'disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-not-allowed aria-disabled:opacity-40',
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

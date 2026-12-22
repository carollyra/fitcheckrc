import type { HTMLAttributes, Ref } from 'react'
import { cn } from '../../lib/cn'

export type GridVariant = '2up' | '3up' | '4up' | '2-1' | '1-2' | '1-3'
export type GridGap = 'none' | 'sm' | 'md' | 'lg'

/*
 * As colunas respondem à largura do próprio Grid (container query), não à da janela:
 * a mesma grade serve numa página inteira, num painel lateral ou dentro de um cartão.
 */
const colunas: Record<GridVariant, string> = {
  '2up': '@[480px]:grid-cols-2',
  '3up': '@[480px]:grid-cols-2 @[720px]:grid-cols-3',
  '4up': '@[480px]:grid-cols-2 @[760px]:grid-cols-4',
  '2-1': '@[480px]:grid-cols-[2fr_1fr]',
  '1-2': '@[480px]:grid-cols-[1fr_2fr]',
  '1-3': '@[480px]:grid-cols-[1fr_3fr]',
}

const vaos: Record<GridGap, string> = { none: 'gap-0', sm: 'gap-8', md: 'gap-16', lg: 'gap-24' }

/* Empilhado, cada item depois do primeiro ganha uma linha fina em cima, com a mesma folga do vão. */
const divisores: Record<GridGap, string> = {
  none: '[&>*+*]:border-t [&>*+*]:border-ds-hairline @[480px]:[&>*+*]:border-t-0',
  sm: '[&>*+*]:border-t [&>*+*]:border-ds-hairline [&>*+*]:pt-8 @[480px]:[&>*+*]:border-t-0 @[480px]:[&>*+*]:pt-0',
  md: '[&>*+*]:border-t [&>*+*]:border-ds-hairline [&>*+*]:pt-16 @[480px]:[&>*+*]:border-t-0 @[480px]:[&>*+*]:pt-0',
  lg: '[&>*+*]:border-t [&>*+*]:border-ds-hairline [&>*+*]:pt-24 @[480px]:[&>*+*]:border-t-0 @[480px]:[&>*+*]:pt-0',
}

export type GridProps = HTMLAttributes<HTMLElement> & {
  /** Arranjo das colunas quando há largura: iguais (`2up`, `3up`, `4up`) ou assimétricas (`2-1`, `1-2`, `1-3`). */
  variant?: GridVariant
  /** Vão entre os itens: 0, 8, 16 ou 24px. */
  gap?: GridGap
  /** Enquanto os itens estão empilhados, separa um do outro com uma linha fina. */
  mobileDivider?: boolean
  /** Elemento da grade. Use `ul` ou `ol` quando os itens forem uma lista. */
  as?: 'div' | 'ul' | 'ol'
  /** Classes do contêiner externo, que mede a largura. `className` vai para a grade. */
  containerClassName?: string
  ref?: Ref<HTMLDivElement>
}

/** Grade de layout. Começa em uma coluna e abre conforme a largura do próprio contêiner. */
export function Grid({ variant = '2up', gap = 'md', mobileDivider = false, as = 'div', className, containerClassName, children, ref, ...resto }: GridProps) {
  const Grade = as
  return (
    <div ref={ref} className={cn('@container w-full min-w-0', containerClassName)}>
      <Grade
        role={as === 'div' ? undefined : 'list'}
        className={cn('grid min-w-0 grid-cols-1 [&>*]:min-w-0', colunas[variant], vaos[gap], mobileDivider && divisores[gap], className)}
        {...resto}
      >
        {children}
      </Grade>
    </div>
  )
}

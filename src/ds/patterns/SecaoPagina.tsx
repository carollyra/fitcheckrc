import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type SecaoPaginaProps = {
  /** Âncora da seção, usada pelos links da navegação. */
  id?: string
  /** Rótulo pequeno acima do título. */
  eyebrow?: ReactNode
  /** Título da seção. Use `.ds-destaque` na palavra que carrega a ideia. */
  title?: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  /** Largura do conteúdo: `conteudo` (1120px) ou `cheia`, para carrosséis e palcos que vão de borda a borda. */
  width?: 'conteudo' | 'cheia'
  /** Respiro vertical. `nenhum` para seções que controlam a própria altura. */
  spacing?: 'padrao' | 'compacto' | 'nenhum'
  /** Nível do título, para encaixar na hierarquia da página. */
  headingLevel?: 1 | 2 | 3
  /** Conteúdo à direita do cabeçalho (abas, botão), no alinhamento à esquerda. */
  aside?: ReactNode
  className?: string
  children?: ReactNode
}

const respiros: Record<NonNullable<SecaoPaginaProps['spacing']>, string> = {
  padrao: 'py-80 md:py-120',
  compacto: 'py-56 md:py-80',
  nenhum: '',
}

/** Seção de página: mesmo respiro, mesma largura e mesmo cabeçalho em toda a landing. */
export function SecaoPagina({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  width = 'conteudo',
  spacing = 'padrao',
  headingLevel = 2,
  aside,
  className,
  children,
}: SecaoPaginaProps) {
  const Titulo = `h${headingLevel}` as 'h1' | 'h2' | 'h3'
  const idTitulo = id ? `${id}-titulo` : undefined
  const temCabecalho = Boolean(eyebrow || title || description)

  return (
    <section id={id} aria-labelledby={title ? idTitulo : undefined} className={cn('scroll-mt-80', respiros[spacing], className)}>
      {temCabecalho && (
        <div
          className={cn(
            'mx-auto flex w-full max-w-ds-conteudo gap-24 px-20 md:px-32',
            align === 'center' ? 'flex-col items-center text-center' : 'flex-col md:flex-row md:items-end md:justify-between',
          )}
        >
          <div className={cn('flex flex-col gap-16', align === 'center' && 'items-center')}>
            {eyebrow && <p className="ds-rotulo">{eyebrow}</p>}
            {title && (
              <Titulo id={idTitulo} className="max-w-ds-prosa text-ds-titulo-card text-ds-strong md:text-ds-subtitulo">
                {title}
              </Titulo>
            )}
            {description && <p className="max-w-ds-prosa text-ds-corpo text-ds-subtle md:text-ds-corpo">{description}</p>}
          </div>
          {aside && align === 'left' && <div className="shrink-0">{aside}</div>}
        </div>
      )}
      {children && (
        <div className={cn(temCabecalho && 'mt-40 md:mt-64', width === 'conteudo' && 'mx-auto w-full max-w-ds-conteudo px-20 md:px-32')}>
          {children}
        </div>
      )}
    </section>
  )
}

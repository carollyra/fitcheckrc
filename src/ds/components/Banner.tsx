import { Add, ExportSquare } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Children,
  Fragment,
  createContext,
  isValidElement,
  useContext,
  useState,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode,
} from 'react'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon, type Glifo } from './Icon'

export type BannerVariant = 'info' | 'warning' | 'danger' | 'neutral'
export type BannerSize = 'base' | 'sm'

type Tom = { caixa: string; icone: string; cheio: string; contorno: string; link: string }

const tons: Record<BannerVariant, Tom> = {
  info: {
    caixa: 'border-ds-info-borda bg-ds-info-tint',
    icone: 'text-ds-info-texto',
    cheio: 'bg-ds-info text-ds-on-status',
    contorno: 'border border-ds-info-borda text-ds-info-texto',
    link: 'text-ds-info-texto',
  },
  warning: {
    caixa: 'border-ds-alerta-borda bg-ds-alerta-tint',
    icone: 'text-ds-alerta-texto',
    cheio: 'bg-ds-alerta text-ds-on-alerta',
    contorno: 'border border-ds-alerta-borda text-ds-alerta-texto',
    link: 'text-ds-alerta-texto',
  },
  danger: {
    caixa: 'border-ds-erro-borda bg-ds-erro-tint',
    icone: 'text-ds-erro-texto',
    cheio: 'bg-ds-erro text-ds-on-status',
    contorno: 'border border-ds-erro-borda text-ds-erro-texto',
    link: 'text-ds-erro-texto',
  },
  neutral: {
    caixa: 'border-ds-hairline bg-ds-tint',
    icone: 'text-ds-subtle',
    cheio: 'bg-ds-strong text-ds-inverse',
    contorno: 'border border-ds-line text-ds-strong',
    link: 'text-ds-link',
  },
}

const ContextoBanner = createContext<{ variant: BannerVariant; size: BannerSize }>({ variant: 'info', size: 'base' })

export type BannerActionProps = {
  /** Com `href`, a ação é um link de verdade. Sem ele, um botão. */
  href?: string
  /** Com `_blank`, entram o rel de segurança, o ícone e o aviso de nova aba. */
  target?: string
  rel?: string
  onClick?: MouseEventHandler<HTMLElement>
  /** `primary` é cheia, na cor da variante; `secondary` é só contorno. */
  emphasis?: 'primary' | 'secondary'
  /** `auto`: botão no tamanho base e link no fim do texto no `sm`. Force um dos dois quando precisar. */
  appearance?: 'auto' | 'button' | 'link'
  children: ReactNode
}

const comoLink = (appearance: BannerActionProps['appearance'], size: BannerSize) =>
  appearance === 'link' || ((appearance ?? 'auto') === 'auto' && size === 'sm')

/** Ação do Banner. Pega a cor da variante e o formato do tamanho do banner em que está. */
function Action({ href, target, rel, onClick, emphasis = 'primary', appearance = 'auto', children }: BannerActionProps) {
  const { variant, size } = useContext(ContextoBanner)
  const tom = tons[variant]
  const link = comoLink(appearance, size)
  const externo = target === '_blank'

  const classes = link
    ? cn('ds-foco cursor-pointer rounded-ds-xs font-medium underline decoration-1 underline-offset-4 hover:decoration-2', tom.link)
    : cn(
        'ds-foco inline-flex shrink-0 cursor-pointer items-center justify-center gap-6 rounded-ds-sm px-12 text-ds-legenda font-medium whitespace-nowrap transition-opacity duration-200 ease-ds hover:opacity-85 active:opacity-75',
        size === 'sm' ? 'h-28' : 'h-32',
        emphasis === 'primary' ? tom.cheio : tom.contorno,
      )

  const conteudo = (
    <>
      {children}
      {externo && (
        <>
          <Icon icon={ExportSquare} size={14} className={link ? 'ml-4 inline-block align-text-bottom' : undefined} />
          <span className="sr-only"> (abre em nova aba)</span>
        </>
      )}
    </>
  )

  if (href !== undefined) {
    return (
      <a href={href} target={target} rel={rel ?? (externo ? 'noopener noreferrer' : undefined)} onClick={onClick} className={classes}>
        {conteudo}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={classes}>
      {conteudo}
    </button>
  )
}

/** Abre fragmentos, para achar cada ação mesmo quando elas vêm agrupadas em `<>…</>`. */
function achatar(no: ReactNode): ReactNode[] {
  return Children.toArray(no).flatMap((filho) =>
    isValidElement<{ children?: ReactNode }>(filho) && filho.type === Fragment ? achatar(filho.props.children) : [filho],
  )
}

export type BannerProps = {
  variant?: BannerVariant
  /** `sm` é a faixa compacta de uma linha: título e descrição correm juntos e a ação vira link no fim do texto. */
  size?: BannerSize
  /** Ícone decorativo antes do texto. */
  icon?: Glifo
  title?: ReactNode
  /** Texto do aviso. Aceita qualquer conteúdo: links, listas, ênfase. */
  description?: ReactNode
  /** Uma ou mais `Banner.Action`. */
  action?: ReactNode
  /** Com esta prop, aparece o botão de fechar. É chamada depois que o banner termina de sair. */
  onDismiss?: () => void
  /** Nome acessível do botão de fechar. */
  dismissLabel?: string
  /** Controla a visibilidade por fora. Sem ela, o banner some sozinho ao ser fechado. */
  open?: boolean
  /** Por padrão, erro e alerta interrompem o leitor de tela (`alert`); os outros esperam a vez (`status`). */
  role?: 'alert' | 'status' | 'region' | 'none'
  className?: string
  /** Conteúdo extra embaixo da descrição. */
  children?: ReactNode
}

function BannerRaiz({
  variant = 'info',
  size = 'base',
  icon,
  title,
  description,
  action,
  onDismiss,
  dismissLabel = 'Fechar aviso',
  open,
  role,
  className,
  children,
}: BannerProps) {
  const reduzir = useReducedMotion()
  const [dispensado, setDispensado] = useState(false)
  const visivel = open ?? !dispensado
  const tom = tons[variant]
  const compacto = size === 'sm'
  /* Só título ou só descrição: ícone, texto e ação ficam centrados na mesma linha. */
  const blocoUnico = !children && (!title || !description)

  const acoes = achatar(action)
  const ehLink = (no: ReactNode) => isValidElement<BannerActionProps>(no) && no.type === Action && comoLink(no.props.appearance, size)
  const noTexto = compacto ? acoes.filter(ehLink) : []
  const aoLado = compacto ? acoes.filter((no) => !ehLink(no)) : acoes

  const fechar = () => {
    if (open === undefined) setDispensado(true)
    /* Controlado por fora: quem usa muda `open`, e a saída acontece do mesmo jeito. */
    else onDismiss?.()
  }

  return (
    <ContextoBanner value={{ variant, size }}>
      <AnimatePresence initial={false} onExitComplete={() => open === undefined && onDismiss?.()}>
        {visivel && (
          <motion.div
            role={role ?? (variant === 'danger' || variant === 'warning' ? 'alert' : 'status')}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduzir ? { opacity: 0, transition: transicao(0.12) } : { opacity: 0, y: -6, scale: 0.98, transition: transicao() }}
            transition={reduzir ? transicao(0.12) : molaSuave}
            className={cn(
              'flex w-full min-w-0 rounded-ds-md border font-ds-sans text-ds-legenda text-ds-default',
              compacto ? 'items-center gap-8 px-12 py-8' : cn('gap-12 p-16', blocoUnico ? 'items-center' : 'items-start'),
              tom.caixa,
              className,
            )}
          >
            {icon && (
              <span className={cn('flex h-20 shrink-0 items-center', tom.icone)}>
                <Icon icon={icon} size={compacto ? 16 : 20} variant="Bold" />
              </span>
            )}
            <div className={cn('flex min-w-0 flex-1 flex-wrap gap-x-16', compacto ? 'items-center gap-y-6' : 'items-center gap-y-12')}>
              {compacto ? (
                <div className="min-w-[min(100%,200px)] flex-1">
                  {title && <span className="font-semibold text-ds-strong">{title} </span>}
                  {description}
                  {noTexto.map((no, indice) => (
                    <Fragment key={indice}> {no}</Fragment>
                  ))}
                  {children}
                </div>
              ) : (
                <div className="flex min-w-[min(100%,240px)] flex-1 flex-col gap-2">
                  {title && <p className="font-semibold text-ds-strong">{title}</p>}
                  {description && <div>{description}</div>}
                  {children}
                </div>
              )}
              {aoLado.length > 0 && <div className="flex shrink-0 flex-wrap items-center gap-8">{aoLado}</div>}
            </div>
            {onDismiss && (
              <button
                type="button"
                aria-label={dismissLabel}
                onClick={fechar}
                className={cn(
                  'ds-foco flex size-28 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
                  compacto || blocoUnico ? '-my-4 -mr-4' : '-mt-4 -mr-4',
                )}
              >
                <Icon icon={Add} size={20} className="rotate-45" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </ContextoBanner>
  )
}

/**
 * Aviso em linha, dentro do fluxo da página: um recado sobre a tela ou a conta, com ação opcional.
 * Para confirmar algo que a pessoa acabou de fazer, use Toast.
 */
export const Banner = Object.assign(BannerRaiz, { Action }) as ((props: BannerProps) => ReactElement) & { Action: typeof Action }

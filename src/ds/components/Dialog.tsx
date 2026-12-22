import { Add } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { useAberto, useDialogoModal, useRaizDeCamada } from './sobreposicao'

export type DialogSize = 'sm' | 'base' | 'lg'
export type DialogRole = 'dialog' | 'alertdialog'

const larguras: Record<DialogSize, string> = { sm: 'max-w-[400px]', base: 'max-w-[520px]', lg: 'max-w-[720px]' }

type ContextoDialog = {
  aberto: boolean
  definir: (aberto: boolean) => void
  papel: DialogRole
  fechaFora: boolean
  id: string
  temDescricao: boolean
  registrarDescricao: (presente: boolean) => void
}

const Contexto = createContext<ContextoDialog | null>(null)

function useDialog(parte: string) {
  const contexto = useContext(Contexto)
  if (!contexto) throw new Error(`${parte} precisa estar dentro de Dialog.Root.`)
  return contexto
}

export type DialogRootProps = {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** `alertdialog` para avisos que pedem resposta: o leitor de tela interrompe e lê na hora. */
  role?: DialogRole
  /** Desliga o fechar por clique no fundo. Esc e os botões continuam fechando. */
  disablePointerDismissal?: boolean
  children: ReactNode
}

/** Guarda o estado aberto/fechado e o entrega às subpartes. Não desenha nada. */
function Root({ open, defaultOpen = false, onOpenChange, role = 'dialog', disablePointerDismissal, children }: DialogRootProps) {
  const id = useId()
  const [aberto, definir] = useAberto(open, defaultOpen, onOpenChange)
  const [temDescricao, registrarDescricao] = useState(false)
  /* O alerta pede uma resposta: por padrão, clicar fora não o dispensa. */
  const fechaFora = !(disablePointerDismissal ?? role === 'alertdialog')
  const valor = useMemo(
    () => ({ aberto, definir, papel: role, fechaFora, id, temDescricao, registrarDescricao }),
    [aberto, definir, role, fechaFora, id, temDescricao],
  )
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

type PropsDeClique = {
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  'aria-haspopup'?: 'dialog'
  'aria-expanded'?: boolean
}

export type DialogTriggerProps = {
  /** Um único elemento interativo, de preferência um `Button`. */
  children: ReactElement<PropsDeClique>
}

/** Liga o elemento filho à abertura do diálogo. */
function Trigger({ children }: DialogTriggerProps) {
  const { aberto, definir } = useDialog('Dialog.Trigger')
  return cloneElement(children, {
    'aria-haspopup': 'dialog',
    'aria-expanded': aberto,
    onClick: (evento: MouseEvent<HTMLElement>) => {
      children.props.onClick?.(evento)
      if (!evento.defaultPrevented) definir(true)
    },
  })
}

export type DialogContentProps = {
  /** Largura máxima: 400, 520 ou 720px. Uma classe `max-w-*` em `className` substitui. */
  size?: DialogSize
  className?: string
  children?: ReactNode
}

/**
 * O painel do diálogo, desenhado num portal. Prende o foco enquanto aberto e o devolve a quem abriu;
 * para o foco começar num elemento específico, marque-o com `data-autofocus`.
 */
function Content({ size = 'base', className, children }: DialogContentProps) {
  const reduzir = useReducedMotion()
  const { aberto, definir, papel, fechaFora, id, temDescricao } = useDialog('Dialog.Content')
  const fechar = () => definir(false)
  const painel = useDialogoModal(aberto, fechar)
  const raiz = useRaizDeCamada(aberto)
  const larguraPropria = /(^|\s)max-w-/.test(className ?? '')

  if (!raiz) return null

  return createPortal(
    <AnimatePresence>
      {aberto && (
        <div key="dialog" className="ds fixed inset-0 z-(--ds-z-modal) flex items-center justify-center bg-transparent p-16 text-ds-strong md:p-24">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: transicao(0.16) }}
            transition={transicao(0.32)}
            /* Clicar no fundo não tira o foco de dentro do painel. */
            onMouseDown={(evento) => evento.preventDefault()}
            onClick={fechaFora ? fechar : undefined}
            className="absolute inset-0 bg-ds-overlay backdrop-blur-ds-sm"
          />
          <motion.div
            ref={painel}
            role={papel}
            aria-modal="true"
            aria-labelledby={`${id}-titulo`}
            aria-describedby={temDescricao ? `${id}-descricao` : undefined}
            tabIndex={-1}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.97, transition: transicao(0.16) }}
            transition={reduzir ? transicao(0.12) : molaSuave}
            className={cn(
              'relative flex max-h-full w-full flex-col gap-12 overflow-y-auto rounded-ds-xl border border-ds-hairline bg-ds-elevated p-24 text-ds-legenda text-ds-default shadow-ds-4 outline-none',
              !larguraPropria && larguras[size],
              className,
            )}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    raiz,
  )
}

export type DialogTitleProps = HTMLAttributes<HTMLHeadingElement>

/** Título do diálogo. É ele que dá o nome acessível ao painel. */
function Title({ className, children, ...resto }: DialogTitleProps) {
  const { id } = useDialog('Dialog.Title')
  return (
    <h2 {...resto} id={`${id}-titulo`} className={cn('pr-32 text-ds-texto-grande font-semibold text-ds-strong', className)}>
      {children}
    </h2>
  )
}

export type DialogDescriptionProps = HTMLAttributes<HTMLParagraphElement>

/** Texto de apoio, lido junto com o título quando o diálogo abre. */
function Description({ className, children, ...resto }: DialogDescriptionProps) {
  const { id, registrarDescricao } = useDialog('Dialog.Description')
  useEffect(() => {
    registrarDescricao(true)
    return () => registrarDescricao(false)
  }, [registrarDescricao])
  return (
    <p {...resto} id={`${id}-descricao`} className={cn('-mt-6 text-ds-legenda text-ds-subtle', className)}>
      {children}
    </p>
  )
}

export type DialogCloseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** Um elemento interativo que passa a fechar o diálogo. Sem filho, desenha o X no canto do painel. */
  children?: ReactElement<PropsDeClique>
}

/** Fecha o diálogo. */
function Close({ children, className, 'aria-label': rotulo = 'Fechar', onClick, ...resto }: DialogCloseProps) {
  const { definir } = useDialog('Dialog.Close')
  if (children) {
    return cloneElement(children, {
      onClick: (evento: MouseEvent<HTMLElement>) => {
        children.props.onClick?.(evento)
        if (!evento.defaultPrevented) definir(false)
      },
    })
  }
  return (
    <button
      {...resto}
      type="button"
      aria-label={rotulo}
      onClick={(evento) => {
        onClick?.(evento)
        if (!evento.defaultPrevented) definir(false)
      }}
      className={cn(
        'ds-foco absolute top-16 right-16 flex size-32 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
        className,
      )}
    >
      <Icon icon={Add} size={24} className="rotate-45" />
    </button>
  )
}

/**
 * Diálogo modal composto: `Dialog.Root` guarda o estado, `Dialog.Trigger` abre, `Dialog.Content` é o painel,
 * com `Dialog.Title`, `Dialog.Description` e `Dialog.Close` dentro.
 */
export const Dialog = { Root, Trigger, Content, Title, Description, Close }

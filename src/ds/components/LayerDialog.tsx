import { Add } from 'iconsax-react'
import { AnimatePresence, motion, useDragControls, useReducedMotion, type PanInfo } from 'framer-motion'
import {
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Button } from './Button'
import { Icon } from './Icon'
import { useAberto, useDialogoModal, useMidia, useRaizDeCamada } from './sobreposicao'

export type LayerDialogSize = 'sm' | 'base' | 'lg'
export type LayerDialogPlacement = 'center' | 'top'

export type LayerDialogAction = {
  label: ReactNode
  /** Se devolver uma Promise, o diálogo fica em trabalho pendente até ela terminar. */
  onClick: () => void | Promise<unknown>
  /** `destructive` para excluir, sair sem salvar e outras ações sem volta. */
  variant?: 'primary' | 'destructive'
  loading?: boolean
  disabled?: boolean
}

export type LayerDialogProps = {
  open?: boolean
  defaultOpen?: boolean
  /** Chamado em toda mudança: ação, botão de cancelar, X, Esc, clique no fundo e arrasto. */
  onOpenChange?: (open: boolean) => void
  /** Elemento que abre o diálogo, de preferência um `Button`. */
  trigger?: ReactElement<PropsDeClique>
  title: ReactNode
  description?: ReactNode
  /** A ação principal do rodapé. O botão de cancelar entra sozinho ao lado dela. */
  action?: LayerDialogAction
  /** Substitui a ação principal quando há mais de uma, por exemplo um botão dividido. */
  actions?: ReactNode
  /** Texto do botão que fecha sem agir. */
  cancelText?: ReactNode
  /** Nome acessível do X do cabeçalho. */
  closeLabel?: string
  /** Trabalho em andamento: bloqueia X, Esc, fundo, arrasto e o botão de cancelar. */
  pending?: boolean
  /** `alertdialog` para confirmações: não fecha no clique fora e o foco começa no cancelar. */
  role?: 'dialog' | 'alertdialog'
  size?: LayerDialogSize
  /** No desktop, `top` prende o painel perto do topo, para conteúdo que muda de altura. */
  placement?: LayerDialogPlacement
  /** Altura máxima do painel. Passando dela, só o corpo rola. */
  maxHeight?: number | string
  className?: string
  children?: ReactNode
}

type PropsDeClique = {
  onClick?: (evento: MouseEvent<HTMLElement>) => void
  'aria-haspopup'?: 'dialog'
  'aria-expanded'?: boolean
}

const larguras: Record<LayerDialogSize, string> = { sm: 'sm:max-w-[400px]', base: 'sm:max-w-[520px]', lg: 'sm:max-w-[720px]' }

/** Quanto arrastar para baixo (px) ou com que velocidade (px/s) para a folha fechar no celular. */
const ARRASTE = { distancia: 120, velocidade: 600 }

/* Um diálogo aberto de dentro de outro avisa o de baixo, que recua um passo. */
const Camada = createContext<((aberto: boolean) => void) | null>(null)

const medida = (valor: number | string) => (typeof valor === 'number' ? `${valor}px` : valor)

/**
 * Diálogo em camadas: cabeçalho, corpo rolável e rodapé de ações. A ação principal vem por prop e o
 * botão de cancelar entra sozinho. No celular vira uma folha presa embaixo, que fecha por arrasto.
 */
export function LayerDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  trigger,
  title,
  description,
  action,
  actions,
  cancelText = 'Fechar',
  closeLabel = 'Fechar',
  pending = false,
  role = 'dialog',
  size = 'base',
  placement = 'center',
  maxHeight,
  className,
  children,
}: LayerDialogProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const arraste = useDragControls()
  const celular = useMidia('(max-width: 639px)')
  const avisarDeBaixo = useContext(Camada)
  const [aberto, definir] = useAberto(open, defaultOpen, onOpenChange)
  const [ocupado, setOcupado] = useState(false)
  const [acima, setAcima] = useState(0)

  const bloqueado = pending || ocupado || Boolean(action?.loading)
  const fechar = () => {
    if (!bloqueado) definir(false)
  }
  const painel = useDialogoModal(aberto, fechar)
  const raiz = useRaizDeCamada(aberto)

  useEffect(() => {
    if (!aberto || !avisarDeBaixo) return
    avisarDeBaixo(true)
    return () => avisarDeBaixo(false)
  }, [aberto, avisarDeBaixo])

  const avisar = useMemo(() => (entrou: boolean) => setAcima((atual) => Math.max(0, atual + (entrou ? 1 : -1))), [])

  const acionar = () => {
    const retorno = action?.onClick()
    if (!(retorno instanceof Promise)) return
    setOcupado(true)
    const liberar = () => setOcupado(false)
    retorno.then(liberar, liberar)
  }

  const aoSoltar = (_: unknown, info: PanInfo) => {
    if (info.offset.y > ARRASTE.distancia || info.velocity.y > ARRASTE.velocidade) fechar()
  }

  const recuado = acima > 0
  const temCorpo = children !== undefined && children !== null && children !== false
  const alerta = role === 'alertdialog'
  const arrastavel = celular && !bloqueado
  const fora = celular ? { y: '100%' } : { opacity: 0, scale: 0.94, y: 12 }
  const parado = reduzir ? { opacity: 1 } : recuado ? { opacity: 1, scale: 0.96, y: celular ? -8 : -12 } : { opacity: 1, scale: 1, y: 0 }
  const teto = celular ? (maxHeight === undefined ? '92dvh' : `min(${medida(maxHeight)}, 92dvh)`) : medida(maxHeight ?? 'min(640px, 100%)')

  const gatilho =
    trigger &&
    cloneElement(trigger, {
      'aria-haspopup': 'dialog',
      'aria-expanded': aberto,
      onClick: (evento: MouseEvent<HTMLElement>) => {
        trigger.props.onClick?.(evento)
        if (!evento.defaultPrevented) definir(true)
      },
    })

  if (!raiz) return gatilho ?? null

  return (
    <>
      {gatilho}
      {createPortal(
        <AnimatePresence>
          {aberto && (
            <div
              key="layer-dialog"
              className={cn(
                'ds fixed inset-0 z-(--ds-z-modal) flex justify-center overflow-hidden bg-transparent text-ds-strong',
                celular ? 'items-end' : placement === 'top' ? 'items-start px-24 pt-[10vh] pb-24' : 'items-center p-24',
              )}
            >
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: transicao(0.16) }}
                transition={transicao(0.32)}
                /* Clicar no fundo não tira o foco de dentro do painel. */
                onMouseDown={(evento) => evento.preventDefault()}
                onClick={alerta ? undefined : fechar}
                className={cn('absolute inset-0 bg-ds-overlay', !avisarDeBaixo && 'backdrop-blur-ds-sm')}
              />
              <motion.div
                ref={painel}
                role={role}
                aria-modal="true"
                aria-labelledby={`${id}-titulo`}
                aria-describedby={description ? `${id}-descricao` : undefined}
                aria-busy={bloqueado || undefined}
                tabIndex={-1}
                initial={reduzir ? { opacity: 0 } : fora}
                animate={parado}
                exit={reduzir ? { opacity: 0 } : { ...fora, transition: transicao(celular ? 0.24 : 0.16) }}
                transition={reduzir ? transicao(0.12) : molaSuave}
                drag={arrastavel ? 'y' : false}
                dragControls={arraste}
                dragListener={false}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 1 }}
                onDragEnd={aoSoltar}
                style={{ maxHeight: teto }}
                className={cn(
                  'relative flex w-full flex-col overflow-hidden border border-ds-hairline bg-ds-elevated shadow-ds-4 outline-none',
                  celular ? 'rounded-t-ds-xl border-b-0' : 'rounded-ds-xl',
                  larguras[size],
                  className,
                )}
              >
                <div
                  onPointerDown={arrastavel ? (evento) => arraste.start(evento) : undefined}
                  className={cn('flex shrink-0 flex-col', arrastavel && 'touch-none')}
                >
                  {celular && (
                    <div aria-hidden="true" className="flex h-20 items-end justify-center">
                      <span className="h-4 w-36 rounded-ds-full bg-ds-line" />
                    </div>
                  )}
                  <div className={cn('flex items-start gap-16 px-24 pb-16', temCorpo && 'border-b border-ds-hairline', celular ? 'pt-12' : 'pt-20')}>
                    <div className="flex min-w-0 flex-1 flex-col gap-4">
                      <h2 id={`${id}-titulo`} className="text-ds-texto-grande font-semibold text-ds-strong">
                        {title}
                      </h2>
                      {description && (
                        <p id={`${id}-descricao`} className="text-ds-legenda text-ds-subtle">
                          {description}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label={closeLabel}
                      aria-disabled={bloqueado || undefined}
                      onPointerDown={(evento) => evento.stopPropagation()}
                      onClick={fechar}
                      className="ds-foco -mt-4 -mr-8 flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed aria-disabled:cursor-not-allowed aria-disabled:text-ds-placeholder aria-disabled:hover:bg-transparent"
                    >
                      <Icon icon={Add} size={24} className="rotate-45" />
                    </button>
                  </div>
                </div>

                <Camada.Provider value={avisar}>
                  {temCorpo && (
                    <div className="min-h-0 flex-1 overflow-y-auto px-24 py-20 text-ds-legenda text-ds-default">{children}</div>
                  )}

                  <div className="flex shrink-0 flex-col-reverse gap-8 border-t border-ds-hairline bg-ds-tint px-24 py-16 sm:flex-row sm:items-center sm:justify-end">
                    <Button variant="tertiary" disabled={bloqueado} onClick={fechar} data-autofocus={alerta ? '' : undefined}>
                      {cancelText}
                    </Button>
                    {actions ??
                      (action && (
                        <Button
                          variant={action.variant ?? 'primary'}
                          loading={ocupado || action.loading}
                          disabled={action.disabled}
                          onClick={acionar}
                        >
                          {action.label}
                        </Button>
                      ))}
                  </div>
                </Camada.Provider>

                {/* Véu sobre o diálogo de baixo enquanto outro está aberto por cima. */}
                {recuado && <div aria-hidden="true" className="absolute inset-0 bg-ds-overlay opacity-40" />}
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        raiz,
      )}
    </>
  )
}

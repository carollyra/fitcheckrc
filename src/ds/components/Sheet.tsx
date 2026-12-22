import { Add } from 'iconsax-react'
import { AnimatePresence, motion, useDragControls, useReducedMotion, type PanInfo } from 'framer-motion'
import { useId, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { useDialogoModal, useRaizDeCamada } from './sobreposicao'

export type SheetSide = 'right' | 'left' | 'bottom'
export type SheetSize = 'sm' | 'md' | 'lg'

const larguras: Record<SheetSide, Record<SheetSize, number>> = {
  right: { sm: 320, md: 420, lg: 560 },
  left: { sm: 320, md: 420, lg: 560 },
  bottom: { sm: 480, md: 640, lg: 880 },
}

const lados: Record<SheetSide, { moldura: string; painel: string; fora: { x?: string; y?: string } }> = {
  right: { moldura: 'justify-end p-8', painel: 'h-full rounded-ds-xl', fora: { x: '105%' } },
  left: { moldura: 'justify-start p-8', painel: 'h-full rounded-ds-xl', fora: { x: '-105%' } },
  bottom: { moldura: 'items-end justify-center', painel: 'rounded-t-ds-xl border-b-0', fora: { y: '100%' } },
}

/** Quanto arrastar para baixo (px) ou com que velocidade (px/s) para o painel de baixo fechar. */
const ARRASTE = { distancia: 120, velocidade: 600 }

export type SheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** De onde o painel entra. Em `bottom` há uma alça para arrastar e fechar. */
  side?: SheetSide
  size?: SheetSize
  title: ReactNode
  description?: ReactNode
  /** Ações fixas no fim do painel. */
  footer?: ReactNode
  /** `false` desliga o fechar por Esc, clique fora e arraste. */
  dismissible?: boolean
  children?: ReactNode
  className?: string
}

/** Painel que desliza de uma borda da tela, com as mesmas garantias de foco e teclado do Modal. */
export function Sheet({ open, onOpenChange, side = 'right', size = 'md', title, description, footer, dismissible = true, children, className }: SheetProps) {
  const reduzir = useReducedMotion()
  const id = useId()
  const arraste = useDragControls()
  const fechar = () => onOpenChange(false)
  const painel = useDialogoModal(open, fechar, dismissible)
  const raiz = useRaizDeCamada(open)
  const lado = lados[side]
  const embaixo = side === 'bottom'
  const arrastavel = embaixo && dismissible

  const aoSoltar = (_: unknown, info: PanInfo) => {
    if (info.offset.y > ARRASTE.distancia || info.velocity.y > ARRASTE.velocidade) fechar()
  }

  if (!raiz) return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div key="sheet" className={cn('ds fixed inset-0 z-(--ds-z-modal) flex overflow-hidden bg-transparent text-ds-strong', lado.moldura)}>
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: transicao(0.2) }}
            transition={transicao(0.32)}
            onClick={dismissible ? fechar : undefined}
            className="absolute inset-0 bg-ds-overlay backdrop-blur-ds-sm"
          />
          <motion.div
            ref={painel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-titulo`}
            aria-describedby={description ? `${id}-descricao` : undefined}
            tabIndex={-1}
            initial={reduzir ? { opacity: 0 } : lado.fora}
            animate={reduzir ? { opacity: 1 } : { x: 0, y: 0 }}
            exit={reduzir ? { opacity: 0 } : { ...lado.fora, transition: transicao(0.24) }}
            transition={reduzir ? transicao(0.12) : molaSuave}
            drag={arrastavel ? 'y' : false}
            dragControls={arraste}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 1 }}
            onDragEnd={aoSoltar}
            style={{ maxWidth: larguras[side][size], maxHeight: embaixo ? '90dvh' : undefined }}
            className={cn('relative flex w-full flex-col border border-ds-hairline bg-ds-elevated shadow-ds-4 outline-none', lado.painel, className)}
          >
            {embaixo && (
              <div
                aria-hidden="true"
                onPointerDown={arrastavel ? (evento) => arraste.start(evento) : undefined}
                className={cn('flex h-24 shrink-0 touch-none items-center justify-center', arrastavel && 'cursor-grab active:cursor-grabbing')}
              >
                <span className="h-4 w-36 rounded-ds-full bg-ds-line" />
              </div>
            )}
            <div className={cn('flex items-start gap-16 px-24 pb-4', embaixo ? 'pt-4' : 'pt-24')}>
              <div className="flex min-w-0 flex-1 flex-col gap-6">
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
                aria-label="Fechar"
                onClick={fechar}
                className="ds-foco -mt-4 -mr-8 flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed"
              >
                <Icon icon={Add} size={24} className="rotate-45" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-24 py-16 text-ds-legenda text-ds-default">{children}</div>
            {footer && <div className="flex flex-col-reverse gap-8 border-t border-ds-hairline px-24 py-16 sm:flex-row sm:justify-end">{footer}</div>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    raiz,
  )
}

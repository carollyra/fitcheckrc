import { Copy, TickCircle } from 'iconsax-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { molaSuave, transicao } from '../tokens/motion'
import { mascarar, useCopiar } from './copiar'
import { Icon } from './Icon'

export type InlineCopyTextProps = {
  /** Trecho mostrado na frase. É também o que é copiado, a não ser que `copyText` exista. */
  text: string
  /** Texto copiado no lugar de `text`. */
  copyText?: string
  /** Nome do valor, como "CPF". Com ele, o leitor de tela anuncia "Copiar CPF" em vez de ler o trecho. */
  label?: string
  /** Ícone de copiar depois do trecho. Vira um visto por um instante depois da cópia. */
  icon?: boolean
  /** Mostra pontos no lugar do valor. Copiar continua levando o valor real. */
  masked?: boolean
  /** Forma mascarada própria, como "•••.•••.•••-09". */
  maskedText?: string
  disabled?: boolean
  copiedLabel?: string
  onCopy?: (text: string) => void
  className?: string
}

/** Trecho copiável dentro de uma frase: um clique copia e um aviso curto confirma. */
export function InlineCopyText({
  text,
  copyText,
  label,
  icon = false,
  masked = false,
  maskedText,
  disabled = false,
  copiedLabel = 'Copiado',
  onCopy,
  className,
}: InlineCopyTextProps) {
  const reduzir = useReducedMotion()
  const { estado, copiar } = useCopiar()
  const copiado = estado === 'copiado'
  const visivel = masked ? (maskedText ?? mascarar(text)) : text

  const aoCopiar = async () => {
    if (disabled) return
    const alvo = copyText ?? text
    if (await copiar(alvo)) onCopy?.(alvo)
  }

  return (
    <span className="relative inline-block max-w-full align-baseline">
      <button
        type="button"
        aria-disabled={disabled || undefined}
        aria-label={label ? `Copiar ${label}` : undefined}
        onClick={aoCopiar}
        className={cn(
          'ds-foco inline-flex max-w-full items-baseline gap-4 rounded-ds-xs px-6 text-left font-medium transition-colors duration-200 ease-ds',
          disabled
            ? 'cursor-not-allowed bg-ds-recessed text-ds-placeholder'
            : 'cursor-copy bg-ds-recessed text-ds-strong hover:bg-ds-hairline active:bg-ds-line',
          className,
        )}
      >
        {masked && !label && <span className="sr-only">Valor oculto</span>}
        <span aria-hidden={masked || undefined} className="min-w-0 wrap-anywhere">
          {visivel}
        </span>
        {!label && <span className="sr-only">, copiar</span>}
        {icon && <Icon icon={copiado ? TickCircle : Copy} size={14} className={cn('self-center', copiado && 'text-ds-sucesso-texto')} />}
      </button>

      <AnimatePresence>
        {copiado && (
          <motion.span
            aria-hidden="true"
            initial={reduzir ? { opacity: 0, x: '-50%' } : { opacity: 0, x: '-50%', y: 4, scale: 0.94 }}
            animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
            exit={{ opacity: 0, x: '-50%', transition: transicao(0.12) }}
            transition={reduzir ? transicao() : molaSuave}
            className="pointer-events-none absolute bottom-full left-1/2 z-(--ds-z-raised) mb-4 rounded-ds-xs bg-ds-contrast px-8 py-4 text-ds-pequeno font-medium whitespace-nowrap text-ds-inverse shadow-ds-2"
          >
            {copiedLabel}
          </motion.span>
        )}
      </AnimatePresence>

      <span role="status" className="sr-only">
        {copiado ? copiedLabel : estado === 'falhou' ? 'Não foi possível copiar' : ''}
      </span>
    </span>
  )
}

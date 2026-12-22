import { Copy, Eye, EyeSlash, TickCircle } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState, type ReactElement } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona, transicao } from '../tokens/motion'
import { mascarar, useCopiar } from './copiar'
import { Icon } from './Icon'
import { Tooltip } from './Tooltip'

export type ClipboardTextSize = 'sm' | 'md' | 'lg'
/** `end` corta no fim, `middle` corta no meio e mantém o final à vista, `wrap` quebra em várias linhas. */
export type ClipboardTextOverflow = 'end' | 'middle' | 'wrap'

const tamanhos: Record<ClipboardTextSize, { caixa: string; valor: string; botao: string; icone: 14 | 16 | 20 }> = {
  sm: { caixa: 'min-h-36', valor: 'px-10 py-6 text-ds-legenda', botao: 'w-36', icone: 14 },
  md: { caixa: 'min-h-[43px]', valor: 'px-12 py-8 text-ds-legenda', botao: 'w-[43px]', icone: 16 },
  lg: { caixa: 'min-h-52', valor: 'px-16 py-10 text-ds-corpo', botao: 'w-52', icone: 20 },
}

/** Quantos caracteres do final ficam sempre à vista no corte pelo meio. */
const FINAL_VISIVEL = 8

const classeBotao =
  'ds-foco flex shrink-0 self-stretch cursor-pointer items-center justify-center border-l border-ds-hairline text-ds-subtle outline-offset-[-2px] ' +
  'transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed'

export type ClipboardTextProps = {
  /** Valor mostrado na caixa. É também o que vai para a área de transferência, a não ser que `copyText` exista. */
  text: string
  /** Texto copiado no lugar de `text`: mostra a forma curta e copia a completa. */
  copyText?: string
  /** Nome do valor, como "Código da análise". Dá nome ao grupo e aos botões para o leitor de tela. */
  label?: string
  size?: ClipboardTextSize
  /** Letras de largura fixa, para chaves e códigos. */
  mono?: boolean
  /** Esconde o valor atrás de pontos e mostra o botão de revelar. Copiar continua levando o valor real. */
  masked?: boolean
  /** Forma mascarada própria, como "•••.•••.•••-09". Sem ela, só os dois últimos caracteres aparecem. */
  maskedText?: string
  revealed?: boolean
  defaultRevealed?: boolean
  onRevealedChange?: (revealed: boolean) => void
  overflow?: ClipboardTextOverflow
  /** Mostra a dica "Copiar" no hover e no foco do botão; depois de copiar, a dica vira "Copiado". */
  tooltip?: boolean
  copyLabel?: string
  copiedLabel?: string
  /** Chamado depois que o texto foi copiado, com o texto que foi para a área de transferência. */
  onCopy?: (text: string) => void
  className?: string
}

/** Valor em caixa com botão de copiar. A confirmação aparece no ícone e é anunciada por uma região viva. */
export function ClipboardText({
  text,
  copyText,
  label,
  size = 'md',
  mono = false,
  masked = false,
  maskedText,
  revealed: controlado,
  defaultRevealed = false,
  onRevealedChange,
  overflow = 'end',
  tooltip = false,
  copyLabel = 'Copiar',
  copiedLabel = 'Copiado',
  onCopy,
  className,
}: ClipboardTextProps) {
  const reduzir = useReducedMotion()
  const { estado, copiar } = useCopiar()
  const [interno, setInterno] = useState(defaultRevealed)
  const revelado = controlado ?? interno
  const escondido = masked && !revelado
  const medida = tamanhos[size]
  const visivel = escondido ? (maskedText ?? mascarar(text)) : text
  const copiado = estado === 'copiado'

  const aoCopiar = async () => {
    const alvo = copyText ?? text
    if (await copiar(alvo)) onCopy?.(alvo)
  }

  const alternar = () => {
    setInterno(!revelado)
    onRevealedChange?.(!revelado)
  }

  const noMeio = overflow === 'middle' && visivel.length > FINAL_VISIVEL * 2
  const fonte = mono && '[font-family:ui-monospace,monospace]'

  const comDica = (dica: string, botao: ReactElement<{ 'aria-describedby'?: string }>) =>
    tooltip ? (
      <Tooltip content={dica} delay={200}>
        {botao}
      </Tooltip>
    ) : (
      botao
    )

  const nomeRevelar = revelado ? 'Ocultar' : 'Mostrar'

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        'inline-flex max-w-full min-w-0 items-stretch rounded-ds-sm border border-ds-line bg-ds-base text-ds-strong',
        medida.caixa,
        className,
      )}
    >
      <span data-clipboard-valor className={cn('flex min-w-0 flex-1 items-center', medida.valor, fonte)}>
        {escondido && <span className="sr-only">Valor oculto</span>}
        {overflow === 'wrap' ? (
          <span aria-hidden={escondido || undefined} className="min-w-0 wrap-anywhere">
            {visivel}
          </span>
        ) : noMeio ? (
          // Duas metades: a primeira encolhe com reticências e a segunda nunca é cortada.
          <span aria-hidden={escondido || undefined} className="flex min-w-0 whitespace-pre">
            <span className="min-w-0 truncate">{visivel.slice(0, -FINAL_VISIVEL)}</span>
            <span className="shrink-0">{visivel.slice(-FINAL_VISIVEL)}</span>
          </span>
        ) : (
          <span aria-hidden={escondido || undefined} className="min-w-0 truncate">
            {visivel}
          </span>
        )}
      </span>

      {masked &&
        comDica(
          `${nomeRevelar} valor`,
          <button
            type="button"
            aria-pressed={revelado}
            aria-label={label ? `Mostrar valor: ${label}` : 'Mostrar valor'}
            onClick={alternar}
            className={cn(classeBotao, medida.botao)}
          >
            <Icon icon={revelado ? EyeSlash : Eye} size={medida.icone} />
          </button>,
        )}

      {comDica(
        copiado ? copiedLabel : copyLabel,
        <button
          type="button"
          aria-label={label ? `${copyLabel}: ${label}` : copyLabel}
          onClick={aoCopiar}
          className={cn(classeBotao, 'rounded-r-ds-sm', medida.botao)}
        >
          <motion.span
            key={copiado ? 'copiado' : 'copiar'}
            initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={reduzir ? transicao() : molaBrincalhona}
            className={cn('flex', copiado && 'text-ds-sucesso-texto')}
          >
            <Icon icon={copiado ? TickCircle : Copy} size={medida.icone} />
          </motion.span>
        </button>,
      )}

      <span role="status" className="sr-only">
        {copiado ? copiedLabel : estado === 'falhou' ? 'Não foi possível copiar' : ''}
      </span>
    </div>
  )
}

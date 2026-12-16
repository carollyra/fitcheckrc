import { motion, useReducedMotion } from 'framer-motion'
import { useId, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { Spinner } from './Spinner'

export type SwitchSize = 'sm' | 'md' | 'lg'

// Brincalhona, mas contida: passa do ponto menos que a folga do trilho, para o miolo não sair dele.
const molaDoMiolo = { type: 'spring', stiffness: 420, damping: 22, mass: 0.8 } as const

/* Medidas em px: o miolo anda `largura - miolo - 2 * BORDA` e estica `estica` ao ser pressionado. */
const BORDA = 2
const tamanhos: Record<SwitchSize, { trilho: string; largura: number; miolo: number; estica: number; rotulo: string; descricao: string; vao: string }> = {
  sm: { trilho: 'h-20 w-32', largura: 32, miolo: 16, estica: 3, rotulo: 'text-ds-footnote pt-px', descricao: 'text-ds-caption1', vao: 'gap-8' },
  md: { trilho: 'h-24 w-40', largura: 40, miolo: 20, estica: 4, rotulo: 'text-ds-subheadline pt-2', descricao: 'text-ds-footnote', vao: 'gap-10' },
  lg: { trilho: 'h-32 w-52', largura: 52, miolo: 28, estica: 5, rotulo: 'text-ds-callout pt-6', descricao: 'text-ds-subheadline', vao: 'gap-12' },
}

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'value' | 'onChange'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  size?: SwitchSize
  /** Aguardando a confirmação da troca: gira o indicador no miolo e segura o clique. */
  loading?: boolean
  /** Rótulo ao lado da chave, ligado a ela por htmlFor. Sem ele, passe `aria-label`. */
  children?: ReactNode
  description?: ReactNode
  /** Com `name`, o estado entra no envio do formulário por um input escondido. */
  name?: string
  /** Valor enviado quando ligada. */
  value?: string
  /** Classes do trilho. `className` vai para o contêiner. */
  boxClassName?: string
  ref?: Ref<HTMLButtonElement>
}

/** Chave de liga e desliga com efeito imediato. Para escolhas que só valem ao enviar o formulário, use Checkbox. */
export function Switch({
  checked,
  defaultChecked = false,
  onCheckedChange,
  size = 'md',
  loading = false,
  disabled = false,
  children,
  description,
  name,
  value = 'on',
  id: idExterno,
  className,
  boxClassName,
  onClick,
  'aria-describedby': descritoPor,
  ...resto
}: SwitchProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [interno, setInterno] = useState(defaultChecked)
  const [apertado, setApertado] = useState(false)
  const ligado = checked ?? interno
  const medida = tamanhos[size]
  const parado = disabled || loading

  const estica = apertado && !parado && !reduzir ? medida.estica : 0
  const percurso = medida.largura - medida.miolo - BORDA * 2

  const cursor = disabled ? 'cursor-not-allowed' : loading ? 'cursor-progress' : 'cursor-pointer'

  const alternar = (evento: MouseEvent<HTMLButtonElement>) => {
    if (parado) return evento.preventDefault()
    setInterno(!ligado)
    onCheckedChange?.(!ligado)
    onClick?.(evento)
  }

  return (
    <div className={cn('inline-flex items-start', medida.vao, className)}>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={ligado}
        aria-busy={loading || undefined}
        aria-disabled={loading || undefined}
        aria-describedby={cn(descritoPor, Boolean(description) && `${id}-descricao`) || undefined}
        disabled={disabled}
        onClick={alternar}
        onPointerDown={() => setApertado(true)}
        onPointerUp={() => setApertado(false)}
        onPointerLeave={() => setApertado(false)}
        onPointerCancel={() => setApertado(false)}
        className={cn(
          // O ::before estende a área de toque para além do trilho, que no tamanho pequeno tem só 20px de altura.
          'ds-foco relative shrink-0 rounded-ds-full transition-colors duration-200 ease-ds before:absolute before:-inset-6',
          medida.trilho,
          cursor,
          disabled
            ? 'bg-ds-border'
            : ligado
              ? 'bg-ds-brand hover:bg-ds-brand-hover'
              : 'bg-ds-fg-subtle hover:bg-ds-fg-muted',
          boxClassName,
        )}
        {...resto}
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: ligado ? percurso - estica : 0, width: medida.miolo + estica }}
          transition={reduzir ? { duration: 0 } : molaDoMiolo}
          style={{ height: medida.miolo, top: BORDA, left: BORDA }}
          className={cn(
            'absolute flex items-center justify-center rounded-ds-full bg-ds-gray-0 text-ds-gray-600',
            disabled ? 'opacity-60' : 'shadow-ds-1',
          )}
        >
          {loading && <Spinner size={14} className={size === 'sm' ? 'scale-75' : undefined} />}
        </motion.span>
      </button>
      {name && ligado && <input type="hidden" name={name} value={value} />}
      {(children || description) && (
        <span className="flex min-w-0 flex-col gap-2">
          {children && (
            <label htmlFor={id} className={cn(medida.rotulo, cursor, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg')}>
              {children}
            </label>
          )}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
              {description}
            </span>
          )}
        </span>
      )}
    </div>
  )
}

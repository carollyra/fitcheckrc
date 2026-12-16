import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useId, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { duracao, molaBrincalhona, transicao } from '../tokens/motion'

export type CheckboxSize = 'sm' | 'md' | 'lg'

const tamanhos: Record<CheckboxSize, { caixa: string; rotulo: string; descricao: string; vao: string }> = {
  sm: { caixa: 'mt-px size-16', rotulo: 'text-ds-footnote', descricao: 'text-ds-caption1', vao: 'gap-8' },
  md: { caixa: 'size-20', rotulo: 'text-ds-subheadline', descricao: 'text-ds-footnote', vao: 'gap-10' },
  lg: { caixa: 'size-24', rotulo: 'text-ds-callout pt-px', descricao: 'text-ds-subheadline', vao: 'gap-12' },
}

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'children'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** Estado misto, para "selecionar tudo" com parte dos itens marcada. Tem precedência visual sobre `checked`. */
  indeterminate?: boolean
  size?: CheckboxSize
  /** Rótulo ao lado da caixa. Sem ele, passe `aria-label`. */
  children?: ReactNode
  description?: ReactNode
  /** Mensagem de erro. Com `true`, só pinta a borda. */
  error?: ReactNode
  /** Classes da caixa desenhada. `className` vai para o label que envolve tudo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Caixa de seleção. O input nativo continua por baixo, invisível, cuidando de foco, teclado e formulário. */
export function Checkbox({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  size = 'md',
  children,
  description,
  error,
  disabled = false,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  ref,
  'aria-describedby': descritoPor,
  ...resto
}: CheckboxProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const entrada = useRef<HTMLInputElement | null>(null)
  const [interno, setInterno] = useState(defaultChecked)
  const marcado = checked ?? interno
  const medida = tamanhos[size]
  const invalido = Boolean(error)
  const mensagemDeErro = error && error !== true ? error : null
  const preenchido = marcado || indeterminate
  const [apertado, setApertado] = useState(false)

  // `indeterminate` só existe como propriedade do elemento, não como atributo.
  useEffect(() => {
    if (entrada.current) entrada.current.indeterminate = indeterminate
  }, [indeterminate])

  const ligar = (no: HTMLInputElement | null) => {
    entrada.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  const aoMudar = (evento: ChangeEvent<HTMLInputElement>) => {
    setInterno(evento.target.checked)
    onCheckedChange?.(evento.target.checked)
    onChange?.(evento)
  }

  const traco = transicao(reduzir ? 0 : duracao.rapida)

  return (
    <label className={cn('group/marca inline-flex items-start', medida.vao, disabled ? 'cursor-not-allowed' : 'cursor-pointer', className)}
      onPointerDown={() => setApertado(true)}
      onPointerUp={() => setApertado(false)}
      onPointerLeave={() => setApertado(false)}
      onPointerCancel={() => setApertado(false)}
    >
      <span className={cn('relative flex shrink-0', medida.caixa)}>
        {/* O input transborda 8px para cada lado: a área de toque passa de 32px mesmo na caixa pequena. */}
        <input
          ref={ligar}
          id={id}
          type="checkbox"
          checked={checked}
          defaultChecked={checked === undefined ? defaultChecked : undefined}
          disabled={disabled}
          aria-invalid={invalido || undefined}
          aria-describedby={cn(descritoPor, Boolean(description) && `${id}-descricao`, Boolean(mensagemDeErro) && `${id}-erro`) || undefined}
          onChange={aoMudar}
          style={{ width: 'calc(100% + 16px)', height: 'calc(100% + 16px)' }}
          className="peer absolute -top-8 -left-8 m-0 cursor-pointer appearance-none disabled:cursor-not-allowed opacity-0"
          {...resto}
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: apertado && !disabled && !reduzir ? 0.86 : 1 }}
          transition={molaBrincalhona}
          className={cn(
            'pointer-events-none flex size-full items-center justify-center rounded-ds-xs border transition-colors duration-200 ease-ds',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus',
            disabled
              ? preenchido
                ? 'border-transparent bg-ds-fg-disabled text-ds-bg'
                : 'border-ds-border-strong bg-ds-bg-muted'
              : preenchido
                ? 'border-ds-brand bg-ds-brand text-ds-on-brand group-hover/marca:border-ds-brand-hover group-hover/marca:bg-ds-brand-hover'
                : invalido
                  ? 'border-ds-danger-solid bg-ds-surface'
                  : 'border-ds-fg-subtle bg-ds-surface group-hover/marca:border-ds-fg-secondary',
            boxClassName,
          )}
        >
          <svg viewBox="0 0 16 16" fill="none" className="size-full" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <motion.path
              d="M4 8.4l2.6 2.6L12 5.4"
              initial={false}
              animate={{ pathLength: marcado && !indeterminate ? 1 : 0, opacity: marcado && !indeterminate ? 1 : 0 }}
              transition={traco}
            />
            <motion.path
              d="M4.5 8h7"
              initial={false}
              animate={{ pathLength: indeterminate ? 1 : 0, opacity: indeterminate ? 1 : 0 }}
              transition={traco}
            />
          </svg>
        </motion.span>
      </span>
      {(children || description || mensagemDeErro) && (
        <span className="flex min-w-0 flex-col gap-2">
          {children && <span className={cn(medida.rotulo, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg')}>{children}</span>}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
              {description}
            </span>
          )}
          {mensagemDeErro && (
            <span id={`${id}-erro`} className={cn(medida.descricao, 'text-ds-danger-fg')}>
              {mensagemDeErro}
            </span>
          )}
        </span>
      )}
    </label>
  )
}

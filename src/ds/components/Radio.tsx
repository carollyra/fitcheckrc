import { motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { molaBrincalhona } from '../tokens/motion'
import { Field } from './Field'

export type RadioSize = 'sm' | 'md' | 'lg'

type Grupo = {
  name: string
  value: string | undefined
  size: RadioSize
  disabled: boolean
  invalido: boolean
  escolher: (value: string) => void
}

const ContextoDoGrupo = createContext<Grupo | null>(null)

const tamanhos: Record<RadioSize, { circulo: string; miolo: string; rotulo: string; descricao: string; vao: string }> = {
  sm: { circulo: 'mt-px size-16', miolo: 'size-6', rotulo: 'text-ds-footnote', descricao: 'text-ds-caption1', vao: 'gap-8' },
  md: { circulo: 'size-20', miolo: 'size-8', rotulo: 'text-ds-subheadline', descricao: 'text-ds-footnote', vao: 'gap-10' },
  lg: { circulo: 'size-24', miolo: 'size-10', rotulo: 'text-ds-callout pt-px', descricao: 'text-ds-subheadline', vao: 'gap-12' },
}

export type RadioGroupProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Nome enviado no formulário. Sem ele, o grupo gera um. */
  name?: string
  label?: ReactNode
  hint?: ReactNode
  /** Mensagem de erro. Com `true`, só pinta as bordas. */
  error?: ReactNode
  size?: RadioSize
  disabled?: boolean
  required?: boolean
  orientation?: 'vertical' | 'horizontal'
  id?: string
  'aria-label'?: string
  className?: string
  children: ReactNode
}

/** Grupo de opções exclusivas. As setas trocam a escolha, comportamento nativo dos inputs de mesmo `name`. */
export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  name,
  label,
  hint,
  error,
  size = 'md',
  disabled = false,
  required,
  orientation = 'vertical',
  id: idExterno,
  'aria-label': rotuloAcessivel,
  className,
  children,
}: RadioGroupProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [interno, setInterno] = useState(defaultValue)
  const invalido = Boolean(error)
  const mensagem = error && error !== true ? `${id}-erro` : hint ? `${id}-dica` : undefined

  const grupo: Grupo = {
    name: name ?? `${id}-nome`,
    value: value ?? interno,
    size,
    disabled,
    invalido,
    escolher: (novo) => {
      setInterno(novo)
      onValueChange?.(novo)
    },
  }

  return (
    <ContextoDoGrupo value={grupo}>
      <Field id={id} label={label} hint={hint} error={error} required={required} disabled={disabled} size={size} labelAs="span" className={className}>
        <div
          id={id}
          role="radiogroup"
          aria-label={rotuloAcessivel}
          aria-labelledby={label ? `${id}-rotulo` : undefined}
          aria-describedby={mensagem}
          aria-invalid={invalido || undefined}
          aria-required={required || undefined}
          aria-orientation={orientation}
          className={cn('flex', orientation === 'vertical' ? 'flex-col gap-12' : 'flex-wrap gap-x-24 gap-y-12', Boolean(label) && 'pt-2')}
        >
          {children}
        </div>
      </Field>
    </ContextoDoGrupo>
  )
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'children'> & {
  value: string
  /** Rótulo ao lado do círculo. Sem ele, passe `aria-label`. */
  children?: ReactNode
  description?: ReactNode
  /** Fora de um `RadioGroup`, define o tamanho. Dentro, vale o do grupo. */
  size?: RadioSize
  /** Classes do círculo desenhado. `className` vai para o label que envolve tudo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Uma opção do `RadioGroup`. Também funciona sozinha, como um input de rádio nativo com visual próprio. */
export function Radio({
  value,
  children,
  description,
  size: tamanhoProprio,
  disabled: desabilitadoProprio = false,
  checked: marcadoProprio,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  name,
  'aria-describedby': descritoPor,
  ...resto
}: RadioProps) {
  const reduzir = useReducedMotion()
  const grupo = useContext(ContextoDoGrupo)
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [apertado, setApertado] = useState(false)

  const medida = tamanhos[grupo?.size ?? tamanhoProprio ?? 'md']
  const disabled = desabilitadoProprio || Boolean(grupo?.disabled)
  const marcado = grupo ? grupo.value === value : Boolean(marcadoProprio)
  const invalido = Boolean(grupo?.invalido)

  return (
    <label
      className={cn('group/marca inline-flex items-start', medida.vao, disabled ? 'cursor-not-allowed' : 'cursor-pointer', className)}
      onPointerDown={() => setApertado(true)}
      onPointerUp={() => setApertado(false)}
      onPointerLeave={() => setApertado(false)}
      onPointerCancel={() => setApertado(false)}
    >
      <span className={cn('relative flex shrink-0', medida.circulo)}>
        {/* O input transborda 8px para cada lado: a área de toque passa de 32px mesmo no círculo pequeno. */}
        <input
          id={id}
          type="radio"
          name={grupo?.name ?? name}
          value={value}
          checked={grupo ? marcado : marcadoProprio}
          disabled={disabled}
          aria-describedby={cn(descritoPor, Boolean(description) && `${id}-descricao`) || undefined}
          onChange={(evento) => {
            if (evento.target.checked) grupo?.escolher(value)
            onChange?.(evento)
          }}
          style={{ width: 'calc(100% + 16px)', height: 'calc(100% + 16px)' }}
          className="peer absolute -top-8 -left-8 m-0 cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed"
          {...resto}
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: apertado && !disabled && !reduzir ? 0.86 : 1 }}
          transition={molaBrincalhona}
          className={cn(
            'pointer-events-none flex size-full items-center justify-center rounded-ds-full border transition-colors duration-200 ease-ds',
            'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus',
            disabled
              ? marcado
                ? 'border-transparent bg-ds-fg-disabled text-ds-bg'
                : 'border-ds-border-strong bg-ds-bg-muted'
              : marcado
                ? 'border-ds-brand bg-ds-brand text-ds-on-brand group-hover/marca:border-ds-brand-hover group-hover/marca:bg-ds-brand-hover'
                : invalido
                  ? 'border-ds-danger-solid bg-ds-surface'
                  : 'border-ds-fg-subtle bg-ds-surface group-hover/marca:border-ds-fg-secondary',
            boxClassName,
          )}
        >
          <motion.span
            initial={false}
            animate={{ scale: marcado ? 1 : 0 }}
            transition={reduzir ? { duration: 0 } : molaBrincalhona}
            className={cn('rounded-ds-full bg-current', medida.miolo)}
          />
        </motion.span>
      </span>
      {(children || description) && (
        <span className="flex min-w-0 flex-col gap-2">
          {children && <span className={cn(medida.rotulo, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg')}>{children}</span>}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-fg-disabled' : 'text-ds-fg-muted')}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  )
}

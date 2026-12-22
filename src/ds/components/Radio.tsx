import { motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useState, type InputHTMLAttributes, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'
import { useAvisoSemRotulo } from './Field'
import { GrupoDeOpcoes, classesDoCartao } from './grupoDeOpcoes'

export type RadioSize = 'sm' | 'base' | 'lg'
export type RadioAppearance = 'default' | 'card'

type Grupo = {
  name: string
  value: string | undefined
  size: RadioSize
  disabled: boolean
  required: boolean | undefined
  invalido: boolean
  appearance: RadioAppearance
  controlFirst: boolean
  escolher: (value: string) => void
}

const ContextoDoGrupo = createContext<Grupo | null>(null)

const tamanhos: Record<RadioSize, { circulo: string; miolo: string; rotulo: string; descricao: string; vao: string }> = {
  sm: { circulo: 'mt-px size-16', miolo: 'size-6', rotulo: 'text-ds-legenda', descricao: 'text-ds-pequeno', vao: 'gap-8' },
  base: { circulo: 'size-20', miolo: 'size-8', rotulo: 'text-ds-legenda', descricao: 'text-ds-legenda', vao: 'gap-10' },
  lg: { circulo: 'size-24', miolo: 'size-10', rotulo: 'text-ds-corpo pt-px', descricao: 'text-ds-legenda', vao: 'gap-12' },
}

export type RadioGroupProps = {
  /** Pergunta ou título do grupo. Vira a `<legend>` do fieldset e o nome do `radiogroup`. */
  legend: ReactNode
  /** Esconde a legenda da tela e a mantém para leitores de tela. */
  hideLegend?: boolean
  description?: ReactNode
  /** Mensagem de erro do grupo. Entra no lugar da descrição. Com `true`, só pinta as bordas. */
  error?: ReactNode
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Nome enviado no formulário. Sem ele, o grupo gera um. */
  name?: string
  size?: RadioSize
  disabled?: boolean
  required?: boolean
  orientation?: 'vertical' | 'horizontal'
  /** `card` desenha cada opção como um cartão clicável. */
  appearance?: RadioAppearance
  /** Círculo antes do rótulo. Com `false`, o rótulo vem primeiro. */
  controlFirst?: boolean
  id?: string
  className?: string
  children: ReactNode
}

/**
 * Grupo de opções exclusivas. Os inputs dividem o mesmo `name`, então o grupo tem uma parada só no Tab
 * e as setas andam entre as opções, escolhendo a que recebe o foco.
 */
function Group({
  legend,
  hideLegend,
  description,
  error,
  value,
  defaultValue,
  onValueChange,
  name,
  size = 'base',
  disabled = false,
  required,
  orientation = 'vertical',
  appearance = 'default',
  controlFirst = true,
  id: idExterno,
  className,
  children,
}: RadioGroupProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [interno, setInterno] = useState(defaultValue)

  const grupo: Grupo = {
    name: name ?? `${id}-nome`,
    value: value ?? interno,
    size,
    disabled,
    required,
    invalido: Boolean(error),
    appearance,
    controlFirst,
    escolher: (novo) => {
      setInterno(novo)
      onValueChange?.(novo)
    },
  }

  return (
    <ContextoDoGrupo value={grupo}>
      <GrupoDeOpcoes
        id={id}
        role="radiogroup"
        legend={legend}
        hideLegend={hideLegend}
        description={description}
        error={error}
        disabled={disabled}
        required={required}
        orientation={orientation}
        card={appearance === 'card'}
        className={className}
      >
        {children}
      </GrupoDeOpcoes>
    </ContextoDoGrupo>
  )
}

export type RadioItemProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'children'> & {
  value: string
  /** Rótulo ao lado do círculo. Sem ele, passe `aria-label`. */
  label?: ReactNode
  /** O mesmo que `label`, como filho. */
  children?: ReactNode
  description?: ReactNode
  /** Fora de um `Radio.Group`, define o tamanho. Dentro, vale o do grupo. */
  size?: RadioSize
  appearance?: RadioAppearance
  /** Classes do círculo desenhado. `className` vai para o label que envolve tudo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Uma opção do `Radio.Group`. Também funciona sozinha, como um input de rádio nativo com visual próprio. */
function Item({
  value,
  label,
  children,
  description,
  size: tamanhoProprio,
  appearance: aparenciaPropria,
  disabled: desabilitadoProprio = false,
  checked: marcadoProprio,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  name,
  'aria-describedby': descritoPor,
  ...resto
}: RadioItemProps) {
  const reduzir = useReducedMotion()
  const grupo = useContext(ContextoDoGrupo)
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [apertado, setApertado] = useState(false)

  const medida = tamanhos[grupo?.size ?? tamanhoProprio ?? 'base']
  const disabled = desabilitadoProprio || Boolean(grupo?.disabled)
  const marcado = grupo ? grupo.value === value : Boolean(marcadoProprio)
  const invalido = Boolean(grupo?.invalido)
  const cartao = (aparenciaPropria ?? grupo?.appearance ?? 'default') === 'card'
  const controlePrimeiro = grupo?.controlFirst ?? true
  const rotulo = label ?? children
  useAvisoSemRotulo('Radio', Boolean(rotulo || resto['aria-label'] || resto['aria-labelledby']))

  return (
    <label
      className={cn(
        'group/marca items-start',
        cartao ? 'flex gap-12' : cn('inline-flex', medida.vao),
        !controlePrimeiro && 'flex-row-reverse justify-between',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        cartao && classesDoCartao({ marcado, disabled, invalido }),
        className,
      )}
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
          required={grupo?.required}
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
          animate={{ scale: apertado && !disabled && !reduzir ? 0.92 : 1 }}
          transition={molaSuave}
          className={cn(
            'pointer-events-none flex size-full items-center justify-center rounded-ds-full border transition-colors duration-200 ease-ds',
            // No cartão, o anel de foco fica em volta do cartão inteiro.
            !cartao && 'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus',
            disabled
              ? marcado
                ? 'border-transparent bg-ds-placeholder text-ds-canvas'
                : 'border-ds-line bg-ds-recessed'
              : marcado
                ? 'border-ds-brand bg-ds-brand text-ds-on-brand group-hover/marca:border-ds-brand-hover group-hover/marca:bg-ds-brand-hover'
                : invalido
                  ? 'border-ds-erro bg-ds-base'
                  : 'border-ds-subtle bg-ds-base group-hover/marca:border-ds-default',
            boxClassName,
          )}
        >
          <motion.span
            initial={false}
            animate={reduzir ? { opacity: marcado ? 1 : 0, scale: 1 } : { opacity: 1, scale: marcado ? 1 : 0 }}
            transition={reduzir ? { duration: 0.12 } : molaSuave}
            className={cn('rounded-ds-full bg-current', medida.miolo)}
          />
        </motion.span>
      </span>
      {(rotulo || description) && (
        <span className={cn('flex min-w-0 flex-col gap-2', cartao && 'flex-1')}>
          {rotulo && <span className={cn(medida.rotulo, cartao && 'font-medium', disabled ? 'text-ds-placeholder' : 'text-ds-strong')}>{rotulo}</span>}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  )
}

/** Escolha de uma opção entre várias: `Radio.Group` com um `Radio.Item` por opção. */
export const Radio = { Group, Item }

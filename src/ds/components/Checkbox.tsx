import { motion, useReducedMotion } from 'framer-motion'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from 'react'
import { cn } from '../../lib/cn'
import { duracao, molaSuave, transicao } from '../tokens/motion'
import { useAvisoSemRotulo } from './Field'
import { GrupoDeOpcoes, classesDoCartao } from './grupoDeOpcoes'

export type CheckboxSize = 'sm' | 'base' | 'lg'
export type CheckboxAppearance = 'default' | 'card'

type Grupo = {
  value: string[]
  alternar: (value: string, marcado: boolean) => void
  name: string | undefined
  size: CheckboxSize
  disabled: boolean
  invalido: boolean
  appearance: CheckboxAppearance
  controlFirst: boolean
}

const ContextoDoGrupo = createContext<Grupo | null>(null)

const tamanhos: Record<CheckboxSize, { caixa: string; rotulo: string; descricao: string; vao: string }> = {
  sm: { caixa: 'mt-px size-16', rotulo: 'text-ds-legenda', descricao: 'text-ds-pequeno', vao: 'gap-8' },
  base: { caixa: 'size-20', rotulo: 'text-ds-legenda', descricao: 'text-ds-legenda', vao: 'gap-10' },
  lg: { caixa: 'size-24', rotulo: 'text-ds-corpo pt-px', descricao: 'text-ds-legenda', vao: 'gap-12' },
}

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'children'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  /** Estado misto, para "selecionar tudo" com parte dos itens marcada. Tem precedência visual sobre `checked`. */
  indeterminate?: boolean
  size?: CheckboxSize
  /** Rótulo ao lado da caixa. Sem ele, passe `aria-label`. */
  label?: ReactNode
  /** O mesmo que `label`, como filho. */
  children?: ReactNode
  description?: ReactNode
  /** Mensagem de erro. Com `true`, só pinta a borda. */
  error?: ReactNode
  /** Caixa antes do rótulo. Com `false`, o rótulo vem primeiro. */
  controlFirst?: boolean
  /** `card` desenha a opção inteira como um cartão clicável. */
  appearance?: CheckboxAppearance
  /** Classes da caixa desenhada. `className` vai para o label que envolve tudo. */
  boxClassName?: string
  ref?: Ref<HTMLInputElement>
}

/** Caixa de seleção. O input nativo continua por baixo, invisível, cuidando de foco, teclado e formulário. */
function Caixa({
  checked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  size: tamanhoProprio,
  label,
  children,
  description,
  error,
  controlFirst: controlePrimeiroProprio,
  appearance: aparenciaPropria,
  disabled: desabilitadoProprio = false,
  value,
  name,
  id: idExterno,
  className,
  boxClassName,
  onChange,
  ref,
  'aria-describedby': descritoPor,
  ...resto
}: CheckboxProps) {
  const reduzir = useReducedMotion()
  const grupo = useContext(ContextoDoGrupo)
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const entrada = useRef<HTMLInputElement | null>(null)
  const [interno, setInterno] = useState(defaultChecked)
  const [apertado, setApertado] = useState(false)

  const valor = value === undefined ? undefined : String(value)
  const noGrupo = grupo !== null && valor !== undefined
  const marcado = noGrupo ? grupo.value.includes(valor) : (checked ?? interno)
  const medida = tamanhos[tamanhoProprio ?? grupo?.size ?? 'base']
  const disabled = desabilitadoProprio || Boolean(grupo?.disabled)
  const cartao = (aparenciaPropria ?? grupo?.appearance ?? 'default') === 'card'
  const controlePrimeiro = controlePrimeiroProprio ?? grupo?.controlFirst ?? true
  const invalido = Boolean(error) || Boolean(grupo?.invalido)
  const mensagemDeErro = error && error !== true ? error : null
  const preenchido = marcado || indeterminate
  const rotulo = label ?? children
  useAvisoSemRotulo('Checkbox', Boolean(rotulo || resto['aria-label'] || resto['aria-labelledby']))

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
    if (noGrupo) grupo.alternar(valor, evento.target.checked)
    onCheckedChange?.(evento.target.checked)
    onChange?.(evento)
  }

  const traco = transicao(reduzir ? 0 : duracao.rapida)

  return (
    <label
      className={cn(
        'group/marca items-start',
        cartao ? 'flex' : 'inline-flex',
        cartao ? 'gap-12' : medida.vao,
        !controlePrimeiro && 'flex-row-reverse justify-between',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        cartao && classesDoCartao({ marcado: preenchido, disabled, invalido }),
        className,
      )}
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
          name={name ?? grupo?.name}
          value={value}
          checked={noGrupo ? marcado : checked}
          defaultChecked={noGrupo || checked !== undefined ? undefined : defaultChecked}
          disabled={disabled}
          aria-invalid={invalido || undefined}
          aria-describedby={cn(descritoPor, Boolean(description) && `${id}-descricao`, Boolean(mensagemDeErro) && `${id}-erro`) || undefined}
          onChange={aoMudar}
          style={{ width: 'calc(100% + 16px)', height: 'calc(100% + 16px)' }}
          className="peer absolute -top-8 -left-8 m-0 cursor-pointer appearance-none opacity-0 disabled:cursor-not-allowed"
          {...resto}
        />
        <motion.span
          aria-hidden="true"
          animate={{ scale: apertado && !disabled && !reduzir ? 0.92 : 1 }}
          transition={molaSuave}
          className={cn(
            'pointer-events-none flex size-full items-center justify-center rounded-ds-xs border transition-colors duration-200 ease-ds',
            // No cartão, o anel de foco fica em volta do cartão inteiro.
            !cartao && 'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ds-focus',
            disabled
              ? preenchido
                ? 'border-transparent bg-ds-placeholder text-ds-canvas'
                : 'border-ds-line bg-ds-recessed'
              : preenchido
                ? 'border-ds-brand bg-ds-brand text-ds-on-brand group-hover/marca:border-ds-brand-hover group-hover/marca:bg-ds-brand-hover'
                : invalido
                  ? 'border-ds-erro bg-ds-base'
                  : 'border-ds-subtle bg-ds-base group-hover/marca:border-ds-default',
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
      {(rotulo || description || mensagemDeErro) && (
        <span className={cn('flex min-w-0 flex-col gap-2', cartao && 'flex-1')}>
          {rotulo && <span className={cn(medida.rotulo, cartao && 'font-medium', disabled ? 'text-ds-placeholder' : 'text-ds-strong')}>{rotulo}</span>}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
              {description}
            </span>
          )}
          {mensagemDeErro && (
            <span id={`${id}-erro`} role="alert" className={cn(medida.descricao, 'text-ds-erro-texto')}>
              {mensagemDeErro}
            </span>
          )}
        </span>
      )}
    </label>
  )
}

export type CheckboxGroupProps = {
  /** Pergunta ou título do grupo. Vira a `<legend>` do fieldset. */
  legend: ReactNode
  /** Esconde a legenda da tela e a mantém para leitores de tela. */
  hideLegend?: boolean
  description?: ReactNode
  /** Mensagem de erro do grupo. Entra no lugar da descrição. Com `true`, só pinta as bordas. */
  error?: ReactNode
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Nome enviado no formulário por cada item marcado. */
  name?: string
  size?: CheckboxSize
  disabled?: boolean
  required?: boolean
  orientation?: 'vertical' | 'horizontal'
  appearance?: CheckboxAppearance
  controlFirst?: boolean
  id?: string
  className?: string
  children: ReactNode
}

/** Grupo de caixas de seleção sob uma mesma pergunta. Guarda a lista dos valores marcados. */
function Group({
  legend,
  hideLegend,
  description,
  error,
  value,
  defaultValue = [],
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
}: CheckboxGroupProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const [interno, setInterno] = useState(defaultValue)
  const marcados = value ?? interno

  const grupo: Grupo = {
    value: marcados,
    alternar: (item, marcado) => {
      const novo = marcado ? [...marcados.filter((outro) => outro !== item), item] : marcados.filter((outro) => outro !== item)
      setInterno(novo)
      onValueChange?.(novo)
    },
    name,
    size,
    disabled,
    invalido: Boolean(error),
    appearance,
    controlFirst,
  }

  return (
    <ContextoDoGrupo value={grupo}>
      <GrupoDeOpcoes
        id={id}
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

export type CheckboxItemProps = Omit<CheckboxProps, 'value' | 'checked' | 'defaultChecked'> & {
  /** Valor do item na lista do grupo. */
  value: string
}

/** Uma opção do `Checkbox.Group`. O estado vem da lista de valores do grupo. */
function Item(props: CheckboxItemProps) {
  return <Caixa {...props} />
}

/** Caixa de seleção, sozinha ou em grupo (`Checkbox.Group` com `Checkbox.Item`). */
export const Checkbox = Object.assign(Caixa, { Group, Item })

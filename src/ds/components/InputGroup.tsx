import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from 'react'
import { cn } from '../../lib/cn'
import {
  CampoDoControle,
  caixaBase,
  caixaDesabilitada,
  caixaErro,
  caixaNormal,
  medidasDoControle,
  useAvisoSemRotulo,
  useCampoDoControle,
  type ControlSize,
  type FieldControlProps,
} from './Field'
import { Icon, type Glifo } from './Icon'
import { focarCampo } from './Input'
import { Spinner } from './Spinner'

export type InputGroupSize = ControlSize

type Grupo = {
  size: InputGroupSize
  disabled: boolean
  /** Há um Suffix no grupo: o input encolhe até a largura do texto, para o sufixo andar colado nele. */
  comSufixo: boolean
  registrarSufixo: () => () => void
}

const ContextoDoGrupo = createContext<Grupo | null>(null)

function useGrupo(parte: string): Grupo {
  const grupo = useContext(ContextoDoGrupo)
  if (!grupo) throw new Error(`InputGroup.${parte} precisa ficar dentro de InputGroup.Root.`)
  return grupo
}

/*
 * Medidas das peças de dentro, por tamanho do grupo. `borda` vai na caixa e encosta na beirada o botão da ponta,
 * esteja ele solto ou dentro do span de um Tooltip; `sufixo` cola o sufixo no texto digitado.
 */
const pecas: Record<InputGroupSize, { botao: string; quadrado: string; borda: string; sufixo: string }> = {
  xs: { botao: 'h-20 gap-4 rounded-ds-xs px-6 text-ds-pequeno', quadrado: 'size-20 rounded-ds-xs', borda: '[&>button:first-child]:-ml-4 [&>button:last-child]:-mr-4 [&>span:first-child:has(>button)]:-ml-4 [&>span:last-child:has(>button)]:-mr-4', sufixo: '-ml-6' },
  sm: { botao: 'h-24 gap-4 rounded-ds-xs px-8 text-ds-pequeno', quadrado: 'size-24 rounded-ds-xs', borda: '[&>button:first-child]:-ml-6 [&>button:last-child]:-mr-6 [&>span:first-child:has(>button)]:-ml-6 [&>span:last-child:has(>button)]:-mr-6', sufixo: '-ml-6' },
  base: { botao: 'h-32 gap-6 rounded-ds-xs px-10 text-ds-legenda', quadrado: 'size-32 rounded-ds-xs', borda: '[&>button:first-child]:-ml-8 [&>button:last-child]:-mr-8 [&>span:first-child:has(>button)]:-ml-8 [&>span:last-child:has(>button)]:-mr-8', sufixo: '-ml-8' },
  lg: { botao: 'h-40 gap-6 rounded-ds-sm px-14 text-ds-legenda', quadrado: 'size-40 rounded-ds-sm', borda: '[&>button:first-child]:-ml-12 [&>button:last-child]:-mr-12 [&>span:first-child:has(>button)]:-ml-12 [&>span:last-child:has(>button)]:-mr-12', sufixo: '-ml-10' },
}

export type InputGroupRootProps = FieldControlProps & {
  size?: InputGroupSize
  disabled?: boolean
  required?: boolean
  /** Id do input de dentro. Sem ele, o grupo gera um. */
  id?: string
  /** Classes da caixa (borda e fundo). `className` vai para o contêiner do campo. */
  boxClassName?: string
  className?: string
  children: ReactNode
}

function Caixa({ size, disabled: desabilitadoProprio, boxClassName, children }: Required<Pick<InputGroupRootProps, 'size' | 'disabled'>> & Pick<InputGroupRootProps, 'boxClassName' | 'children'>) {
  const campo = useCampoDoControle()
  const [sufixos, setSufixos] = useState(0)
  const disabled = desabilitadoProprio || campo.disabled

  const registrarSufixo = useCallback(() => {
    setSufixos((total) => total + 1)
    return () => setSufixos((total) => total - 1)
  }, [])

  return (
    <ContextoDoGrupo value={{ size, disabled, comSufixo: sufixos > 0, registrarSufixo }}>
      <div
        onMouseDown={disabled ? undefined : focarCampo}
        className={cn(
          caixaBase,
          'cursor-text items-center',
          medidasDoControle[size].caixa,
          pecas[size].borda,
          disabled ? caixaDesabilitada : campo.invalido ? caixaErro : caixaNormal,
          boxClassName,
        )}
      >
        {children}
      </div>
    </ContextoDoGrupo>
  )
}

/** A caixa do grupo: desenha a borda, o foco e o erro em volta do input e das peças ao lado dele. */
function Root({ size = 'base', disabled = false, required, id, label, description, error, labelTooltip, optional, boxClassName, className, children }: InputGroupRootProps) {
  return (
    <CampoDoControle
      id={id}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={required}
      disabled={disabled}
      className={className}
    >
      <Caixa size={size} disabled={disabled} boxClassName={boxClassName}>
        {children}
      </Caixa>
    </CampoDoControle>
  )
}

export type InputGroupAddonProps = HTMLAttributes<HTMLSpanElement>

/** Peça ao lado do input: ícone, texto fixo, tecla de atalho ou indicador de carregamento. Decorativa por padrão. */
function Addon({ className, children, ...resto }: InputGroupAddonProps) {
  const grupo = useGrupo('Addon')
  return (
    <span
      data-addon={typeof children === 'string' ? 'texto' : 'peca'}
      className={cn('flex shrink-0 items-center gap-6 whitespace-nowrap select-none', grupo.disabled ? 'text-ds-placeholder' : 'text-ds-subtle', className)}
      {...resto}
    >
      {children}
    </span>
  )
}

export type InputGroupInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue'> & {
  value?: string
  defaultValue?: string
  ref?: Ref<HTMLInputElement>
}

/** O input do grupo. Recebe o id, a descrição e o estado de erro do Field em volta. */
function Entrada({
  value,
  defaultValue = '',
  disabled: desabilitadoProprio = false,
  required,
  id,
  className,
  placeholder,
  onChange,
  'aria-describedby': descritoPor,
  ...resto
}: InputGroupInputProps) {
  const grupo = useGrupo('Input')
  const campo = useCampoDoControle()
  const [interno, setInterno] = useState(defaultValue)
  const texto = value ?? interno
  const disabled = desabilitadoProprio || grupo.disabled
  useAvisoSemRotulo('InputGroup.Input', campo.comRotulo || Boolean(resto['aria-label'] || resto['aria-labelledby']))

  const aoMudar = (evento: ChangeEvent<HTMLInputElement>) => {
    setInterno(evento.target.value)
    onChange?.(evento)
  }

  return (
    // Um texto fixo logo antes encosta no valor digitado: os dois se leem como uma coisa só.
    <span className={cn('relative min-w-0 items-center [[data-addon=texto]+&]:-ml-4', grupo.comSufixo ? 'inline-grid shrink' : 'flex h-full flex-1')}>
      <input
        id={id ?? campo.id}
        data-campo=""
        value={value}
        defaultValue={value === undefined ? defaultValue : undefined}
        placeholder={placeholder}
        // Sem isto, a largura padrão do input (20 caracteres) seguraria o sufixo longe do texto.
        size={grupo.comSufixo ? 1 : undefined}
        disabled={disabled}
        required={required ?? campo.required}
        aria-invalid={campo.invalido || undefined}
        aria-describedby={cn(descritoPor, campo.descritoPor) || undefined}
        onChange={aoMudar}
        className={cn(
          'min-w-0 bg-transparent outline-none placeholder:text-ds-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-placeholder',
          grupo.comSufixo ? 'col-start-1 row-start-1 w-full' : 'h-full flex-1',
          className,
        )}
        {...resto}
      />
      {/* Espelho invisível do texto: dá ao input a largura exata do que foi digitado. */}
      {grupo.comSufixo && (
        <span aria-hidden="true" className="invisible col-start-1 row-start-1 min-w-[1ch] overflow-hidden whitespace-pre">
          {texto || placeholder || ' '}
        </span>
      )}
    </span>
  )
}

export type InputGroupSuffixProps = HTMLAttributes<HTMLSpanElement>

/** Texto fixo que anda colado no valor digitado, como o fim de um endereço. */
function Suffix({ className, children, ...resto }: InputGroupSuffixProps) {
  const grupo = useGrupo('Suffix')
  const { registrarSufixo } = grupo
  useEffect(() => registrarSufixo(), [registrarSufixo])
  return (
    <span
      className={cn('min-w-0 flex-1 truncate select-none', pecas[grupo.size].sufixo, grupo.disabled ? 'text-ds-placeholder' : 'text-ds-subtle', className)}
      {...resto}
    >
      {children}
    </span>
  )
}

export type InputGroupButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** `ghost` some no fundo da caixa; `tint` tem fundo próprio; `primary` é a ação do campo. */
  variant?: 'ghost' | 'tint' | 'primary'
  /** Ícone antes do texto. Sem texto, o botão fica quadrado e exige `aria-label`. */
  icon?: Glifo
  /** Troca o ícone pelo indicador e segura o clique. */
  loading?: boolean
  children?: ReactNode
  ref?: Ref<HTMLButtonElement>
}

const variantes: Record<NonNullable<InputGroupButtonProps['variant']>, string> = {
  ghost: 'text-ds-default hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed',
  tint: 'bg-ds-recessed text-ds-strong hover:bg-ds-hairline active:bg-ds-line',
  primary: 'bg-ds-brand text-ds-on-brand hover:bg-ds-brand-hover active:bg-ds-brand-hover',
}

/** Botão dentro da caixa. Desabilitado e carregando usam `aria-disabled`, para seguir no caminho do Tab. */
function Botao({ variant = 'ghost', icon, loading = false, disabled = false, className, children, onClick, ...resto }: InputGroupButtonProps) {
  const grupo = useGrupo('Button')
  const medida = pecas[grupo.size]
  const parado = disabled || loading
  const tamanhoDoIcone = grupo.size === 'lg' ? 16 : 14

  const aoClicar = (evento: MouseEvent<HTMLButtonElement>) => {
    if (parado) return evento.preventDefault()
    onClick?.(evento)
  }

  return (
    <button
      type="button"
      disabled={grupo.disabled}
      aria-disabled={parado || undefined}
      aria-busy={loading || undefined}
      onClick={aoClicar}
      className={cn(
        // O ::before estende a área de toque: nos tamanhos pequenos o botão tem só 20 ou 24px.
        'ds-foco relative inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap select-none transition-colors duration-200 ease-ds before:absolute before:-inset-2',
        'disabled:cursor-not-allowed disabled:bg-transparent disabled:text-ds-placeholder aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-ds-placeholder',
        children ? medida.botao : medida.quadrado,
        variantes[variant],
        className,
      )}
      {...resto}
    >
      {loading ? <Spinner size={tamanhoDoIcone} /> : icon && <Icon icon={icon} size={tamanhoDoIcone} />}
      {children}
    </button>
  )
}

/**
 * Input com peças ao lado, dentro da mesma caixa: ícone, texto fixo, tecla de atalho, botão ou sufixo.
 * A ordem dos filhos é a ordem na tela.
 */
export const InputGroup = { Root, Addon, Input: Entrada, Button: Botao, Suffix }

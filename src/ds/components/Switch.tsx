import { motion, useReducedMotion } from 'framer-motion'
import { createContext, useContext, useId, useState, type ButtonHTMLAttributes, type MouseEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { useAvisoSemRotulo } from './Field'
import { GrupoDeOpcoes } from './grupoDeOpcoes'
import { Spinner } from './Spinner'

export type SwitchSize = 'sm' | 'base' | 'lg'
/** `default` liga na cor da marca; `neutral` é monocromática, para telas em que a marca já aparece demais. */
export type SwitchVariant = 'default' | 'neutral'

type Grupo = { size: SwitchSize; variant: SwitchVariant; disabled: boolean }

const ContextoDoGrupo = createContext<Grupo | null>(null)

// Brincalhona, mas contida: passa do ponto menos que a folga do trilho, para o miolo não sair dele.
const molaDoMiolo = { type: 'spring', stiffness: 420, damping: 22, mass: 0.8 } as const

/* Medidas em px: o miolo anda `largura - miolo - 2 * BORDA` e estica `estica` ao ser pressionado. */
const BORDA = 2
const tamanhos: Record<SwitchSize, { trilho: string; largura: number; miolo: number; estica: number; rotulo: string; descricao: string; vao: string }> = {
  sm: { trilho: 'h-20 w-32', largura: 32, miolo: 16, estica: 3, rotulo: 'text-ds-legenda pt-px', descricao: 'text-ds-pequeno', vao: 'gap-8' },
  base: { trilho: 'h-24 w-40', largura: 40, miolo: 20, estica: 4, rotulo: 'text-ds-legenda pt-2', descricao: 'text-ds-legenda', vao: 'gap-10' },
  lg: { trilho: 'h-32 w-52', largura: 52, miolo: 28, estica: 5, rotulo: 'text-ds-corpo pt-6', descricao: 'text-ds-legenda', vao: 'gap-12' },
}

export type SwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'value' | 'onChange'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  size?: SwitchSize
  variant?: SwitchVariant
  /** Aguardando a confirmação da troca: gira o indicador no miolo e segura o clique. */
  loading?: boolean
  /** Rótulo ao lado da chave, ligado a ela por htmlFor. Sem ele, passe `aria-label`. */
  label?: ReactNode
  /** O mesmo que `label`, como filho. */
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
function Chave({
  checked,
  defaultChecked = false,
  onCheckedChange,
  size: tamanhoProprio,
  variant: varianteProprio,
  loading = false,
  disabled: desabilitadoProprio = false,
  label,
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
  const grupo = useContext(ContextoDoGrupo)
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const size = tamanhoProprio ?? grupo?.size ?? 'base'
  const variant = varianteProprio ?? grupo?.variant ?? 'default'
  const disabled = desabilitadoProprio || Boolean(grupo?.disabled)
  const rotulo = label ?? children
  const [interno, setInterno] = useState(defaultChecked)
  const [apertado, setApertado] = useState(false)
  const ligado = checked ?? interno
  const medida = tamanhos[size]
  const parado = disabled || loading

  const estica = apertado && !parado && !reduzir ? medida.estica : 0
  const percurso = medida.largura - medida.miolo - BORDA * 2

  // Um id próprio indica que o rótulo vem de fora, por htmlFor.
  useAvisoSemRotulo('Switch', Boolean(rotulo || idExterno || resto['aria-label'] || resto['aria-labelledby']))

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
            ? 'bg-ds-hairline'
            : ligado
              ? variant === 'neutral'
                ? 'bg-ds-contrast hover:bg-ds-default'
                : 'bg-ds-brand hover:bg-ds-brand-hover'
              : 'bg-ds-subtle hover:bg-ds-default',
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
            'absolute flex items-center justify-center rounded-ds-full',
            variant === 'neutral' ? 'bg-ds-canvas text-ds-strong' : 'bg-ds-sobre-midia text-ds-sobre-midia-texto',
            disabled ? 'opacity-60' : 'shadow-ds-1',
          )}
        >
          {loading && <Spinner size={14} className={size === 'sm' ? 'scale-75' : undefined} />}
        </motion.span>
      </button>
      {name && ligado && <input type="hidden" name={name} value={value} />}
      {(rotulo || description) && (
        <span className="flex min-w-0 flex-col gap-2">
          {rotulo && (
            <label htmlFor={id} className={cn(medida.rotulo, cursor, disabled ? 'text-ds-placeholder' : 'text-ds-strong')}>
              {rotulo}
            </label>
          )}
          {description && (
            <span id={`${id}-descricao`} className={cn(medida.descricao, disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
              {description}
            </span>
          )}
        </span>
      )}
    </div>
  )
}

export type SwitchGroupProps = {
  /** Título do grupo. Vira a `<legend>` do fieldset. Aceita texto ou um elemento próprio. */
  legend: ReactNode
  /** Esconde a legenda da tela e a mantém para leitores de tela. */
  hideLegend?: boolean
  description?: ReactNode
  /** Mensagem de erro do grupo. Entra no lugar da descrição. */
  error?: ReactNode
  size?: SwitchSize
  variant?: SwitchVariant
  disabled?: boolean
  id?: string
  className?: string
  children: ReactNode
}

/** Chaves relacionadas sob uma mesma legenda, como as de uma tela de configurações. Cada uma segue independente. */
function Group({ legend, hideLegend, description, error, size = 'base', variant = 'default', disabled = false, id: idExterno, className, children }: SwitchGroupProps) {
  const idGerado = useId()
  return (
    <ContextoDoGrupo value={{ size, variant, disabled }}>
      <GrupoDeOpcoes id={idExterno ?? idGerado} legend={legend} hideLegend={hideLegend} description={description} error={error} disabled={disabled} className={className}>
        {children}
      </GrupoDeOpcoes>
    </ContextoDoGrupo>
  )
}

/** Chave de liga e desliga, sozinha ou em grupo (`Switch.Group` com `Switch.Item`). */
export const Switch = Object.assign(Chave, { Group, Item: Chave })

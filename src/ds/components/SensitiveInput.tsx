import { Copy, Eye, EyeSlash, TickCircle } from 'iconsax-react'
import { useEffect, useRef, useState, type ChangeEvent, type InputHTMLAttributes, type Ref } from 'react'
import type { ControlSize, FieldControlProps } from './Field'
import { InputGroup } from './InputGroup'

export type SensitiveInputSize = ControlSize
/** Máscara pronta ou um padrão próprio, em que cada `0` é um dígito: `'00000-000'`. */
export type SensitiveInputMask = 'cpf' | 'telefone' | (string & {})

const mascaras: Record<string, string> = {
  cpf: '000.000.000-00',
  telefone: '(00) 00000-0000',
}

/** Encaixa os dígitos do texto no padrão e para onde eles acabam. */
function aplicarMascara(texto: string, padrao: string) {
  const digitos = texto.replace(/\D/g, '')
  let usados = 0
  let saida = ''
  for (const letra of padrao) {
    if (usados >= digitos.length) break
    saida += letra === '0' ? digitos[usados++] : letra
  }
  return saida
}

export type SensitiveInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue'> &
  FieldControlProps & {
    value?: string
    defaultValue?: string
    /** Recebe o valor já com a máscara. */
    onValueChange?: (value: string) => void
    mask?: SensitiveInputMask
    /** Valor à mostra. Sem controle, começa oculto. */
    visible?: boolean
    defaultVisible?: boolean
    onVisibleChange?: (visible: boolean) => void
    /** Mostra o botão de copiar. Copia o valor mesmo com ele oculto. */
    copyable?: boolean
    /** Nome do dado nos rótulos dos botões: "Mostrar CPF". Sem ele, usa o `label` quando é texto. */
    subject?: string
    size?: SensitiveInputSize
    /** Classes da caixa (borda e fundo). `className` vai para o contêiner do campo. */
    boxClassName?: string
    ref?: Ref<HTMLInputElement>
  }

const TEMPO_DO_AVISO = 1600

/**
 * Campo para dado sensível, como CPF e telefone. O valor fica oculto até a pessoa pedir para ver,
 * e o botão de mostrar e ocultar informa o estado por `aria-pressed`.
 */
export function SensitiveInput({
  value,
  defaultValue = '',
  onValueChange,
  mask,
  visible,
  defaultVisible = false,
  onVisibleChange,
  copyable = false,
  subject,
  size = 'base',
  label,
  description,
  error,
  labelTooltip,
  optional,
  disabled = false,
  readOnly = false,
  required,
  id,
  className,
  boxClassName,
  onChange,
  ref,
  ...resto
}: SensitiveInputProps) {
  const padrao = mask ? (mascaras[mask] ?? mask) : undefined
  const formatar = (texto: string) => (padrao ? aplicarMascara(texto, padrao) : texto)
  const [interno, setInterno] = useState(() => formatar(defaultValue))
  const [mostrando, setMostrando] = useState(defaultVisible)
  const [aviso, setAviso] = useState('')
  const [copiado, setCopiado] = useState(false)
  const espera = useRef(0)
  const texto = value ?? interno
  const visivel = visible ?? mostrando
  const nome = subject ?? (typeof label === 'string' ? label : 'valor')

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const aoMudar = (evento: ChangeEvent<HTMLInputElement>) => {
    const novo = formatar(evento.target.value)
    setInterno(novo)
    onValueChange?.(novo)
    onChange?.(evento)
  }

  const alternar = () => {
    setMostrando(!visivel)
    onVisibleChange?.(!visivel)
  }

  const copiar = async () => {
    window.clearTimeout(espera.current)
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
      setAviso(`${nome} copiado`)
    } catch {
      setCopiado(false)
      setAviso('Não foi possível copiar. Mostre o valor e copie pelo teclado.')
    }
    espera.current = window.setTimeout(() => {
      setCopiado(false)
      setAviso('')
    }, TEMPO_DO_AVISO)
  }

  return (
    <InputGroup.Root
      id={id}
      size={size}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={required}
      disabled={disabled}
      className={className}
      boxClassName={[readOnly && !disabled && 'has-[[data-campo]:read-only]:border-ds-hairline has-[[data-campo]:read-only]:bg-ds-tint', boxClassName].filter(Boolean).join(' ')}
    >
      {/* Fica antes do input para não tirar do botão o lugar de último filho da caixa. */}
      <span role="status" className="sr-only">
        {aviso}
      </span>
      <InputGroup.Input
        ref={ref}
        type={visivel ? 'text' : 'password'}
        value={texto}
        onChange={aoMudar}
        readOnly={readOnly}
        inputMode={padrao ? 'numeric' : undefined}
        maxLength={padrao?.length}
        autoComplete="off"
        spellCheck={false}
        {...resto}
      />
      {copyable && <InputGroup.Button icon={copiado ? TickCircle : Copy} aria-label={`Copiar ${nome}`} onClick={copiar} />}
      <InputGroup.Button icon={visivel ? EyeSlash : Eye} aria-pressed={visivel} aria-label={`${visivel ? 'Ocultar' : 'Mostrar'} ${nome}`} onClick={alternar} />
    </InputGroup.Root>
  )
}

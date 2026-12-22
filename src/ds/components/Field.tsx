import { InfoCircle } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { createContext, isValidElement, useContext, useEffect, useId, useState, type ReactNode, type SyntheticEvent } from 'react'
import { cn } from '../../lib/cn'
import { duracao, transicao } from '../tokens/motion'
import { Icon } from './Icon'
import { Tooltip } from './Tooltip'

/** Tamanhos antigos, ainda usados por Select e CampoVaga. */
export type FieldSize = 'sm' | 'md' | 'lg'
/** Tamanhos dos controles de texto: 28, 32, 40 e 48px de altura. */
export type ControlSize = 'xs' | 'sm' | 'base' | 'lg'

/** Estado de validade nativo que liga a mensagem: `valueMissing`, `typeMismatch`, `patternMismatch`… */
export type FieldErrorMatch = boolean | keyof ValidityState
/**
 * Erro do campo. Um texto aparece sempre; `true` marca o campo como inválido sem mensagem;
 * o objeto mostra `message` só quando `match` vale (um booleano ou um estado de validade nativo).
 */
export type FieldError = ReactNode | { message: ReactNode; match?: FieldErrorMatch }

/*
 * Classes da "caixa" dos campos de texto (Input, InputArea, InputGroup, CampoVaga). O controle de dentro
 * leva `data-campo`, e é o foco dele, não o de um botão vizinho, que acende a borda e o halo.
 */
export const caixaBase =
  'group/caixa relative flex w-full border text-ds-strong outline-4 outline-transparent transition-colors duration-200 ease-ds'
export const caixaNormal =
  'border-ds-line bg-ds-base hover:border-ds-subtle has-[[data-campo]:focus]:border-ds-focus has-[[data-campo]:focus]:outline-ds-focus/20'
export const caixaErro =
  'border-ds-erro bg-ds-base has-[[data-campo]:focus]:outline-ds-erro/20'
export const caixaSomenteLeitura = 'border-ds-hairline bg-ds-tint has-[[data-campo]:focus]:border-ds-line'
export const caixaDesabilitada = 'cursor-not-allowed border-ds-hairline bg-ds-recessed text-ds-placeholder'

/** Altura, folga, raio e texto da caixa em cada tamanho, e o lado do ícone que combina. */
export const medidasDoControle: Record<ControlSize, { caixa: string; icone: 14 | 16 | 20 }> = {
  xs: { caixa: 'h-28 gap-6 rounded-ds-xs px-8 text-ds-pequeno', icone: 14 },
  sm: { caixa: 'h-32 gap-6 rounded-ds-sm px-10 text-ds-legenda', icone: 14 },
  base: { caixa: 'h-40 gap-8 rounded-ds-sm px-12 text-ds-legenda', icone: 16 },
  lg: { caixa: 'h-48 gap-10 rounded-ds-md px-16 text-ds-corpo', icone: 20 },
}

/** O que o Field entrega ao controle de dentro. */
export type FieldContext = {
  /** Id que o controle deve usar, para o rótulo apontar para ele. */
  id: string
  /** Id da mensagem visível (erro ou descrição), para o `aria-describedby` do controle. */
  descritoPor: string | undefined
  invalido: boolean
  disabled: boolean
  required: boolean | undefined
  comRotulo: boolean
}

const ContextoDoCampo = createContext<FieldContext | null>(null)

/** Lê o Field em volta. Devolve `null` fora de um. */
export const useField = () => useContext(ContextoDoCampo)

/** Avisa no console, só em desenvolvimento, quando um controle fica sem nome acessível. */
export function useAvisoSemRotulo(componente: string, temNome: boolean) {
  useEffect(() => {
    if (import.meta.env.DEV && !temNome) console.warn(`[ds] ${componente} sem nome acessível: passe label ou aria-label.`)
  }, [componente, temNome])
}

const ehErroComMatch = (erro: FieldError): erro is { message: ReactNode; match?: FieldErrorMatch } =>
  typeof erro === 'object' && erro !== null && !isValidElement(erro) && 'message' in erro

type Validavel = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
const ehValidavel = (no: EventTarget): no is Validavel =>
  no instanceof HTMLInputElement || no instanceof HTMLTextAreaElement || no instanceof HTMLSelectElement

export type FieldProps = {
  /** Id do controle. Sem ele, o Field gera um. Dele saem os ids do rótulo (`-rotulo`), da descrição (`-dica`) e do erro (`-erro`). */
  id?: string
  label?: ReactNode
  /** Texto de ajuda embaixo do controle. O erro entra no lugar dele. */
  description?: ReactNode
  /** Nome antigo de `description`. */
  hint?: ReactNode
  /** Erro do campo: texto, `true` ou `{ message, match }`. */
  error?: FieldError
  /** Marca o rótulo com asterisco e repassa `required` ao controle. */
  required?: boolean
  /** Escreve "(opcional)" depois do rótulo. */
  optional?: boolean
  disabled?: boolean
  /** Dica curta num botão de informação ao lado do rótulo. */
  labelTooltip?: ReactNode
  /** Conteúdo à direita da linha do rótulo, como o valor atual de um Slider. */
  labelAside?: ReactNode
  /** Aceito por compatibilidade; o rótulo tem o mesmo tamanho em todos. */
  size?: FieldSize | ControlSize
  /** Conteúdo à direita do rodapé, como um contador de caracteres. */
  counter?: ReactNode
  /** `label` liga o rótulo ao controle por htmlFor. `span` serve a grupos, que usam aria-labelledby. */
  labelAs?: 'label' | 'span'
  className?: string
  children: ReactNode
}

/**
 * Base dos campos de formulário: rótulo em cima, controle no meio, descrição ou erro embaixo.
 * Input, InputArea, InputGroup, SensitiveInput e Select leem o id e a mensagem pelo contexto. Um controle
 * que não lê o contexto (um input nativo) recebe o mesmo `id` do Field, e a mensagem é ligada a ele por `aria-describedby`.
 */
export function Field({
  id: idExterno,
  label,
  description,
  hint,
  error,
  required,
  optional = false,
  disabled = false,
  labelTooltip,
  labelAside,
  counter,
  labelAs = 'label',
  className,
  children,
}: FieldProps) {
  const reduzir = useReducedMotion()
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const descricao = description ?? hint
  const [casou, setCasou] = useState(false)

  const comMatch = ehErroComMatch(error)
  const match: FieldErrorMatch = comMatch ? (error.match ?? true) : true
  const conteudoDoErro = comMatch ? error.message : error
  const invalido = Boolean(conteudoDoErro) && (typeof match === 'boolean' ? match : casou)
  const mensagemDeErro = invalido && conteudoDoErro !== true ? conteudoDoErro : null
  const descritoPor = mensagemDeErro ? `${id}-erro` : descricao ? `${id}-dica` : undefined

  // Com `match` de validade nativa, a mensagem segue o estado do controle: confere ao sair, ao enviar e, já em erro, a cada tecla.
  const conferir = (evento: SyntheticEvent) => {
    if (typeof match !== 'string') return
    const alvo = evento.target
    if (ehValidavel(alvo) && alvo.id === id) setCasou(alvo.validity[match])
  }

  // Controle que não lê o contexto (um input nativo): a mensagem é ligada a ele pelo id.
  useEffect(() => {
    const no = document.getElementById(id)
    if (!no || !descritoPor) return
    const lista = () => (no.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean)
    if (lista().includes(descritoPor)) return
    no.setAttribute('aria-describedby', [...lista(), descritoPor].join(' '))
    return () => {
      const resto = lista().filter((item) => item !== descritoPor)
      if (resto.length > 0) no.setAttribute('aria-describedby', resto.join(' '))
      else no.removeAttribute('aria-describedby')
    }
  }, [id, descritoPor])

  const classesDoRotulo = cn('min-w-0 text-ds-legenda font-medium', disabled ? 'text-ds-placeholder' : 'text-ds-strong')
  const complemento = (
    <>
      {required && (
        <span aria-hidden="true" className="ml-2 text-ds-erro-texto">
          *
        </span>
      )}
      {optional && <span className={cn('ml-4 font-normal', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>(opcional)</span>}
    </>
  )

  const contexto: FieldContext = { id, descritoPor, invalido, disabled, required, comRotulo: Boolean(label) }

  return (
    <ContextoDoCampo value={contexto}>
      <div
        className={cn('flex w-full min-w-0 flex-col gap-6', className)}
        onBlur={conferir}
        onChange={casou ? conferir : undefined}
        onInvalidCapture={conferir}
      >
        {(label || labelAside) && (
          <div className="flex min-w-0 items-center gap-6">
            {label &&
              (labelAs === 'label' ? (
                <label id={`${id}-rotulo`} htmlFor={id} className={classesDoRotulo}>
                  {label}
                  {complemento}
                </label>
              ) : (
                <span id={`${id}-rotulo`} className={classesDoRotulo}>
                  {label}
                  {complemento}
                </span>
              ))}
            {label && labelTooltip && (
              <Tooltip content={labelTooltip}>
                <button
                  type="button"
                  aria-label={typeof label === 'string' ? `Mais informações sobre ${label}` : 'Mais informações'}
                  className="ds-foco relative flex size-20 shrink-0 cursor-help items-center justify-center rounded-ds-full text-ds-subtle transition-colors duration-200 ease-ds before:absolute before:-inset-4 hover:text-ds-strong"
                >
                  <Icon icon={InfoCircle} size={16} />
                </button>
              </Tooltip>
            )}
            {labelAside && <div className="ml-auto shrink-0 text-ds-legenda">{labelAside}</div>}
          </div>
        )}
        {children}
        {(mensagemDeErro || descricao || counter) && (
          <div className="flex items-start justify-between gap-12 text-ds-legenda">
            {mensagemDeErro ? (
              <motion.p
                id={`${id}-erro`}
                role="alert"
                initial={reduzir ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={transicao(duracao.rapida)}
                className="flex min-w-0 gap-4 text-ds-erro-texto"
              >
                <Icon icon={InfoCircle} size={14} className="mt-[3px]" />
                <span className="min-w-0">{mensagemDeErro}</span>
              </motion.p>
            ) : descricao ? (
              <p id={`${id}-dica`} className={cn('min-w-0', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
                {descricao}
              </p>
            ) : (
              <span />
            )}
            {counter && <div className="shrink-0 text-ds-subtle">{counter}</div>}
          </div>
        )}
      </div>
    </ContextoDoCampo>
  )
}

/** Props de rótulo, ajuda e erro que os controles de texto repassam ao Field. */
export type FieldControlProps = {
  label?: ReactNode
  /** Texto de ajuda embaixo do campo. O erro entra no lugar dele. */
  description?: ReactNode
  /** Erro do campo: texto, `true` ou `{ message, match }`. */
  error?: FieldError
  /** Dica curta num botão de informação ao lado do rótulo. */
  labelTooltip?: ReactNode
  /** Escreve "(opcional)" depois do rótulo. */
  optional?: boolean
}

type CampoDoControleProps = FieldControlProps & {
  id?: string
  required?: boolean
  disabled?: boolean
  counter?: ReactNode
  className?: string
  children: ReactNode
}

/**
 * Liga um controle de texto ao Field: dentro de um Field de fora, e sem rótulo, descrição ou erro próprios,
 * o controle usa o de fora; nos outros casos ganha um Field só dele.
 */
export function CampoDoControle({ id, label, description, error, labelTooltip, optional, required, disabled, counter, className, children }: CampoDoControleProps) {
  const externo = useField()
  const proprio = Boolean(label || description || error || counter)
  if (externo && !proprio) return <div className={cn('flex w-full min-w-0 flex-col', className)}>{children}</div>
  return (
    <Field
      id={id}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={required}
      disabled={disabled}
      counter={counter}
      className={className}
    >
      {children}
    </Field>
  )
}

/** O Field que envolve o controle. Quem chama está sempre dentro de `CampoDoControle`. */
export function useCampoDoControle(): FieldContext {
  const campo = useField()
  if (!campo) throw new Error('Controle de texto fora de um Field.')
  return campo
}

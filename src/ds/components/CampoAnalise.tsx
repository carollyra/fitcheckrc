import { ArrowRight, CloseCircle, InfoCircle, Paperclip2 } from 'iconsax-react'
import { useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'
import { Icon } from './Icon'

export type CampoAnaliseSize = 'md' | 'lg'

export type CampoAnaliseSubmission = {
  /** Texto do campo, já sem espaços nas pontas. */
  text: string
  /** Currículo anexado, se houver. */
  file: File | null
}

const tamanhos: Record<CampoAnaliseSize, { caixa: string; texto: string; limite: number; botao: 'md' | 'lg' }> = {
  md: { caixa: 'rounded-ds-lg p-8', texto: 'px-10 pt-8 text-ds-subheadline', limite: 128, botao: 'md' },
  lg: { caixa: 'rounded-ds-xl p-10', texto: 'px-12 pt-10 text-ds-callout md:text-ds-body', limite: 160, botao: 'lg' },
}

export type CampoAnaliseProps = {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Chamado só com texto preenchido. Enter envia; Shift+Enter quebra a linha. */
  onSubmit?: (submission: CampoAnaliseSubmission) => void
  /** Nome do campo para leitores de tela. Não aparece na tela. */
  label?: string
  placeholder?: string
  submitLabel?: ReactNode
  /** Mensagem mostrada ao tentar enviar com o campo vazio. Sem ela, o envio vazio só devolve o foco. */
  emptyError?: ReactNode
  /** Erro vindo de fora (vaga fora do ar, por exemplo). Tem prioridade sobre o de campo vazio. */
  error?: ReactNode
  /** Linha de apoio abaixo do campo. Dá lugar à mensagem de erro. */
  hint?: ReactNode
  /** Mostra o botão discreto de anexar currículo dentro do campo. */
  attach?: boolean
  attachLabel?: string
  /** Tipos de arquivo aceitos no anexo. */
  accept?: string
  onFileChange?: (file: File | null) => void
  size?: CampoAnaliseSize
  /** Análise em andamento: trava o envio e mostra o indicador no botão. */
  loading?: boolean
  disabled?: boolean
  /** Id do elemento de texto, para rótulos e para levar o foco até ele. */
  id?: string
  name?: string
  className?: string
  ref?: Ref<HTMLTextAreaElement>
}

/**
 * Campo de entrada da análise: uma caixa grande e arredondada com o texto da vaga, o anexo do
 * currículo e o botão de enviar do lado de dentro. O contorno acende em espectro com o foco.
 */
export function CampoAnalise({
  value,
  defaultValue = '',
  onValueChange,
  onSubmit,
  label = 'Vaga',
  placeholder = 'Cole o link ou o texto da vaga',
  submitLabel = 'Analisar',
  emptyError,
  error,
  hint,
  attach = false,
  attachLabel = 'Anexar currículo',
  accept = '.pdf,.doc,.docx',
  onFileChange,
  size = 'lg',
  loading = false,
  disabled = false,
  id: idExterno,
  name,
  className,
  ref,
}: CampoAnaliseProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const campo = useRef<HTMLTextAreaElement | null>(null)
  const seletor = useRef<HTMLInputElement>(null)
  const [interno, setInterno] = useState(defaultValue)
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [vazio, setVazio] = useState(false)
  const texto = value ?? interno
  const medida = tamanhos[size]

  const erro = error || (vazio && emptyError ? emptyError : undefined)
  const invalido = Boolean(erro)
  const parado = disabled || loading
  const idMensagem = erro ? `${id}-erro` : hint ? `${id}-dica` : undefined

  // O campo começa com uma linha e cresce com o texto colado, até o limite do tamanho.
  useLayoutEffect(() => {
    const no = campo.current
    if (!no) return
    no.style.height = 'auto'
    no.style.height = `${Math.min(no.scrollHeight, medida.limite)}px`
    no.style.overflowY = no.scrollHeight > medida.limite ? 'auto' : 'hidden'
  }, [texto, medida.limite])

  const ligar = (no: HTMLTextAreaElement | null) => {
    campo.current = no
    if (typeof ref === 'function') ref(no)
    else if (ref) ref.current = no
  }

  const definir = (novo: string) => {
    setInterno(novo)
    if (vazio) setVazio(false)
    onValueChange?.(novo)
  }

  const trocarArquivo = (novo: File | null) => {
    setArquivo(novo)
    onFileChange?.(novo)
    if (!novo && seletor.current) seletor.current.value = ''
  }

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()
    if (parado) return
    const limpo = texto.trim()
    if (!limpo) {
      setVazio(true)
      campo.current?.focus()
      return
    }
    onSubmit?.({ text: limpo, file: arquivo })
  }

  return (
    <form noValidate onSubmit={enviar} className={cn('flex w-full flex-col gap-10', className)}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>

      <div
        data-invalido={invalido || undefined}
        className={cn(
          'group/campo relative flex flex-col gap-6 border bg-ds-surface shadow-ds-2 transition-shadow duration-200 ease-ds focus-within:shadow-ds-3',
          medida.caixa,
          disabled ? 'border-ds-border bg-ds-bg-subtle' : invalido ? 'border-ds-danger-solid' : 'border-ds-border-strong',
        )}
      >
        {/* Contorno em espectro: aparece com o foco, para marcar onde a análise começa. */}
        {!invalido && !disabled && (
          <span
            aria-hidden="true"
            className="ds-espectro-borda pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 ease-ds group-focus-within/campo:opacity-100 motion-reduce:transition-none"
          />
        )}

        <textarea
          ref={ligar}
          id={id}
          name={name}
          rows={1}
          value={texto}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={loading}
          aria-invalid={invalido || undefined}
          aria-describedby={idMensagem}
          onChange={(evento) => definir(evento.target.value)}
          onKeyDown={(evento) => {
            if (evento.key !== 'Enter' || evento.shiftKey || evento.nativeEvent.isComposing) return
            evento.preventDefault()
            evento.currentTarget.form?.requestSubmit()
          }}
          className={cn(
            'relative block w-full min-w-0 resize-none bg-transparent text-ds-fg outline-none placeholder:text-ds-fg-subtle',
            'disabled:cursor-not-allowed disabled:text-ds-fg-disabled disabled:placeholder:text-ds-fg-disabled',
            medida.texto,
          )}
        />

        <div className="relative flex items-center justify-between gap-8">
          <div className="flex min-w-0 items-center gap-2">
            {attach && (
              <>
                <input
                  ref={seletor}
                  type="file"
                  accept={accept}
                  tabIndex={-1}
                  aria-hidden="true"
                  disabled={parado}
                  className="sr-only"
                  onChange={(evento) => trocarArquivo(evento.target.files?.[0] ?? null)}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={Paperclip2}
                  disabled={parado}
                  aria-label={arquivo ? `Trocar currículo anexado: ${arquivo.name}` : undefined}
                  onClick={() => seletor.current?.click()}
                  className={cn('min-w-0 shrink', arquivo ? 'text-ds-fg' : 'text-ds-fg-muted')}
                >
                  <span className={cn('truncate', arquivo && 'max-w-160 font-ds-mono')}>{arquivo ? arquivo.name : attachLabel}</span>
                </Button>
                {arquivo && (
                  <Button variant="ghost" size="sm" iconOnly={CloseCircle} aria-label="Remover currículo anexado" disabled={parado} onClick={() => trocarArquivo(null)} />
                )}
              </>
            )}
          </div>

          <Button type="submit" size={medida.botao} rightIcon={ArrowRight} loading={loading} disabled={disabled}>
            {submitLabel}
          </Button>
        </div>
      </div>

      {erro ? (
        <p id={`${id}-erro`} role="alert" className="flex items-center justify-center gap-6 text-center text-ds-footnote text-ds-danger-fg">
          <Icon icon={InfoCircle} size={14} />
          {erro}
        </p>
      ) : (
        hint && (
          <p id={`${id}-dica`} className="text-center text-ds-footnote text-ds-fg-muted">
            {hint}
          </p>
        )
      )}
    </form>
  )
}

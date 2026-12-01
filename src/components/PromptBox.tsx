import { Add, ArrowUp, Paperclip2 } from 'iconsax-react'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { cn } from '../lib/cn'
import { CardComplementar, type Complemento } from './complementar/CardComplementar'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { MensagemErro } from './ui/MensagemErro'

export type PromptSubmission = {
  text: string
  file: File | null
  /** O que a pessoa acrescentou pelo menu "Complementar currículo". */
  complementos: Complemento[]
}

type PromptBoxProps = {
  placeholder: string
  label?: string
  defaultValue?: string
  /** `hero`: caixa da Home (168px). `chat`: caixa compacta do chat, Enter envia. */
  variante?: 'hero' | 'chat'
  /** Bloqueia o envio (ex.: enquanto a resposta está sendo escrita). */
  ocupado?: boolean
  /** Mensagem exibida abaixo da caixa ao tentar enviar com o campo vazio. */
  emptyError?: string
  /** Coloca o foco no campo assim que a caixa aparece. */
  focarAoAbrir?: boolean
  onSubmit?: (submission: PromptSubmission) => void
  className?: string
}

export function PromptBox({
  placeholder,
  label = placeholder,
  defaultValue = '',
  variante = 'hero',
  ocupado = false,
  emptyError,
  focarAoAbrir = false,
  onSubmit,
  className,
}: PromptBoxProps) {
  const inputId = useId()
  const errorId = useId()
  const complementarId = useId()
  const complementarRef = useRef<HTMLButtonElement>(null)
  const [complementarAberto, setComplementarAberto] = useState(false)
  const [complementarPelaTecla, setComplementarPelaTecla] = useState(false)
  const [complementos, setComplementos] = useState<Complemento[]>([])
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(defaultValue)
  const [file, setFile] = useState<File | null>(null)
  const [showError, setShowError] = useState(false)

  useEffect(() => {
    if (focarAoAbrir) textareaRef.current?.focus()
  }, [focarAoAbrir])

  const hasText = text.trim().length > 0
  const errorVisible = showError && Boolean(emptyError)
  const chat = variante === 'chat'

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!hasText) {
      if (emptyError) setShowError(true)
      textareaRef.current?.focus()
      return
    }
    if (ocupado) return
    onSubmit?.({ text: text.trim(), file, complementos })
    if (chat) setText('')
  }

  return (
    <div className={cn('relative flex w-full flex-col gap-8', className)}>
      {complementarAberto && (
        <CardComplementar
          id={complementarId}
          pelaTecla={complementarPelaTecla}
          className="absolute bottom-full left-0 z-30 mb-8"
          onFechar={() => {
            setComplementarAberto(false)
            complementarRef.current?.focus()
          }}
          onAdicionar={(complemento) => {
            setComplementos((lista) => [...lista, complemento])
            setComplementarAberto(false)
            complementarRef.current?.focus()
          }}
        />
      )}
      <form
        noValidate
        onSubmit={handleSubmit}
        className={cn(
          'flex w-full flex-col gap-20 rounded-2xl bg-neutral-0 p-20 shadow-md',
          'transition-shadow duration-300 ease-apple focus-within:shadow-lg',
        )}
      >
        <label htmlFor={inputId} className="sr-only">
          {label}
        </label>
        <textarea
          ref={textareaRef}
          id={inputId}
          value={text}
          onChange={(event) => {
            setText(event.target.value)
            if (showError) setShowError(false)
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' || event.nativeEvent.isComposing) return
            const enviar = chat ? !event.shiftKey : event.metaKey || event.ctrlKey
            if (enviar) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            }
          }}
          placeholder={placeholder}
          aria-invalid={errorVisible || undefined}
          aria-describedby={errorVisible ? errorId : undefined}
          className={cn(
            'h-72 w-full resize-none bg-transparent text-body-md text-neutral-900 outline-none placeholder:text-neutral-400',
            chat && 'font-normal',
          )}
        />

        <div className="flex items-center justify-between gap-8">
          <div className="flex min-w-0 items-center gap-8">
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx"
              className="sr-only"
              tabIndex={-1}
              aria-hidden="true"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
            <Button
              variant="subtle"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="min-w-0"
            >
              <Icon icon={Paperclip2} className="icon-fino text-neutral-700" />
              <span className="truncate">{file ? file.name : 'Anexar currículo'}</span>
            </Button>
            <Button
              ref={complementarRef}
              variant="subtle"
              size="sm"
              aria-haspopup="dialog"
              aria-expanded={complementarAberto}
              aria-controls={complementarId}
              onClick={(event) => {
                setComplementarPelaTecla(event.detail === 0)
                setComplementarAberto((aberto) => !aberto)
              }}
            >
              <Icon icon={Add} className="icon-fino text-neutral-700" />
              <span className="@max-tela-sm:sr-only">Complementar currículo</span>
              {complementos.length > 0 && (
                <span className="text-neutral-500">
                  ({complementos.length}
                  <span className="sr-only"> {complementos.length === 1 ? 'item adicionado' : 'itens adicionados'}</span>)
                </span>
              )}
            </Button>
          </div>

          <button
            type="submit"
            aria-label={chat ? 'Enviar mensagem' : 'Analisar currículo'}
            aria-disabled={ocupado || undefined}
            className={cn(
              'flex size-36 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-0',
              'transition-colors duration-200 ease-apple',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
              hasText && !ocupado ? 'bg-primary-500 hover:bg-primary-600' : 'bg-primary-400',
            )}
          >
            <Icon icon={ArrowUp} />
          </button>
        </div>
      </form>

      <MensagemErro id={errorId} visivel={errorVisible} className="justify-center">
        {emptyError}
      </MensagemErro>
    </div>
  )
}

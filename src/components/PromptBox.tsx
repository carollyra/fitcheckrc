import { Add, ArrowUp, InfoCircle, Paperclip2 } from 'iconsax-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { cn } from '../lib/cn'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'

export type PromptSubmission = {
  text: string
  file: File | null
}

type PromptBoxProps = {
  placeholder: string
  label?: string
  defaultValue?: string
  /** Mensagem exibida abaixo da caixa ao tentar enviar com o campo vazio. */
  emptyError?: string
  onSubmit?: (submission: PromptSubmission) => void
  className?: string
}

export function PromptBox({
  placeholder,
  label = placeholder,
  defaultValue = '',
  emptyError,
  onSubmit,
  className,
}: PromptBoxProps) {
  const inputId = useId()
  const errorId = useId()
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useState(defaultValue)
  const [file, setFile] = useState<File | null>(null)
  const [showError, setShowError] = useState(false)

  const hasText = text.trim().length > 0
  const errorVisible = showError && Boolean(emptyError)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!hasText) {
      setShowError(true)
      textareaRef.current?.focus()
      return
    }
    onSubmit?.({ text: text.trim(), file })
  }

  return (
    <div className={cn('flex w-full flex-col gap-8', className)}>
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
            if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
              event.currentTarget.form?.requestSubmit()
            }
          }}
          placeholder={placeholder}
          aria-invalid={errorVisible || undefined}
          aria-describedby={errorVisible ? errorId : undefined}
          className="h-72 w-full resize-none bg-transparent text-body-md text-neutral-900 outline-none placeholder:text-neutral-400"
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
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="min-w-0"
            >
              <Icon icon={Paperclip2} className="text-neutral-700" />
              <span className="truncate">{file ? file.name : 'Anexar currículo'}</span>
            </Button>
            <Button variant="outline" size="sm" className="border-neutral-100">
              <Icon icon={Add} className="text-neutral-700" />
              <span className="max-sm:sr-only">Complementar currículo</span>
            </Button>
          </div>

          <button
            type="submit"
            aria-label="Analisar currículo"
            className={cn(
              'flex size-36 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-0',
              'transition-colors duration-200 ease-apple',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
              hasText ? 'bg-primary-500 hover:bg-primary-600' : 'bg-primary-400',
            )}
          >
            <Icon icon={ArrowUp} />
          </button>
        </div>
      </form>

      <p
        id={errorId}
        role="alert"
        className={cn(
          'flex items-center justify-center gap-6 text-body-sm text-yellow-700',
          errorVisible ? 'animate-fade-up' : 'sr-only',
        )}
      >
        {errorVisible && (
          <>
            <Icon icon={InfoCircle} />
            {emptyError}
          </>
        )}
      </p>
    </div>
  )
}

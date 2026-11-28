import { Add, ArrowUp, Paperclip2 } from 'iconsax-react'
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
  onSubmit?: (submission: PromptSubmission) => void
  className?: string
}

export function PromptBox({ placeholder, label = placeholder, onSubmit, className }: PromptBoxProps) {
  const inputId = useId()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)

  const canSubmit = text.trim().length > 0

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!canSubmit) return
    onSubmit?.({ text: text.trim(), file })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex w-full flex-col gap-20 rounded-2xl bg-neutral-0 p-20 shadow-md',
        'transition-shadow duration-300 ease-apple focus-within:shadow-lg',
        className,
      )}
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <textarea
        id={inputId}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
            event.currentTarget.form?.requestSubmit()
          }
        }}
        placeholder={placeholder}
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
            {/* Em telas estreitas o chip vira só ícone para não colidir com o enviar. */}
            <span className="max-sm:sr-only">Complementar currículo</span>
          </Button>
        </div>

        <button
          type="submit"
          aria-label="Analisar currículo"
          disabled={!canSubmit}
          className={cn(
            'flex size-36 shrink-0 items-center justify-center rounded-full text-neutral-0',
            'transition-colors duration-200 ease-apple',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
            canSubmit
              ? 'cursor-pointer bg-primary-500 hover:bg-primary-600'
              : 'cursor-default bg-primary-400',
          )}
        >
          <Icon icon={ArrowUp} />
        </button>
      </div>
    </form>
  )
}

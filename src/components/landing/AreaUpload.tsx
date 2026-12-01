import { useId, useState, type DragEvent } from 'react'
import { cn } from '../../lib/cn'

type AreaUploadProps = {
  onArquivo: (arquivo: File) => void
  className?: string
}

/** Área para arrastar ou escolher o currículo (PDF ou DOCX). */
export function AreaUpload({ onArquivo, className }: AreaUploadProps) {
  const inputId = useId()
  const [arrastando, setArrastando] = useState(false)

  const soltar = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault()
    setArrastando(false)
    const arquivo = event.dataTransfer.files[0]
    if (arquivo) onArquivo(arquivo)
  }

  return (
    <label
      htmlFor={inputId}
      onDragOver={(event) => {
        event.preventDefault()
        setArrastando(true)
      }}
      onDragLeave={() => setArrastando(false)}
      onDrop={soltar}
      className={cn(
        'flex w-full max-w-conta cursor-pointer flex-col items-center gap-8 rounded-lg border border-dashed p-40 text-center',
        'transition-colors duration-200 ease-apple focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary-400',
        arrastando ? 'border-primary-400 bg-primary-100' : 'border-primary-200 bg-primary-50',
        className,
      )}
    >
      <input
        id={inputId}
        type="file"
        accept=".pdf,.docx"
        className="sr-only"
        onChange={(event) => {
          const arquivo = event.target.files?.[0]
          if (arquivo) onArquivo(arquivo)
        }}
      />
      <span aria-hidden="true" className="font-display text-title font-semibold text-primary-500">
        ↑
      </span>
      <span className="text-body-md text-neutral-900">Arraste seu currículo aqui</span>
      <span className="text-caption text-neutral-500">PDF ou DOCX, até 5 MB</span>
    </label>
  )
}

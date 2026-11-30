import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type SegmentOption<T extends string> = {
  value: T
  label: string
  /** Conteúdo extra ao lado do rótulo (ex.: "−20%"). */
  badge?: ReactNode
}

type SegmentedControlProps<T extends string> = {
  options: SegmentOption<T>[]
  value: T
  onChange: (value: T) => void
  label: string
  /** `radio` (padrão) para escolher um valor; `tabs` para alternar painéis. */
  semantica?: 'radio' | 'tabs'
  /** Com `semantica="tabs"`: ids de cada aba e do painel que ela controla. */
  ids?: Record<T, { aba: string; painel: string }>
  /** `translucido`: trilho de vidro branco, para usar sobre fundos coloridos. */
  variante?: 'padrao' | 'translucido'
  className?: string
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  label,
  semantica = 'radio',
  ids,
  variante = 'padrao',
  className,
}: SegmentedControlProps<T>) {
  const translucido = variante === 'translucido'
  const abas = semantica === 'tabs'
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null)
  const activeIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )

  // Mede o segmento ativo para posicionar o indicador deslizante.
  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current[activeIndex]
      if (el) setThumb({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    window.addEventListener('resize', measure)
    document.fonts?.ready.then(measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeIndex])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    event.preventDefault()
    const next = (activeIndex + step + options.length) % options.length
    onChange(options[next].value)
    itemRefs.current[next]?.focus()
  }

  return (
    <div
      role={abas ? 'tablist' : 'radiogroup'}
      aria-label={label}
      onKeyDown={handleKeyDown}
      className={cn(
        'relative inline-flex items-center rounded-full p-4',
        translucido ? 'bg-neutral-0/55 backdrop-blur-glass' : 'bg-neutral-100',
        className,
      )}
    >
      {thumb && (
        <span
          aria-hidden="true"
          className="absolute inset-y-4 left-0 rounded-full bg-neutral-0 shadow-sm transition-[translate,width] duration-300 ease-apple"
          style={{ width: thumb.width, translate: `${thumb.left}px 0` }}
        />
      )}
      {options.map((option, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={option.value}
            ref={(el) => {
              itemRefs.current[index] = el
            }}
            type="button"
            role={abas ? 'tab' : 'radio'}
            aria-checked={abas ? undefined : isActive}
            aria-selected={abas ? isActive : undefined}
            id={ids?.[option.value].aba}
            aria-controls={ids?.[option.value].painel}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative z-10 flex h-36 cursor-pointer items-center justify-center gap-6 whitespace-nowrap rounded-full text-label',
              // No Figma o segmento com selo tem largura fixa e o conteúdo avança sobre o respiro.
              option.badge ? 'px-12' : 'px-16',
              translucido && 'max-sm:px-12',
              'transition-colors duration-200 ease-apple',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
              isActive && 'text-neutral-900',
              !isActive && (translucido ? 'text-neutral-700 hover:text-neutral-900' : 'text-neutral-500 hover:text-neutral-700'),
            )}
          >
            {option.label}
            {option.badge}
          </button>
        )
      })}
    </div>
  )
}

import { DocumentDownload } from 'iconsax-react'
import type { ModoFolha } from '../../data/curriculo'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { SegmentedControl } from '../ui/SegmentedControl'

type BarraFolhaProps = {
  arquivo: string
  modo?: ModoFolha
  onModoChange?: (modo: ModoFolha) => void
  onBaixar?: () => void
  className?: string
}

const opcoesModo = [
  { value: 'original' as const, label: 'Original' },
  { value: 'editado' as const, label: 'Editado' },
]

export function BarraFolha({ arquivo, modo, onModoChange, onBaixar, className }: BarraFolhaProps) {
  return (
    <div className={cn('flex w-full max-w-sheet flex-wrap items-center justify-between gap-12 p-10', className)}>
      <span className="truncate text-body-sm text-neutral-700">{arquivo}</span>
      {modo && onModoChange && (
        <SegmentedControl
          label="Versão do currículo"
          options={opcoesModo}
          value={modo}
          onChange={onModoChange}
        />
      )}
      <Button variant="frosted" size="xs" onClick={onBaixar}>
        <Icon icon={DocumentDownload} className="icon-fino text-neutral-700" />
        <span className={cn(onBaixar && '@max-tela-sm:sr-only')}>Baixar currículo</span>
      </Button>
    </div>
  )
}

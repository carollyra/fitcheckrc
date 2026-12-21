import { DocumentText } from 'iconsax-react'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../components/Icon'
import { ScoreRing } from '../components/ScoreRing'

export type MiniCurriculoFinish = 'papel' | 'vinho' | 'marinho' | 'musgo' | 'mostarda'

type Material = { folha: string; tinta: string; linha: string; suave: string; marca: string }

// Cores fixas da paleta: a folha é a mesma nos dois temas.
const materiais: Record<MiniCurriculoFinish, Material> = {
  papel: { folha: 'border border-ds-linha bg-ds-papel', tinta: 'text-ds-tinta', linha: 'bg-ds-linha', suave: 'text-ds-pedra', marca: 'bg-ds-mostarda' },
  vinho: { folha: 'bg-ds-vinho', tinta: 'text-ds-on-vinho', linha: 'bg-ds-on-vinho/20', suave: 'text-ds-on-vinho/70', marca: 'bg-ds-mostarda' },
  marinho: { folha: 'bg-ds-marinho', tinta: 'text-ds-on-marinho', linha: 'bg-ds-on-marinho/20', suave: 'text-ds-on-marinho/70', marca: 'bg-ds-mostarda' },
  musgo: { folha: 'bg-ds-musgo', tinta: 'text-ds-on-musgo', linha: 'bg-ds-on-musgo/20', suave: 'text-ds-on-musgo/70', marca: 'bg-ds-mostarda' },
  mostarda: { folha: 'bg-ds-mostarda', tinta: 'text-ds-on-mostarda', linha: 'bg-ds-on-mostarda/20', suave: 'text-ds-on-mostarda/70', marca: 'bg-ds-on-mostarda' },
}

/** Larguras das linhas de texto do desenho, em %. A segunda de cada bloco leva o trecho reescrito. */
const LINHAS = [92, 78, 86, 60]

export type MiniCurriculoProps = {
  finish?: MiniCurriculoFinish
  /** Identificador, no topo. */
  docId?: string
  /** Nota de aderência mostrada no canto. */
  score?: number
  className?: string
}

/** Currículo em miniatura: o mesmo desenho do cartão 3D reduzido a traços, leve o bastante para aparecer às dezenas. */
export function MiniCurriculo({ finish = 'papel', docId = 'CV-0427', score = 86, className }: MiniCurriculoProps) {
  const material = materiais[finish]
  return (
    <div className={cn('flex h-160 w-112 flex-col gap-8 rounded-ds-sm p-10 shadow-ds-2', material.folha, material.tinta, className)}>
      <div className={cn('flex items-center justify-between text-ds-caption2', material.suave)}>
        <span>{docId}</span>
        <span className={cn('font-medium', material.tinta)}>{score}</span>
      </div>
      <div className="flex flex-col gap-4">
        <span className="h-6 w-3/5 rounded-ds-full bg-current" />
        <span className={cn('h-4 w-2/5 rounded-ds-full', material.linha)} />
      </div>
      <div className={cn('h-px w-full', material.linha)} />
      <div className="flex flex-col gap-6">
        {LINHAS.map((largura, indice) => (
          <span key={largura} className={cn('relative h-4 rounded-ds-full', material.linha)} style={{ width: `${largura}%` }}>
            {indice === 1 && <span className={cn('absolute inset-y-0 left-1/4 w-1/2 rounded-ds-full', material.marca)} />}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-4">
        <span className={cn('h-10 w-28 rounded-ds-xs', material.linha)} />
        <span className={cn('h-10 w-20 rounded-ds-xs', material.linha)} />
        <span className={cn('h-10 w-24 rounded-ds-xs', material.linha)} />
      </div>
    </div>
  )
}

export type MiniVagaProps = {
  title: string
  /** Senioridade ou regime. */
  detail?: string
  className?: string
}

/** Cartão de vaga só com texto, sem marca. */
export function MiniVaga({ title, detail, className }: MiniVagaProps) {
  return (
    <div className={cn('flex w-160 flex-col gap-6 rounded-ds-sm border border-ds-border bg-ds-surface p-12 shadow-ds-1', className)}>
      <span className="ds-rotulo">Vaga</span>
      <span className="text-ds-footnote font-medium text-ds-fg">{title}</span>
      {detail && <span className="text-ds-caption2 text-ds-fg-muted">{detail}</span>}
    </div>
  )
}

/** Chip escuro de ação em andamento. */
export function MiniChipAcao({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-28 items-center gap-6 rounded-ds-full bg-ds-surface-inverse px-12 text-ds-caption1 font-medium whitespace-nowrap text-ds-fg-inverse shadow-ds-2',
        className,
      )}
    >
      <span aria-hidden="true" className="opacity-60">
        ↳
      </span>
      {children}
    </span>
  )
}

/** Arquivo do currículo, com ícone e nome. */
export function MiniArquivo({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-36 items-center gap-8 rounded-ds-sm border border-ds-border bg-ds-surface pr-12 pl-8 text-ds-caption1 whitespace-nowrap text-ds-fg shadow-ds-1',
        className,
      )}
    >
      <span className="flex size-20 items-center justify-center rounded-ds-xs bg-ds-bg-muted text-ds-fg-secondary">
        <Icon icon={DocumentText} size={14} />
      </span>
      {name}
    </span>
  )
}

/** Pílula de contagem. */
export function MiniContagem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-24 items-center rounded-ds-full border border-ds-border-strong bg-ds-bg-subtle px-10 text-ds-caption1 font-medium whitespace-nowrap text-ds-fg-secondary',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Anel de nota sobre uma base de papel, para ler bem em cima de qualquer fundo. */
export function MiniNota({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-ds-full border border-ds-border bg-ds-surface p-6 shadow-ds-2', className)}>
      <ScoreRing value={value} size="sm" />
    </span>
  )
}

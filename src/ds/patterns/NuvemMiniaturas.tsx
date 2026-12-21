import { DocumentText } from 'iconsax-react'
import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../components/Icon'
import { ScoreRing } from '../components/ScoreRing'

export type MiniCurriculoFinish = 'claro' | 'escuro' | 'vidro' | 'espectro' | 'blueprint'

type Material = { folha: string; tinta: string; linha: string; suave: string }

const materiais: Record<MiniCurriculoFinish, Material> = {
  claro: { folha: 'border border-ds-border bg-ds-gray-0', tinta: 'text-ds-gray-950', linha: 'bg-ds-gray-200', suave: 'text-ds-gray-500' },
  escuro: { folha: 'border border-ds-gray-800 bg-ds-gray-950', tinta: 'text-ds-gray-0', linha: 'bg-ds-gray-800', suave: 'text-ds-gray-400' },
  vidro: { folha: 'ds-vidro', tinta: 'text-ds-fg', linha: 'bg-ds-border-strong', suave: 'text-ds-fg-muted' },
  espectro: { folha: 'ds-espectro-borda', tinta: 'text-ds-gray-0', linha: 'bg-ds-gray-800', suave: 'text-ds-gray-400' },
  blueprint: { folha: 'ds-grade border border-dashed border-ds-border-strong bg-ds-gray-50', tinta: 'text-ds-gray-950', linha: 'bg-ds-gray-300', suave: 'text-ds-gray-500' },
}

/** Larguras das linhas de texto do desenho, em %. A segunda de cada bloco leva o trecho reescrito. */
const LINHAS = [92, 78, 86, 60]

export type MiniCurriculoProps = {
  finish?: MiniCurriculoFinish
  /** Identificador em mono, no topo. */
  docId?: string
  /** Nota de aderência mostrada no canto. */
  score?: number
  className?: string
}

/** Currículo em miniatura: o mesmo desenho do cartão 3D reduzido a traços, leve o bastante para aparecer às dezenas. */
export function MiniCurriculo({ finish = 'claro', docId = 'CV-0427', score = 86, className }: MiniCurriculoProps) {
  const material = materiais[finish]
  return (
    <div
      className={cn('flex h-160 w-112 flex-col gap-8 rounded-ds-sm p-10 shadow-ds-2', material.folha, material.tinta, className)}
      // O contorno em espectro pinta o fundo por dentro: aqui ele é sempre a folha escura.
      style={finish === 'espectro' ? ({ '--ds-espectro-base': 'var(--ds-gray-950)' } as CSSProperties) : undefined}
    >
      <div className={cn('flex items-center justify-between font-ds-mono text-ds-caption2', material.suave)}>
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
            {indice === 1 && <span className="absolute inset-y-0 left-1/4 w-1/2 rounded-ds-full bg-ds-espectro" />}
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
  /** Senioridade ou regime, em mono. */
  detail?: string
  className?: string
}

/** Cartão de vaga só com texto, sem marca. */
export function MiniVaga({ title, detail, className }: MiniVagaProps) {
  return (
    <div className={cn('flex w-160 flex-col gap-6 rounded-ds-sm border border-ds-border bg-ds-surface p-12 shadow-ds-1', className)}>
      <span className="ds-rotulo">Vaga</span>
      <span className="text-ds-footnote font-medium text-ds-fg">{title}</span>
      {detail && <span className="font-ds-mono text-ds-caption2 text-ds-fg-muted">{detail}</span>}
    </div>
  )
}

/** Chip preto de ação em andamento, em mono. */
export function MiniChipAcao({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-28 items-center gap-6 rounded-ds-full bg-ds-gray-950 px-12 font-ds-mono text-ds-caption1 font-medium whitespace-nowrap text-ds-gray-0 shadow-ds-2',
        className,
      )}
    >
      <span aria-hidden="true" className="text-ds-gray-400">
        ↳
      </span>
      {children}
    </span>
  )
}

/** Arquivo do currículo, com ícone e nome em mono. */
export function MiniArquivo({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-36 items-center gap-8 rounded-ds-sm border border-ds-border bg-ds-surface pr-12 pl-8 font-ds-mono text-ds-caption1 whitespace-nowrap text-ds-fg shadow-ds-1',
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

/** Pílula de contagem em mono. */
export function MiniContagem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-24 items-center rounded-ds-full border border-ds-border-strong bg-ds-bg-subtle px-10 font-ds-mono text-ds-caption1 font-medium whitespace-nowrap text-ds-fg-secondary',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** Anel de nota sobre uma base branca, para ler bem em cima da grade. */
export function MiniNota({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn('inline-flex rounded-ds-full border border-ds-border bg-ds-surface p-6 shadow-ds-2', className)}>
      <ScoreRing value={value} size="sm" />
    </span>
  )
}

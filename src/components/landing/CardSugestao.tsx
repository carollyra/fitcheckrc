import { Add, ArrowSwapVertical, Edit2, Minus, type Icon as IconsaxIcon } from 'iconsax-react'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'

export type TipoSugestao = 'adicionar' | 'reescrever' | 'remover' | 'reorganizar'
export type EstadoSugestao = 'padrao' | 'aplicado' | 'descartado'

const tipos: Record<TipoSugestao, { icone: IconsaxIcon; brilho: string; cor: string }> = {
  adicionar: { icone: Add, brilho: 'bg-mint-200', cor: 'text-green-700' },
  reescrever: { icone: Edit2, brilho: 'bg-primary-100', cor: 'text-primary-500' },
  remover: { icone: Minus, brilho: 'bg-pink-200', cor: 'text-red-700' },
  reorganizar: { icone: ArrowSwapVertical, brilho: 'bg-peach-200', cor: 'text-yellow-700' },
}

type CardSugestaoProps = {
  tipo: TipoSugestao
  titulo: string
  descricao: string
  estado?: EstadoSugestao
  onVerDetalhes?: () => void
  onAplicar?: () => void
  onDesfazer?: () => void
  className?: string
}

/** Card de uma sugestão de ajuste, com brilho na cor do tipo e as ações. */
export function CardSugestao({
  tipo,
  titulo,
  descricao,
  estado = 'padrao',
  onVerDetalhes,
  onAplicar,
  onDesfazer,
  className,
}: CardSugestaoProps) {
  const t = tipos[tipo]
  return (
    <article
      className={cn(
        'relative isolate flex w-full max-w-sugestao flex-col items-center gap-16 overflow-hidden rounded-2xl bg-neutral-0 px-20 pt-48 pb-20 shadow-sm',
        className,
      )}
    >
      <span aria-hidden="true" className={cn('brilho-sugestao -z-10', t.brilho)} />
      <span aria-hidden="true" className={cn('flex size-48 items-center justify-center rounded-full bg-neutral-0 shadow-sm', t.cor)}>
        <Icon icon={t.icone} tamanho={20} />
      </span>
      <div className="flex flex-col items-center gap-4 text-center">
        <h3 className="text-body-md font-medium text-neutral-900">{titulo}</h3>
        <p className="text-caption text-neutral-500">{descricao}</p>
      </div>
      <AcoesSugestao estado={estado} titulo={titulo} onVerDetalhes={onVerDetalhes} onAplicar={onAplicar} onDesfazer={onDesfazer} />
    </article>
  )
}

const botao =
  'flex h-40 flex-1 cursor-pointer items-center justify-center rounded-full px-16 font-display text-body-sm transition-colors duration-200 ease-apple focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400'

/** Ações do card de sugestão: padrão (Ver detalhes + Aplicar), aplicado e descartado. */
export function AcoesSugestao({
  estado,
  titulo,
  onVerDetalhes,
  onAplicar,
  onDesfazer,
}: {
  estado: EstadoSugestao
  titulo: string
  onVerDetalhes?: () => void
  onAplicar?: () => void
  onDesfazer?: () => void
}) {
  if (estado === 'aplicado') {
    return <p className="flex h-40 w-full items-center justify-center pt-8 font-display text-body-sm text-green-500">✓ Aplicado</p>
  }
  if (estado === 'descartado') {
    return (
      <div className="flex w-full justify-center pt-8">
        <button type="button" onClick={onDesfazer} aria-label={`Desfazer descarte: ${titulo}`} className={cn(botao, 'flex-none text-neutral-500 hover:text-neutral-700')}>
          Desfazer
        </button>
      </div>
    )
  }
  return (
    <div className="flex w-full gap-8 pt-8">
      <button type="button" onClick={onVerDetalhes} className={cn(botao, 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200')}>
        Ver detalhes
      </button>
      <button type="button" onClick={onAplicar} aria-label={`Aplicar sugestão: ${titulo}`} className={cn(botao, 'bg-neutral-900 text-neutral-0 shadow-sm hover:bg-neutral-700')}>
        Aplicar
      </button>
    </div>
  )
}

import { CloseCircle } from 'iconsax-react'
import type { IdMudanca, StatusSugestao, Sugestao } from '../../data/curriculo'
import { cn } from '../../lib/cn'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'

const corDoTom: Record<Sugestao['tom'], string> = {
  mint: 'bg-mint-200 text-green-700',
  primary: 'bg-primary-100 text-primary-500',
  peach: 'bg-peach-200 text-yellow-700',
}

const descricaoStatus: Record<StatusSugestao, string> = {
  padrao: '',
  aplicado: ', aplicada',
  descartado: ', descartada',
}

type ListaSugestoesProps = {
  sugestoes: Sugestao[]
  status: Record<IdMudanca, StatusSugestao>
  onAplicar?: (id: IdMudanca) => void
  onDescartar?: (id: IdMudanca) => void
  onDesfazer?: (id: IdMudanca) => void
}

export function ListaSugestoes({ sugestoes, status, onAplicar, onDescartar, onDesfazer }: ListaSugestoesProps) {
  return (
    <div className="pl-24 @max-tela-sm:pl-0">
      <ul aria-label="Sugestões de ajuste" className="overflow-hidden rounded-2xl border border-neutral-100">
        {sugestoes.map((sugestao) => (
          <LinhaSugestao
            key={sugestao.id}
            sugestao={sugestao}
            status={status[sugestao.id]}
            onAplicar={() => onAplicar?.(sugestao.id)}
            onDescartar={onDescartar && (() => onDescartar(sugestao.id))}
            onDesfazer={() => onDesfazer?.(sugestao.id)}
          />
        ))}
      </ul>
    </div>
  )
}

type LinhaSugestaoProps = {
  sugestao: Sugestao
  status: StatusSugestao
  onAplicar: () => void
  /** Sem esta função a linha não mostra o botão de descartar (ex.: mockup estático). */
  onDescartar?: () => void
  onDesfazer: () => void
}

function LinhaSugestao({ sugestao, status, onAplicar, onDescartar, onDesfazer }: LinhaSugestaoProps) {
  const { icone, tom, titulo, descricao } = sugestao
  const descartado = status === 'descartado'
  const aplicado = status === 'aplicado'

  return (
    <li className="flex w-full max-w-sheet items-center gap-16 border-b border-neutral-100 px-20 py-16 last:border-b-0 @max-tela-sm:flex-wrap @max-tela-sm:gap-12 @max-tela-sm:px-16">
      <span
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full p-10 transition-opacity duration-300 ease-apple',
          corDoTom[tom],
          descartado && 'opacity-50',
        )}
      >
        <Icon icon={icone} className="icon-fino" />
      </span>
      <div
        className={cn(
          'flex min-w-0 flex-1 flex-col gap-4 transition-opacity duration-300 ease-apple',
          descartado && 'opacity-50',
        )}
      >
        <span className={cn('text-body-md font-medium', aplicado || descartado ? 'text-neutral-500' : 'text-neutral-900')}>
          {titulo}
          <span className="sr-only">{descricaoStatus[status]}</span>
        </span>
        <span className="text-body-sm text-neutral-500">{descricao}</span>
      </div>

      {aplicado && (
        <span className="animate-fade-up whitespace-nowrap text-label text-green-700">✓ Aplicado</span>
      )}

      {descartado && (
        <button
          type="button"
          onClick={onDesfazer}
          aria-label={`Desfazer descarte: ${titulo}`}
          className="cursor-pointer whitespace-nowrap rounded-xs font-display text-label text-neutral-500 transition-colors duration-200 ease-apple hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
        >
          Desfazer
        </button>
      )}

      {status === 'padrao' && (
        <div className="flex shrink-0 items-center gap-4 @max-tela-sm:basis-full @max-tela-sm:justify-end">
          {onDescartar && (
          <button
            type="button"
            onClick={onDescartar}
            aria-label={`Descartar sugestão: ${titulo}`}
            className="flex size-32 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors duration-200 ease-apple hover:bg-neutral-50 hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
          >
            <Icon icon={CloseCircle} />
          </button>
          )}
          <Button size="xs" onClick={onAplicar} aria-label={`Aplicar sugestão: ${titulo}`}>
            Aplicar
          </Button>
        </div>
      )}
    </li>
  )
}

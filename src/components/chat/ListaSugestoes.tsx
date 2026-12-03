import { CloseCircle } from 'iconsax-react'
import type { IdSugestao, StatusSugestao, Sugestao } from '../../data/curriculo'
import { cn } from '../../lib/cn'
import { navegarComSetas } from '../../lib/lista'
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
  status: Record<IdSugestao, StatusSugestao>
  onAplicar?: (id: IdSugestao) => void
  onDescartar?: (id: IdSugestao) => void
  onDesfazer?: (id: IdSugestao) => void
  /** Versão estreita (Home): títulos e textos em 1 linha e sem o "Desfazer". */
  compacta?: boolean
}

export function ListaSugestoes({ sugestoes, status, onAplicar, onDescartar, onDesfazer, compacta = false }: ListaSugestoesProps) {
  return (
    <div className={compacta ? undefined : 'pl-24 @max-tela-sm:pl-0'}>
      <ul
        aria-label="Sugestões de ajuste"
        onKeyDown={(event) => navegarComSetas(event)}
        className="overflow-hidden rounded-2xl border border-neutral-100"
      >
        {sugestoes.map((sugestao) => (
          <LinhaSugestao
            key={sugestao.id}
            sugestao={sugestao}
            status={status[sugestao.id]}
            onAplicar={() => onAplicar?.(sugestao.id)}
            onDescartar={onDescartar && (() => onDescartar(sugestao.id))}
            onDesfazer={() => onDesfazer?.(sugestao.id)}
            compacta={compacta}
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
  compacta: boolean
}

function LinhaSugestao({ sugestao, status, onAplicar, onDescartar, onDesfazer, compacta }: LinhaSugestaoProps) {
  const { icone, tom, titulo, descricao } = sugestao
  const descartado = status === 'descartado'
  const aplicado = status === 'aplicado'

  return (
    <li
      className={cn(
        'flex w-full items-center border-b border-neutral-100 last:border-b-0',
        compacta
          ? 'gap-12 px-16 py-12'
          : 'max-w-sheet gap-16 px-20 py-16 @max-tela-sm:flex-wrap @max-tela-sm:gap-12 @max-tela-sm:px-16',
        // Mesmo destaque das listas: fundo neutral-50 e contorno lilás translúcido (hover ou foco por teclado).
        'transition-[background-color,box-shadow] duration-180 ease-out hover:bg-neutral-50 hover:ring-1 hover:ring-primary-500/25 hover:ring-inset has-focus-visible:bg-neutral-50 has-focus-visible:ring-1 has-focus-visible:ring-primary-500/25 has-focus-visible:ring-inset',
      )}
    >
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
        <span
          className={cn(
            'text-body-md font-medium',
            aplicado || descartado ? 'text-neutral-500' : 'text-neutral-900',
            compacta && 'truncate',
          )}
        >
          {titulo}
          <span className="sr-only">{descricaoStatus[status]}</span>
        </span>
        <span className={cn('text-body-sm text-neutral-500', compacta && 'truncate')}>{descricao}</span>
      </div>

      {aplicado && (
        <div
          className={cn(
            'flex shrink-0 animate-fade-up items-center gap-12',
            !compacta && '@max-tela-sm:basis-full @max-tela-sm:justify-end',
          )}
        >
          <span className="whitespace-nowrap text-label text-green-700">✓ Aplicado</span>
          {!compacta && <BotaoDesfazer titulo={titulo} rotulo="Desfazer mudança" onClick={onDesfazer} />}
        </div>
      )}

      {descartado && <BotaoDesfazer titulo={titulo} rotulo="Desfazer descarte" onClick={onDesfazer} />}

      {status === 'padrao' && (
        <div
          className={cn('flex shrink-0 items-center gap-4', !compacta && '@max-tela-sm:basis-full @max-tela-sm:justify-end')}
        >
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
          <Button data-item size="xs" onClick={onAplicar} aria-label={`Aplicar sugestão: ${titulo}`}>
            Aplicar
          </Button>
        </div>
      )}
    </li>
  )
}

function BotaoDesfazer({ titulo, rotulo, onClick }: { titulo: string; rotulo: string; onClick: () => void }) {
  return (
    <button
      type="button"
      data-item
      onClick={onClick}
      aria-label={`${rotulo}: ${titulo}`}
      className="cursor-pointer whitespace-nowrap rounded-xs font-display text-label text-neutral-500 transition-colors duration-200 ease-apple hover:text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
    >
      Desfazer
    </button>
  )
}

import { ArrowLeft2, ArrowRight2 } from 'iconsax-react'
import { useState, type KeyboardEvent } from 'react'
import { cn } from '../../lib/cn'
import { Button } from './Button'
import { Select } from './Select'

export type PaginationSize = 'sm' | 'md' | 'lg'
/** O que fica entre anterior e próxima: números, só o resumo, um campo ou um menu de páginas. */
export type PaginationVariant = 'numbers' | 'simple' | 'input' | 'select'

const tamanhos: Record<PaginationSize, { caixa: string; texto: string; campo: string; menu: string }> = {
  sm: { caixa: 'h-32 min-w-32', texto: 'text-ds-legenda', campo: 'h-32 w-48', menu: 'w-[132px]' },
  md: { caixa: 'h-40 min-w-40', texto: 'text-ds-legenda', campo: 'h-40 w-56', menu: 'w-144' },
  lg: { caixa: 'h-48 min-w-48', texto: 'text-ds-corpo', campo: 'h-48 w-64', menu: 'w-[168px]' },
}

/** Textos do componente. Passe só os que mudam: o resto continua em português. */
export type PaginationLabels = {
  /** Nome da navegação para leitores de tela. */
  navigation: string
  previous: string
  next: string
  /** Nome de cada botão de número e de cada opção do menu de páginas. */
  page: (page: number) => string
  /** Resumo "3 de 12". Sem total conhecido, `total` vem indefinido. */
  pageOf: (page: number, total: number | undefined) => string
  /** Complemento visível do resumo e do campo: "de 12". */
  of: (total: number) => string
  /** Faixa de itens "21–30 de 48". */
  range: (from: number, to: number, total: number) => string
  /** Texto no lugar da faixa quando não há itens. */
  empty: string
  /** Rótulo do seletor de itens por página. */
  perPage: string
  /** Opção do seletor de itens por página. */
  perPageOption: (size: number) => string
  /** Nome do campo e do menu de página. */
  goToPage: string
}

const rotulosPadrao: PaginationLabels = {
  navigation: 'Paginação',
  previous: 'Página anterior',
  next: 'Próxima página',
  page: (pagina) => `Página ${pagina}`,
  pageOf: (pagina, total) => (total === undefined ? `Página ${pagina}` : `Página ${pagina} de ${total}`),
  of: (total) => `de ${total}`,
  range: (de, ate, total) => `${de}–${ate} de ${total}`,
  empty: 'Nenhum resultado',
  perPage: 'Itens por página',
  perPageOption: (tamanho) => `${tamanho} por página`,
  goToPage: 'Ir para a página',
}

export type PaginationProps = {
  /** Total de páginas. Sem `count` nem `totalItems`, o total é desconhecido: só anterior e próxima. */
  count?: number
  /** Total de itens. Com ele, o componente calcula as páginas e mostra a faixa "21–30 de 48". */
  totalItems?: number
  /** Itens por página, usado com `totalItems`. */
  pageSize?: number
  /** Opções do seletor de itens por página. Com elas, o seletor aparece. */
  pageSizeOptions?: number[]
  onPageSizeChange?: (pageSize: number) => void
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  /** Com total desconhecido, diz se existe uma próxima página. */
  hasNext?: boolean
  /** Quantas páginas aparecem de cada lado da atual. */
  siblings?: number
  size?: PaginationSize
  variant?: PaginationVariant
  /** Atalho antigo de `variant="simple"`. Em telas estreitas a versão com números já se comporta assim. */
  compact?: boolean
  disabled?: boolean
  /** Textos do componente, para tradução. */
  labels?: Partial<PaginationLabels>
  /** Nome da navegação para leitores de tela. Tem precedência sobre `labels.navigation`. */
  label?: string
  className?: string
}

/** Lista de páginas com reticências onde há salto: 1 … 4 5 6 … 12. */
function intervalo(total: number, atual: number, vizinhas: number): Array<number | 'inicio' | 'fim'> {
  /* Primeira, última, a atual com as vizinhas e as duas reticências. */
  const fixos = vizinhas * 2 + 5
  if (total <= fixos) return Array.from({ length: total }, (_, i) => i + 1)

  const esquerda = Math.max(atual - vizinhas, 1)
  const direita = Math.min(atual + vizinhas, total)
  const saltoInicio = esquerda > 3
  const saltoFim = direita < total - 2
  const sequencia = (de: number, ate: number) => Array.from({ length: ate - de + 1 }, (_, i) => de + i)

  if (!saltoInicio) return [...sequencia(1, fixos - 2), 'fim', total]
  if (!saltoFim) return [1, 'inicio', ...sequencia(total - (fixos - 3), total)]
  return [1, 'inicio', ...sequencia(esquerda, direita), 'fim', total]
}

type CampoProps = { atual: number; total: number | undefined; rotulo: string; classes: string; disabled: boolean; aoIr: (pagina: number) => void }

/** Campo de página: confirma com Enter ou ao sair; um valor inválido volta para a página atual. */
function CampoDePagina({ atual, total, rotulo, classes, disabled, aoIr }: CampoProps) {
  const [texto, setTexto] = useState(String(atual))

  const confirmar = () => {
    const numero = Number.parseInt(texto, 10)
    if (Number.isNaN(numero)) return setTexto(String(atual))
    const destino = Math.min(Math.max(numero, 1), total ?? numero)
    setTexto(String(destino))
    aoIr(destino)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (evento.key === 'Enter') {
      evento.preventDefault()
      confirmar()
    } else if (evento.key === 'Escape') {
      setTexto(String(atual))
    }
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label={rotulo}
      value={texto}
      disabled={disabled}
      onChange={(evento) => setTexto(evento.target.value.replace(/\D/g, ''))}
      onFocus={(evento) => evento.target.select()}
      onBlur={confirmar}
      onKeyDown={aoTeclar}
      className={cn(
        'ds-foco rounded-ds-sm border border-ds-line bg-ds-base px-4 text-center font-medium text-ds-strong transition-colors duration-200 ease-ds hover:border-ds-subtle',
        'disabled:cursor-not-allowed disabled:border-ds-hairline disabled:bg-ds-recessed disabled:text-ds-placeholder',
        classes,
      )}
    />
  )
}

/**
 * Paginação: anterior, páginas e próxima. A página atual leva `aria-current="page"` e cada troca
 * é anunciada por uma região viva. O meio muda com `variant`; faixa de itens e seletor de itens
 * por página aparecem com `totalItems` e `pageSizeOptions`.
 */
export function Pagination({
  count,
  totalItems,
  pageSize = 10,
  pageSizeOptions,
  onPageSizeChange,
  page,
  defaultPage = 1,
  onPageChange,
  hasNext = true,
  siblings = 1,
  size = 'md',
  variant: variantePedida,
  compact = false,
  disabled = false,
  labels,
  label,
  className,
}: PaginationProps) {
  const [interna, setInterna] = useState(defaultPage)
  const rotulos = { ...rotulosPadrao, ...labels }
  const medida = tamanhos[size]
  /* Os controles de campo chamam de `base` o tamanho médio. */
  const tamanhoDoCampo = size === 'md' ? 'base' : size

  const porPagina = Math.max(1, pageSize)
  const paginas = totalItems !== undefined ? Math.ceil(totalItems / porPagina) : count
  const desconhecido = paginas === undefined
  const vazio = paginas !== undefined && paginas <= 0
  const total = desconhecido ? undefined : Math.max(1, paginas)
  const atual = Math.min(Math.max(page ?? interna, 1), total ?? Number.MAX_SAFE_INTEGER)
  /* Sem total não há o que numerar nem listar em menu. */
  const pedida = variantePedida ?? (compact ? 'simple' : 'numbers')
  const variante: PaginationVariant = desconhecido && (pedida === 'numbers' || pedida === 'select') ? 'simple' : pedida
  const parado = disabled || vazio

  const ir = (nova: number) => {
    if (parado || nova < 1 || (total !== undefined && nova > total) || nova === atual) return
    if (page === undefined) setInterna(nova)
    onPageChange?.(nova)
  }

  const semProxima = parado || (total !== undefined ? atual === total : !hasNext)
  const anuncio = vazio ? rotulos.empty : rotulos.pageOf(atual, total)

  /* O resumo visível é decorativo para leitores de tela: quem fala a página é a região viva no fim. */
  const resumo = (
    <span aria-hidden="true" className={cn('px-8 whitespace-nowrap text-ds-default', medida.texto, parado && 'text-ds-placeholder')}>
      {total === undefined ? (
        <span className={cn('font-medium', !parado && 'text-ds-strong')}>{rotulos.pageOf(atual, undefined)}</span>
      ) : (
        <>
          <span className={cn('font-medium', !parado && 'text-ds-strong')}>{vazio ? 0 : atual}</span> {rotulos.of(vazio ? 0 : total)}
        </>
      )}
    </span>
  )

  const de = (atual - 1) * porPagina + 1
  const faixa =
    totalItems === undefined ? null : (
      <span className={cn('whitespace-nowrap text-ds-subtle', medida.texto)}>
        {totalItems === 0 ? rotulos.empty : rotulos.range(de, Math.min(atual * porPagina, totalItems), totalItems)}
      </span>
    )

  const seletorDeTamanho = pageSizeOptions && pageSizeOptions.length > 0 && (
    <Select
      aria-label={rotulos.perPage}
      size={tamanhoDoCampo}
      className={size === 'lg' ? 'w-[188px]' : 'w-[164px]'}
      disabled={disabled}
      value={String(porPagina)}
      options={pageSizeOptions.map((opcao) => ({ value: String(opcao), label: rotulos.perPageOption(opcao) }))}
      onValueChange={(valor) => {
        /* Trocar o tamanho muda o que cada página contém: volta para a primeira. */
        if (page === undefined) setInterna(1)
        if (atual !== 1) onPageChange?.(1)
        onPageSizeChange?.(Number(valor))
      }}
    />
  )

  const informacoes = Boolean(faixa || seletorDeTamanho)

  return (
    <nav
      aria-label={label ?? rotulos.navigation}
      className={cn('flex max-w-full flex-wrap items-center gap-x-16 gap-y-8 font-ds-sans', informacoes && 'w-full justify-between', className)}
    >
      {informacoes && (
        <div className="flex flex-wrap items-center gap-x-16 gap-y-8">
          {seletorDeTamanho}
          {faixa}
        </div>
      )}

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size={size}
          iconOnly={ArrowLeft2}
          aria-label={rotulos.previous}
          disabled={parado || atual === 1}
          onClick={() => ir(atual - 1)}
        />

        {variante === 'simple' && resumo}

        {variante === 'input' && (
          <span className={cn('flex items-center gap-8 px-4 whitespace-nowrap text-ds-default', medida.texto, parado && 'text-ds-placeholder')}>
            <CampoDePagina key={atual} atual={vazio ? 0 : atual} total={total} rotulo={rotulos.goToPage} classes={cn(medida.campo, medida.texto)} disabled={parado} aoIr={ir} />
            {total !== undefined && <span>{rotulos.of(vazio ? 0 : total)}</span>}
          </span>
        )}

        {variante === 'select' && total !== undefined && (
          <Select
            aria-label={rotulos.goToPage}
            size={tamanhoDoCampo}
            className={medida.menu}
            disabled={parado}
            value={String(atual)}
            options={Array.from({ length: total }, (_, indice) => ({ value: String(indice + 1), label: rotulos.page(indice + 1) }))}
            onValueChange={(valor) => ir(Number(valor))}
          />
        )}

        {variante === 'numbers' && total !== undefined && (
          <>
            <div className="sm:hidden">{resumo}</div>
            <ol role="list" className="hidden items-center gap-4 sm:flex">
              {intervalo(total, atual, siblings).map((item) =>
                typeof item === 'string' ? (
                  <li key={item} aria-hidden="true" className={cn('flex items-end justify-center pb-8 text-ds-subtle', medida.caixa, medida.texto)}>
                    …
                  </li>
                ) : (
                  <li key={item}>
                    <button
                      type="button"
                      aria-label={rotulos.page(item)}
                      aria-current={item === atual && !vazio ? 'page' : undefined}
                      aria-disabled={parado || undefined}
                      onClick={() => ir(item)}
                      className={cn(
                        'ds-foco flex cursor-pointer items-center justify-center rounded-ds-full px-6 font-medium transition-colors duration-200 ease-ds select-none',
                        'aria-disabled:cursor-not-allowed',
                        medida.caixa,
                        medida.texto,
                        item === atual
                          ? 'bg-ds-strong text-ds-inverse aria-disabled:bg-ds-recessed aria-disabled:text-ds-placeholder'
                          : 'text-ds-default hover:bg-ds-hover hover:text-ds-strong active:bg-ds-pressed aria-disabled:bg-transparent aria-disabled:text-ds-placeholder',
                      )}
                    >
                      {item}
                    </button>
                  </li>
                ),
              )}
            </ol>
          </>
        )}

        <Button variant="ghost" size={size} iconOnly={ArrowRight2} aria-label={rotulos.next} disabled={semProxima} onClick={() => ir(atual + 1)} />
      </div>

      <span aria-live="polite" className="sr-only">
        {anuncio}
      </span>
    </nav>
  )
}

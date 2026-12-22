import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type TableHTMLAttributes,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react'
import { cn } from '../../lib/cn'

export type TableLayout = 'auto' | 'fixed'
export type TableAlign = 'start' | 'center' | 'end'

const alinhamentos: Record<TableAlign, string> = { start: 'text-left', center: 'text-center', end: 'text-right' }

const ContextoCabecalho = createContext<{ compacto: boolean }>({ compacto: false })

export type TableRootProps = Omit<TableHTMLAttributes<HTMLTableElement>, 'aria-label'> & {
  /** `fixed` respeita as larguras dadas em `Table.Head` e corta o texto que não couber. */
  layout?: TableLayout
  /** Nome da tabela para leitores de tela. Também nomeia a área de rolagem quando a tabela não cabe. */
  'aria-label': string
  /** Classes da moldura que rola. `className` vai para a `<table>`. */
  frameClassName?: string
}

/**
 * Moldura e `<table>`. Quando a tabela fica mais larga que a moldura, a moldura rola na horizontal
 * e passa a receber foco, para a rolagem funcionar pelo teclado.
 */
function Root({ layout = 'auto', className, frameClassName, children, 'aria-label': rotulo, ...resto }: TableRootProps) {
  const moldura = useRef<HTMLDivElement>(null)
  const [rola, setRola] = useState(false)

  useEffect(() => {
    const caixa = moldura.current
    if (!caixa) return
    const medir = () => setRola(caixa.scrollWidth > caixa.clientWidth + 1)
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(caixa)
    if (caixa.firstElementChild) observador.observe(caixa.firstElementChild)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={moldura}
      role={rola ? 'region' : undefined}
      aria-label={rola ? rotulo : undefined}
      tabIndex={rola ? 0 : undefined}
      className={cn('ds-foco relative w-full overflow-x-auto rounded-ds-md border border-ds-hairline bg-ds-base font-ds-sans', frameClassName)}
    >
      <table
        aria-label={rotulo}
        className={cn(
          'w-full border-separate border-spacing-0 text-left text-ds-legenda text-ds-default',
          layout === 'fixed' ? 'table-fixed' : 'table-auto',
          className,
        )}
        {...resto}
      >
        {children}
      </table>
    </div>
  )
}

export type TableHeaderProps = HTMLAttributes<HTMLTableSectionElement> & {
  /** Cabeçalho mais baixo, com o texto em rótulo pequeno. */
  compact?: boolean
}

function Header({ compact = false, children, ...resto }: TableHeaderProps) {
  return (
    <ContextoCabecalho.Provider value={{ compacto: compact }}>
      <thead {...resto}>{children}</thead>
    </ContextoCabecalho.Provider>
  )
}

function Body({ className, children, ...resto }: HTMLAttributes<HTMLTableSectionElement>) {
  return (
    <tbody className={cn('[&>tr:last-child>*]:border-b-0', className)} {...resto}>
      {children}
    </tbody>
  )
}

export type TableRowProps = HTMLAttributes<HTMLTableRowElement> & {
  /** Linha marcada: ganha o fundo da marca e `aria-selected`. */
  selected?: boolean
}

function Row({ selected, className, children, ...resto }: TableRowProps) {
  return (
    <tr aria-selected={selected} className={cn('group/linha', className)} {...resto}>
      {children}
    </tr>
  )
}

type Fixavel = {
  /** Prende a coluna na borda enquanto o resto rola na horizontal. */
  sticky?: 'start' | 'end'
  align?: TableAlign
}

const fixa = (lado: Fixavel['sticky']) =>
  lado === 'start'
    ? 'sticky left-0 z-(--ds-z-raised) border-r border-r-ds-hairline'
    : lado === 'end'
      ? 'sticky right-0 z-(--ds-z-raised) border-l border-l-ds-hairline'
      : undefined

export type TableHeadProps = Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align' | 'width'> &
  Fixavel & {
    /** Largura da coluna (px ou qualquer medida CSS). Com `layout="fixed"`, é respeitada à risca. */
    width?: number | string
  }

function Head({ sticky, align = 'start', width, className, style, scope = 'col', children, ...resto }: TableHeadProps) {
  const { compacto } = useContext(ContextoCabecalho)
  const estilo: CSSProperties | undefined = width !== undefined ? { width, ...style } : style
  return (
    <th
      scope={scope}
      style={estilo}
      className={cn(
        'border-b border-ds-hairline bg-ds-tint px-16 whitespace-nowrap text-ds-subtle',
        compacto ? 'ds-rotulo h-32 py-4' : 'h-44 py-10 font-medium',
        alinhamentos[align],
        fixa(sticky),
        className,
      )}
      {...resto}
    >
      {children}
    </th>
  )
}

export type TableCellProps = Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> &
  Fixavel & {
    /** Corta o texto em uma linha com reticências. Útil com `layout="fixed"`. */
    truncate?: boolean
    /** Renderiza um `<th scope="row">`: use na célula que dá nome à linha. */
    rowHeader?: boolean
  }

function Cell({ sticky, align = 'start', truncate = false, rowHeader = false, className, children, ...resto }: TableCellProps) {
  const Celula = rowHeader ? 'th' : 'td'
  return (
    <Celula
      scope={rowHeader ? 'row' : undefined}
      className={cn(
        /* O fundo fica na célula, não na linha, para a coluna fixa cobrir o que rola por baixo dela. */
        'border-b border-ds-hairline bg-ds-base px-16 py-12 align-middle transition-colors duration-200 ease-ds',
        'group-hover/linha:bg-ds-tint group-aria-selected/linha:bg-ds-brand-tint',
        rowHeader && 'font-medium text-ds-strong',
        alinhamentos[align],
        truncate && 'max-w-0 truncate',
        fixa(sticky),
        className,
      )}
      {...resto}
    >
      {children}
    </Celula>
  )
}

/** Tabela de dados: moldura que rola, cabeçalho, linhas selecionáveis e colunas fixas. */
export const Table = { Root, Header, Body, Row, Head, Cell }

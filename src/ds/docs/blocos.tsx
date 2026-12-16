import { Copy, TickCircle } from 'iconsax-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../components/Icon'
import type { PropDoc } from './tipos'

const paraId = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Seção de uma página: o título vira âncora e entra no índice "Nesta página". */
export function Secao({ titulo, descricao, children }: { titulo: string; descricao?: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-16">
      <div className="flex flex-col gap-6">
        <h2 id={paraId(titulo)} data-doc-ancora className="scroll-mt-96 text-ds-title2 text-ds-fg">
          {titulo}
        </h2>
        {descricao && <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">{descricao}</p>}
      </div>
      {children}
    </section>
  )
}

const PALAVRAS = /\b(import|from|export|function|return|const|let|type|true|false|null|undefined)\b/
const TOKENS = new RegExp(
  [
    '(\\/\\/[^\\n]*|\\{\\/\\*[\\s\\S]*?\\*\\/\\})', // comentário
    '("[^"\\n]*"|\'[^\'\\n]*\'|`[^`]*`)', // texto
    '(<\\/?[A-Za-z][\\w.]*|\\/?>)', // tag
    `(${PALAVRAS.source})`, // palavra reservada
    '(\\b[a-zA-Z-]+(?==))', // atributo
    '(\\b\\d+(?:\\.\\d+)?\\b)', // número
  ].join('|'),
  'g',
)
const CORES = ['text-ds-fg-subtle', 'text-ds-success-fg', 'text-ds-brand-fg', 'text-ds-danger-fg', 'text-ds-info-fg', 'text-ds-warning-fg']

/** Realce de sintaxe mínimo para TSX: o bastante para o exemplo ser lido de relance. */
function realcar(codigo: string) {
  const partes: ReactNode[] = []
  let ultimo = 0
  for (const achado of codigo.matchAll(TOKENS)) {
    const inicio = achado.index ?? 0
    if (inicio > ultimo) partes.push(codigo.slice(ultimo, inicio))
    const grupo = achado.slice(1).findIndex((valor) => valor !== undefined)
    partes.push(
      <span key={inicio} className={CORES[grupo]}>
        {achado[0]}
      </span>,
    )
    ultimo = inicio + achado[0].length
  }
  partes.push(codigo.slice(ultimo))
  return partes
}

/** Bloco de código com botão de copiar. */
export function Codigo({ codigo, className }: { codigo: string; className?: string }) {
  const [copiado, setCopiado] = useState(false)
  const espera = useRef(0)
  const texto = codigo.trim()

  useEffect(() => () => window.clearTimeout(espera.current), [])

  const copiar = async () => {
    await navigator.clipboard.writeText(texto)
    setCopiado(true)
    window.clearTimeout(espera.current)
    espera.current = window.setTimeout(() => setCopiado(false), 1600)
  }

  return (
    <div className={cn('group/codigo relative bg-ds-bg-subtle', className)}>
      <pre className="overflow-x-auto p-16 pr-48 font-ds-mono text-ds-footnote text-ds-fg-secondary">
        <code>{realcar(texto)}</code>
      </pre>
      <button
        type="button"
        onClick={copiar}
        aria-label={copiado ? 'Código copiado' : 'Copiar código'}
        className="ds-foco absolute top-8 right-8 flex size-32 cursor-pointer items-center justify-center rounded-ds-sm bg-ds-bg-subtle text-ds-fg-muted transition-colors duration-200 hover:bg-ds-hover hover:text-ds-fg"
      >
        <Icon icon={copiado ? TickCircle : Copy} size={16} className={copiado ? 'text-ds-success-fg' : undefined} />
      </button>
      <span aria-live="polite" className="sr-only">
        {copiado ? 'Código copiado' : ''}
      </span>
    </div>
  )
}

type ExemploProps = {
  /** Título do exemplo (vira h3). */
  titulo?: string
  descricao?: ReactNode
  /** Código mostrado embaixo do preview. */
  codigo?: string
  /** `centro` (padrão) centraliza o conteúdo; `livre` deixa o conteúdo ocupar a largura toda. */
  disposicao?: 'centro' | 'livre'
  /** Fundo do preview. */
  fundo?: 'liso' | 'suave'
  className?: string
  children: ReactNode
}

/** Preview emoldurado de um componente, com o código logo abaixo. */
export function Exemplo({ titulo, descricao, codigo, disposicao = 'centro', fundo = 'liso', className, children }: ExemploProps) {
  return (
    <div className="flex flex-col gap-10">
      {titulo && <h3 className="text-ds-headline text-ds-fg">{titulo}</h3>}
      {descricao && <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">{descricao}</p>}
      <div className="overflow-hidden rounded-ds-md border border-ds-border">
        <div
          className={cn(
            'min-w-0 p-24 md:p-32',
            fundo === 'suave' ? 'bg-ds-bg-muted' : 'bg-ds-bg',
            disposicao === 'centro' && 'flex min-h-144 flex-wrap items-center justify-center gap-16',
            className,
          )}
        >
          {children}
        </div>
        {codigo && <Codigo codigo={codigo} className="border-t border-ds-border" />}
      </div>
    </div>
  )
}

/** Grade de variantes ou estados: cada célula mostra a peça e o nome embaixo. */
export function Variantes({ colunas = 4, children }: { colunas?: 2 | 3 | 4 | 5 | 6; children: ReactNode }) {
  const grade = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  }[colunas]
  return <div className={cn('grid gap-px overflow-hidden rounded-ds-md border border-ds-border bg-ds-bg', grade)}>{children}</div>
}

export function Variante({ rotulo, className, children }: { rotulo: string; className?: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col items-center justify-between gap-16 bg-ds-bg p-20 outline outline-ds-border">
      <div className={cn('flex min-h-48 w-full flex-1 items-center justify-center', className)}>{children}</div>
      <span className="font-ds-mono text-ds-caption1 text-ds-fg-subtle">{rotulo}</span>
    </div>
  )
}

/** Tabela de props: Prop, Tipo, Padrão e Descrição. */
export function Props({ titulo, linhas }: { titulo?: string; linhas: PropDoc[] }) {
  return (
    <div className="flex flex-col gap-10">
      {titulo && <h3 className="font-ds-mono text-ds-subheadline text-ds-fg">{titulo}</h3>}
      <div className="overflow-x-auto rounded-ds-md border border-ds-border">
        <table className="w-full min-w-ds-prosa border-collapse text-left text-ds-footnote">
          <thead className="bg-ds-bg-subtle text-ds-fg-muted">
            <tr>
              {['Prop', 'Tipo', 'Padrão', 'Descrição'].map((coluna) => (
                <th key={coluna} scope="col" className="px-16 py-10 font-medium">
                  {coluna}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((linha) => (
              <tr key={linha.nome} className="border-t border-ds-border align-top">
                <th scope="row" className="px-16 py-10 font-ds-mono font-normal whitespace-nowrap text-ds-fg">
                  {linha.nome}
                  {linha.obrigatoria && <span className="text-ds-danger-fg" aria-label="obrigatória">*</span>}
                </th>
                <td className="px-16 py-10 font-ds-mono text-ds-brand-fg">{linha.tipo}</td>
                <td className="px-16 py-10 font-ds-mono whitespace-nowrap text-ds-fg-muted">{linha.padrao ?? '–'}</td>
                <td className="px-16 py-10 text-ds-fg-secondary">{linha.descricao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/** Lista de regras de uso: o que fazer e o que evitar. */
export function Regras({ pode, naoPode }: { pode: string[]; naoPode: string[] }) {
  const coluna = (titulo: string, itens: string[], tom: string, marca: string) => (
    <div className={cn('flex flex-col gap-10 rounded-ds-md border p-20', tom)}>
      <p className="text-ds-headline">{titulo}</p>
      <ul role="list" className="flex flex-col gap-6 text-ds-subheadline">
        {itens.map((item) => (
          <li key={item} className="flex gap-8">
            <span aria-hidden="true">{marca}</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div className="grid gap-16 md:grid-cols-2">
      {coluna('Pode', pode, 'border-ds-success-border bg-ds-success-bg text-ds-success-fg', '✓')}
      {coluna('Não pode', naoPode, 'border-ds-danger-border bg-ds-danger-bg text-ds-danger-fg', '✕')}
    </div>
  )
}

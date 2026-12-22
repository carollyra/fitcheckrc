import { Copy, TickCircle } from 'iconsax-react'
import { useMemo, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { useCopiar } from './copiar'
import { Icon } from './Icon'

export type CodeLang = 'tsx' | 'css' | 'json' | 'bash'

type Papel = 'comentario' | 'texto' | 'tag' | 'palavra' | 'atributo' | 'numero'
type Pedaco = { papel?: Papel; texto: string }

/** O realce usa só as cores de texto de status e de link, então acompanha o tema sem regra própria. */
const cores: Record<Papel, string> = {
  comentario: 'text-ds-subtle',
  texto: 'text-ds-sucesso-texto',
  tag: 'text-ds-link',
  palavra: 'text-ds-erro-texto',
  atributo: 'text-ds-info-texto',
  numero: 'text-ds-alerta-texto',
}

const TEXTO = '"(?:[^"\\\\\\n]|\\\\.)*"|\'(?:[^\'\\\\\\n]|\\\\.)*\''
const NUMERO = '\\b\\d+(?:\\.\\d+)?'

/** Cada linguagem é uma lista de regras na ordem de prioridade: a primeira que casar numa posição vence. */
const regras: Record<CodeLang, [Papel, string][]> = {
  tsx: [
    ['comentario', '\\/\\/[^\\n]*|\\{?\\/\\*[\\s\\S]*?\\*\\/\\}?'],
    ['texto', `${TEXTO}|\`[^\`]*\``],
    ['tag', '<\\/?[A-Za-z][\\w.]*|\\/?>'],
    [
      'palavra',
      '\\b(?:import|from|export|default|function|return|const|let|type|interface|extends|if|else|new|as|async|await|true|false|null|undefined)\\b',
    ],
    ['atributo', '\\b[a-zA-Z][\\w-]*(?==)'],
    ['numero', `${NUMERO}\\b`],
  ],
  css: [
    ['comentario', '\\/\\*[\\s\\S]*?\\*\\/'],
    ['texto', TEXTO],
    ['palavra', '@[\\w-]+|!important'],
    ['atributo', '--[\\w-]+|[a-z-]+(?=\\s*:[^:])'],
    ['tag', '[.#][a-zA-Z_][\\w-]*|::?[a-z-]+|\\b[a-z][\\w-]*(?=\\()'],
    ['numero', `${NUMERO}(?:px|rem|em|ms|s|deg|vh|vw|fr|%)?`],
  ],
  json: [
    ['atributo', '"(?:[^"\\\\\\n]|\\\\.)*"(?=\\s*:)'],
    ['texto', '"(?:[^"\\\\\\n]|\\\\.)*"'],
    ['palavra', '\\b(?:true|false|null)\\b'],
    ['numero', `-?${NUMERO}(?:[eE][+-]?\\d+)?\\b`],
  ],
  bash: [
    ['comentario', '(?:^|(?<=\\s))#[^\\n]*'],
    ['texto', TEXTO],
    ['atributo', '\\$\\{[^}\\n]*\\}|\\$\\w+'],
    ['palavra', '\\b(?:if|then|else|fi|for|in|do|done|while|case|esac|function|export|sudo)\\b'],
    ['numero', '(?<=\\s)--?[a-zA-Z][\\w-]*'],
    ['tag', '(?<=^[ \\t]*)[\\w./@-]+'],
  ],
}

const expressoes = Object.fromEntries(
  Object.entries(regras).map(([linguagem, lista]) => [linguagem, new RegExp(lista.map(([, fonte]) => `(${fonte})`).join('|'), 'gm')]),
) as Record<CodeLang, RegExp>

/** Separa o código em linhas de pedaços, cada pedaço com o seu papel (ou nenhum, para texto comum). */
function realcar(codigo: string, linguagem: CodeLang | undefined): Pedaco[][] {
  const pedacos: Pedaco[] = []
  if (linguagem) {
    let ultimo = 0
    for (const achado of codigo.matchAll(expressoes[linguagem])) {
      const inicio = achado.index ?? 0
      if (achado[0] === '') continue
      if (inicio > ultimo) pedacos.push({ texto: codigo.slice(ultimo, inicio) })
      const grupo = achado.slice(1).findIndex((valor) => valor !== undefined)
      pedacos.push({ papel: regras[linguagem][grupo][0], texto: achado[0] })
      ultimo = inicio + achado[0].length
    }
    if (ultimo < codigo.length) pedacos.push({ texto: codigo.slice(ultimo) })
  } else {
    pedacos.push({ texto: codigo })
  }

  // Um pedaço pode atravessar linhas (comentário de bloco, texto com crase): ele é repartido e mantém o papel.
  const linhas: Pedaco[][] = [[]]
  for (const pedaco of pedacos) {
    pedaco.texto.split('\n').forEach((parte, indice) => {
      if (indice > 0) linhas.push([])
      if (parte) linhas[linhas.length - 1].push({ papel: pedaco.papel, texto: parte })
    })
  }
  return linhas
}

const pintar = (linha: Pedaco[]): ReactNode[] =>
  linha.map((pedaco, indice) =>
    pedaco.papel ? (
      <span key={indice} className={cores[pedaco.papel]}>
        {pedaco.texto}
      </span>
    ) : (
      pedaco.texto
    ),
  )

const nomes: Record<CodeLang, string> = { tsx: 'TSX', css: 'CSS', json: 'JSON', bash: 'Bash' }

export type CodeProps = {
  /** O código. Espaços e linhas em branco no começo e no fim são descartados. */
  code: string
  /** Linguagem do realce. No bloco o padrão é `tsx`; em linha, sem `lang`, o trecho sai sem realce. */
  lang?: CodeLang
  /** Trecho curto dentro de uma frase, em vez de bloco. */
  inline?: boolean
  showLineNumbers?: boolean
  /** Linhas com fundo de destaque, contadas a partir de 1. */
  highlightLines?: number[]
  /** Botão de copiar o código todo. */
  copyable?: boolean
  /** Nome do arquivo, numa faixa acima do código. */
  filename?: string
  /** Quebra as linhas longas em vez de rolar para o lado. */
  wrap?: boolean
  /** Nome da região para leitores de tela. Por padrão, o nome do arquivo ou a linguagem. */
  'aria-label'?: string
  className?: string
}

/** Código com realce de sintaxe próprio, em linha ou em bloco. */
export function Code({
  code,
  lang,
  inline = false,
  showLineNumbers = false,
  highlightLines,
  copyable = false,
  filename,
  wrap = false,
  'aria-label': rotulo,
  className,
}: CodeProps) {
  const texto = code.trim()
  const linguagem = inline ? lang : (lang ?? 'tsx')
  const linhas = useMemo(() => realcar(texto, linguagem), [texto, linguagem])
  const { estado, copiar } = useCopiar()
  const copiado = estado === 'copiado'

  if (inline) {
    return (
      <code className={cn('rounded-ds-xs bg-ds-recessed px-4 py-2 text-ds-strong wrap-anywhere [font-family:ui-monospace,monospace]', className)}>
        {linhas.flatMap((linha, indice) => (indice > 0 ? [' ', ...pintar(linha)] : pintar(linha)))}
      </code>
    )
  }

  const destacadas = new Set(highlightLines)
  const casas = String(linhas.length).length

  const botao = copyable && (
    <button
      type="button"
      onClick={() => copiar(texto)}
      aria-label="Copiar código"
      className={cn(
        'ds-foco flex size-32 shrink-0 cursor-pointer items-center justify-center rounded-ds-sm text-ds-subtle transition-colors duration-200 ease-ds hover:bg-ds-hover hover:text-ds-strong',
        !filename && 'absolute top-6 right-6 bg-ds-tint',
      )}
    >
      <Icon icon={copiado ? TickCircle : Copy} size={16} className={copiado ? 'text-ds-sucesso-texto' : undefined} />
    </button>
  )

  return (
    <div className={cn('relative w-full min-w-0 overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-tint', className)}>
      {filename && (
        <div className="flex min-h-44 items-center justify-between gap-12 border-b border-ds-hairline py-6 pr-6 pl-16">
          <span className="min-w-0 truncate text-ds-pequeno font-medium text-ds-default [font-family:ui-monospace,monospace]">{filename}</span>
          {botao}
        </div>
      )}

      <pre
        role="group"
        aria-label={rotulo ?? filename ?? `Código em ${nomes[linguagem ?? 'tsx']}`}
        // Região que rola precisa ser alcançável pelo teclado, para as setas moverem a rolagem.
        tabIndex={wrap ? undefined : 0}
        className={cn(
          'ds-foco py-12 text-ds-legenda text-ds-default outline-offset-[-2px] [font-family:ui-monospace,monospace]',
          wrap ? 'overflow-x-hidden' : 'overflow-x-auto',
        )}
      >
        <code className={cn('block min-w-full [font-family:inherit]', wrap ? 'w-full' : 'w-max')}>
          {linhas.map((linha, indice) => {
            const destacada = destacadas.has(indice + 1)
            return (
              <span
                key={indice}
                data-code-linha={destacada ? 'destacada' : undefined}
                className={cn('flex border-l-2 pr-16 pl-14', destacada ? 'border-ds-alerta bg-ds-alerta-tint' : 'border-transparent', copyable && !filename && indice === 0 && 'pr-48')}
              >
                {showLineNumbers && (
                  <span aria-hidden="true" className="mr-16 shrink-0 text-right text-ds-inactive select-none" style={{ minWidth: `${casas}ch` }}>
                    {indice + 1}
                  </span>
                )}
                <span className={cn('min-h-[1lh] min-w-0 flex-1', wrap ? 'wrap-anywhere whitespace-pre-wrap' : 'whitespace-pre')}>{pintar(linha)}</span>
              </span>
            )
          })}
        </code>
      </pre>

      {!filename && botao}

      {copyable && (
        <span role="status" className="sr-only">
          {copiado ? 'Código copiado' : estado === 'falhou' ? 'Não foi possível copiar' : ''}
        </span>
      )}
    </div>
  )
}

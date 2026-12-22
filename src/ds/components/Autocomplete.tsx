import { useCallback, useId, useMemo, useState, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Flutuante, medidasDaLista, semAcento } from './flutuante'
import { Input, type InputProps } from './Input'

export type AutocompleteProps = Omit<InputProps, 'value' | 'defaultValue' | 'onChange' | 'onSelect' | 'role' | 'ref'> & {
  /** Sugestões para o texto digitado. O valor do campo pode ser qualquer texto, mesmo fora desta lista. */
  suggestions: string[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Chamado quando a pessoa aceita uma sugestão da lista. */
  onSelect?: (suggestion: string) => void
  /**
   * Como filtrar as sugestões pelo texto. `true` (padrão) procura o trecho sem acento nem caixa;
   * `false` mostra a lista como veio, para sugestões já filtradas no servidor; ou uma função própria.
   */
  filter?: boolean | ((suggestion: string, query: string) => boolean)
  /** Deixa em negrito o trecho da sugestão que bate com o texto digitado. */
  highlight?: boolean
  /** Mostra o indicador no campo e a linha de carregando na lista. */
  loading?: boolean
  loadingText?: ReactNode
  /** Mensagem quando não há sugestão. Sem ela, a lista simplesmente não abre. */
  emptyText?: ReactNode
  /** Quantos caracteres digitar antes de sugerir. */
  minChars?: number
  /** Máximo de sugestões mostradas. */
  maxSuggestions?: number
}

/** Separa a sugestão em antes, trecho digitado e depois. Sem trecho em comum, devolve o texto inteiro em `antes`. */
function partir(sugestao: string, consulta: string) {
  const termo = semAcento(consulta.trim())
  const inicio = termo ? semAcento(sugestao).indexOf(termo) : -1
  if (inicio < 0) return { antes: sugestao, trecho: '', depois: '' }
  return { antes: sugestao.slice(0, inicio), trecho: sugestao.slice(inicio, inicio + termo.length), depois: sugestao.slice(inicio + termo.length) }
}

/**
 * Campo de texto livre com sugestões. Diferente do Combobox, o valor é o que a pessoa digitou:
 * aceitar uma sugestão só preenche o campo. O foco nunca sai do input.
 */
export function Autocomplete({
  suggestions,
  value,
  defaultValue = '',
  onValueChange,
  onSelect,
  filter = true,
  highlight = false,
  loading = false,
  loadingText = 'Buscando sugestões',
  emptyText,
  minChars = 1,
  maxSuggestions = 8,
  size = 'base',
  disabled = false,
  id: idExterno,
  onKeyDown,
  onFocus,
  onBlur,
  ...resto
}: AutocompleteProps) {
  const idGerado = useId()
  const id = idExterno ?? idGerado
  const idLista = `${id}-lista`
  const [ancora, setAncora] = useState<HTMLElement | null>(null)
  const [interno, setInterno] = useState(defaultValue)
  const [focado, setFocado] = useState(false)
  /* Depois de aceitar uma sugestão ou apertar Esc, a lista fica fechada até a pessoa digitar de novo. */
  const [dispensado, setDispensado] = useState(true)
  const [ativo, setAtivo] = useState(-1)

  const texto = value ?? interno
  const ligar = useCallback((no: HTMLInputElement | null) => setAncora(no?.parentElement ?? null), [])

  const visiveis = useMemo(() => {
    const consulta = texto.trim()
    const passa =
      filter === false
        ? () => true
        : filter === true
          ? (sugestao: string) => semAcento(sugestao).includes(semAcento(consulta))
          : (sugestao: string) => filter(sugestao, consulta)
    return suggestions.filter(passa).slice(0, maxSuggestions)
  }, [suggestions, texto, filter, maxSuggestions])

  const temTexto = texto.trim().length >= minChars
  const aberto = !disabled && focado && !dispensado && temTexto && (loading || visiveis.length > 0 || Boolean(emptyText))
  const indiceAtivo = ativo < visiveis.length ? ativo : -1

  const mudar = (novo: string) => {
    setInterno(novo)
    onValueChange?.(novo)
  }

  const aceitar = (sugestao: string) => {
    mudar(sugestao)
    onSelect?.(sugestao)
    setDispensado(true)
    setAtivo(-1)
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(evento)
    if (evento.defaultPrevented) return
    const { key } = evento
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      if (!aberto) {
        if (!temTexto) return
        evento.preventDefault()
        setDispensado(false)
        return
      }
      evento.preventDefault()
      const total = visiveis.length
      if (total === 0) return
      // Passar da última volta ao texto digitado (nenhuma sugestão ativa), e dali à primeira.
      const proximo = key === 'ArrowDown' ? indiceAtivo + 1 : indiceAtivo - 1
      setAtivo(proximo >= total ? -1 : proximo < -1 ? total - 1 : proximo)
    } else if (key === 'Enter') {
      if (!aberto || indiceAtivo < 0) return
      evento.preventDefault()
      aceitar(visiveis[indiceAtivo])
    } else if (key === 'Escape') {
      if (!aberto) return
      evento.preventDefault()
      evento.stopPropagation()
      setDispensado(true)
      setAtivo(-1)
    }
  }

  const aoFocar = (evento: FocusEvent<HTMLInputElement>) => {
    onFocus?.(evento)
    setFocado(true)
  }

  const aoSair = (evento: FocusEvent<HTMLInputElement>) => {
    onBlur?.(evento)
    setFocado(false)
    setDispensado(true)
    setAtivo(-1)
  }

  const quantos = `${visiveis.length} ${visiveis.length === 1 ? 'sugestão' : 'sugestões'}`
  const aviso = !aberto ? '' : loading ? 'Buscando sugestões' : visiveis.length === 0 ? 'Nenhuma sugestão' : quantos

  return (
    <>
      <Input
        {...resto}
        ref={ligar}
        id={id}
        size={size}
        disabled={disabled}
        loading={loading}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={aberto}
        aria-controls={idLista}
        aria-activedescendant={aberto && indiceAtivo >= 0 ? `${id}-opcao-${indiceAtivo}` : undefined}
        autoComplete="off"
        value={texto}
        onChange={(evento) => {
          mudar(evento.target.value)
          setDispensado(false)
          setAtivo(-1)
        }}
        onKeyDown={aoTeclar}
        onFocus={aoFocar}
        onBlur={aoSair}
      />
      <span role="status" className="sr-only">
        {aviso}
      </span>
      <Flutuante
        open={aberto}
        anchor={ancora}
        matchWidth
        maxHeight={320}
        // Segurar o mousedown mantém o foco no campo enquanto a pessoa clica na lista.
        onMouseDown={(evento) => evento.preventDefault()}
        className="flex flex-col overflow-hidden"
      >
        {visiveis.length > 0 ? (
          <div
            id={idLista}
            role="listbox"
            data-rolagem=""
            aria-label="Sugestões"
            aria-busy={loading || undefined}
            className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-4"
          >
            {visiveis.map((sugestao, indice) => {
              const { antes, trecho, depois } = highlight ? partir(sugestao, texto) : { antes: sugestao, trecho: '', depois: '' }
              return (
                <div
                  key={sugestao}
                  id={`${id}-opcao-${indice}`}
                  role="option"
                  aria-selected={indice === indiceAtivo}
                  onPointerMove={() => indiceAtivo !== indice && setAtivo(indice)}
                  onClick={() => aceitar(sugestao)}
                  className={cn(
                    'flex shrink-0 cursor-pointer items-center rounded-ds-sm transition-colors duration-100 ease-ds',
                    medidasDaLista[size].opcao,
                    indice === indiceAtivo && 'bg-ds-hover',
                  )}
                >
                  <span className={cn('min-w-0 truncate', highlight && trecho && 'text-ds-subtle')}>
                    {antes}
                    {trecho && <span className="font-semibold text-ds-strong">{trecho}</span>}
                    {depois}
                  </span>
                </div>
              )
            })}
          </div>
        ) : (
          <div id={idLista} className="px-12 py-16 text-center text-ds-legenda text-ds-subtle">
            {loading ? loadingText : emptyText}
          </div>
        )}
      </Flutuante>
    </>
  )
}

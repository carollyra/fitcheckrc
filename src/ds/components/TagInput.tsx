import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRef, useState, type ClipboardEvent, type KeyboardEvent, type Ref } from 'react'
import { cn } from '../../lib/cn'
import { duracao, molaBrincalhona, transicao } from '../tokens/motion'
import { ChipDeCampo } from './campoChip'
import {
  CampoDoControle,
  caixaBase,
  caixaDesabilitada,
  caixaErro,
  caixaNormal,
  caixaSomenteLeitura,
  useAvisoSemRotulo,
  useCampoDoControle,
  type ControlSize,
  type FieldControlProps,
} from './Field'

export type TagInputSize = ControlSize

/** Textos lidos por leitores de tela. Troque para traduzir ou para dar o nome certo ao que a tag representa. */
export type TagInputLabels = {
  /** Nome da lista de tags. */
  list: string
  /** Nome do botão de remover de cada tag. */
  remove: (tag: string) => string
  /** Anúncio depois de criar uma tag. */
  added: (tag: string) => string
  /** Anúncio depois de remover uma tag. */
  removed: (tag: string) => string
  /** Anúncio quando a tag digitada já existe. */
  duplicate: (tag: string) => string
  /** Anúncio quando o limite de tags é atingido. */
  limit: (max: number) => string
}

const rotulosPadrao: TagInputLabels = {
  list: 'Tags',
  remove: (tag) => `Remover ${tag}`,
  added: (tag) => `${tag} adicionada`,
  removed: (tag) => `${tag} removida`,
  duplicate: (tag) => `${tag} já está na lista`,
  limit: (max) => `Limite de ${max} tags atingido`,
}

const tamanhos: Record<TagInputSize, { caixa: string; campo: string }> = {
  xs: { caixa: 'min-h-28 gap-4 rounded-ds-xs px-4 py-px text-ds-pequeno', campo: 'h-24' },
  sm: { caixa: 'min-h-32 gap-4 rounded-ds-sm px-6 py-[3px] text-ds-legenda', campo: 'h-24' },
  base: { caixa: 'min-h-40 gap-6 rounded-ds-sm px-8 py-[7px] text-ds-legenda', campo: 'h-24' },
  lg: { caixa: 'min-h-48 gap-6 rounded-ds-md px-10 py-[9px] text-ds-corpo', campo: 'h-28' },
}

const SEPARADORES = /[,;\n\r\t]+/
const chave = (tag: string) => tag.trim().toLocaleLowerCase('pt-BR')

type ControleProps = {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Número máximo de tags. Ao atingir, o campo para de aceitar texto. */
  max?: number
  placeholder?: string
  /** Mostra as tags sem permitir criar nem remover. */
  readOnly?: boolean
  disabled?: boolean
  required?: boolean
  size?: TagInputSize
  /** Rótulos acessíveis. Passe só os que quiser trocar. */
  labels?: Partial<TagInputLabels>
  /** Com `name`, cada tag entra no envio do formulário por um input escondido. */
  name?: string
  id?: string
  'aria-label'?: string
  ref?: Ref<HTMLInputElement>
}

export type TagInputProps = ControleProps & FieldControlProps & { className?: string }

function Controle({
  value,
  defaultValue = [],
  onValueChange,
  max,
  placeholder,
  readOnly = false,
  disabled: desabilitadoProprio = false,
  required: obrigatorioProprio,
  size = 'base',
  labels,
  name,
  id: idExterno,
  'aria-label': rotuloAcessivel,
  ref,
}: ControleProps) {
  const reduzir = useReducedMotion()
  const campoDoField = useCampoDoControle()
  const id = idExterno ?? campoDoField.id
  const disabled = desabilitadoProprio || campoDoField.disabled
  const required = obrigatorioProprio ?? campoDoField.required
  useAvisoSemRotulo('TagInput', campoDoField.comRotulo || Boolean(rotuloAcessivel))
  const rotulos = { ...rotulosPadrao, ...labels }
  const caixa = useRef<HTMLDivElement>(null)
  const [internas, setInternas] = useState(defaultValue)
  const [texto, setTexto] = useState('')
  const [aviso, setAviso] = useState('')

  const tags = value ?? internas
  const medida = tamanhos[size]
  const invalido = campoDoField.invalido
  const mensagem = campoDoField.descritoPor
  const cheio = max !== undefined && tags.length >= max
  const parado = readOnly || disabled

  const campo = () => caixa.current?.querySelector<HTMLInputElement>('[data-campo]')
  const botoes = () => Array.from(caixa.current?.querySelectorAll<HTMLButtonElement>('li button') ?? [])

  const emitir = (novas: string[]) => {
    setInternas(novas)
    onValueChange?.(novas)
  }

  /** Cria as tags que ainda não existem, respeitando o limite. Devolve `true` se o texto digitado pode ser limpo. */
  const adicionar = (brutas: string[]) => {
    const novas = [...tags]
    let ultimoAviso = ''
    for (const bruta of brutas) {
      const tag = bruta.trim()
      if (!tag) continue
      if (novas.some((existente) => chave(existente) === chave(tag))) {
        ultimoAviso = rotulos.duplicate(tag)
        continue
      }
      if (max !== undefined && novas.length >= max) {
        ultimoAviso = rotulos.limit(max)
        break
      }
      novas.push(tag)
      ultimoAviso = max !== undefined && novas.length >= max ? `${rotulos.added(tag)}. ${rotulos.limit(max)}` : rotulos.added(tag)
    }
    if (ultimoAviso) setAviso(ultimoAviso)
    if (novas.length !== tags.length) emitir(novas)
  }

  const confirmar = () => {
    if (!texto.trim()) return
    adicionar([texto])
    setTexto('')
  }

  const remover = (indice: number) => {
    setAviso(rotulos.removed(tags[indice]))
    emitir(tags.filter((_, i) => i !== indice))
  }

  const aoTeclar = (evento: KeyboardEvent<HTMLInputElement>) => {
    if (parado || evento.nativeEvent.isComposing) return
    const { key } = evento
    if (key === 'Enter' || key === ',' || (key === 'Tab' && !evento.shiftKey)) {
      // Com o campo vazio, Enter envia o formulário e Tab segue adiante, como em qualquer input.
      if (!texto.trim()) {
        if (key === ',') evento.preventDefault()
        return
      }
      evento.preventDefault()
      confirmar()
    } else if (key === 'Backspace' && texto === '' && tags.length > 0) {
      evento.preventDefault()
      remover(tags.length - 1)
    } else if (key === 'ArrowLeft' && evento.currentTarget.selectionStart === 0 && evento.currentTarget.selectionEnd === 0) {
      const ultimo = botoes().at(-1)
      if (!ultimo) return
      evento.preventDefault()
      ultimo.focus()
    }
  }

  const aoColar = (evento: ClipboardEvent<HTMLInputElement>) => {
    if (parado) return
    const colado = evento.clipboardData.getData('text')
    if (!SEPARADORES.test(colado)) return
    evento.preventDefault()
    adicionar(`${texto}${colado}`.split(SEPARADORES))
    setTexto('')
  }

  /* Com o foco num chip: setas passeiam, Backspace e Delete removem e o foco vai para o vizinho. */
  const aoTeclarNoChip = (evento: KeyboardEvent<HTMLButtonElement>, indice: number) => {
    const lista = botoes()
    const { key } = evento
    if (key === 'ArrowLeft') {
      evento.preventDefault()
      lista[Math.max(indice - 1, 0)]?.focus()
    } else if (key === 'ArrowRight') {
      evento.preventDefault()
      if (indice + 1 < lista.length) lista[indice + 1].focus()
      else campo()?.focus()
    } else if (key === 'Backspace' || key === 'Delete') {
      evento.preventDefault()
      const vizinho = lista[indice - 1] ?? campo()
      remover(indice)
      vizinho?.focus()
    }
  }

  return (
    <>
      <div
        ref={caixa}
        // Clicar na folga da caixa leva o foco ao campo de texto.
        onMouseDown={(evento) => {
          if (disabled || (evento.target as HTMLElement).closest('input, button')) return
          evento.preventDefault()
          campo()?.focus()
        }}
        className={cn(
          caixaBase,
          'flex-wrap items-center',
          medida.caixa,
          disabled ? caixaDesabilitada : invalido ? caixaErro : readOnly ? caixaSomenteLeitura : caixaNormal,
        )}
      >
        <ul aria-label={rotulos.list} className="contents">
          <AnimatePresence initial={false}>
            {tags.map((tag, indice) => (
              <motion.li
                key={chave(tag)}
                initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: transicao(duracao.instante) }}
                transition={reduzir ? transicao(duracao.instante) : molaBrincalhona}
                className="inline-flex max-w-full min-w-0"
              >
                <ChipDeCampo
                  large={size === 'lg'}
                  disabled={disabled}
                  tabIndex={-1}
                  removeLabel={rotulos.remove(tag)}
                  onRemove={
                    readOnly
                      ? undefined
                      : () => {
                          remover(indice)
                          campo()?.focus()
                        }
                  }
                  onKeyDown={(evento) => aoTeclarNoChip(evento, indice)}
                >
                  {tag}
                </ChipDeCampo>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <input
          ref={ref}
          id={id}
          data-campo=""
          type="text"
          value={texto}
          placeholder={tags.length === 0 ? placeholder : undefined}
          disabled={disabled}
          readOnly={readOnly || cheio}
          autoComplete="off"
          enterKeyHint="done"
          aria-label={campoDoField.comRotulo ? undefined : rotuloAcessivel}
          aria-invalid={invalido || undefined}
          aria-required={required || undefined}
          aria-describedby={mensagem}
          onChange={(evento) => {
            const novo = evento.target.value
            // Teclados de celular nem sempre mandam a tecla da vírgula: o texto com separador também confirma.
            if (SEPARADORES.test(novo)) {
              adicionar(novo.split(SEPARADORES))
              setTexto('')
            } else setTexto(novo)
          }}
          onKeyDown={aoTeclar}
          onPaste={aoColar}
          onBlur={confirmar}
          className={cn(
            'min-w-64 flex-1 bg-transparent px-4 outline-none placeholder:text-ds-subtle disabled:cursor-not-allowed disabled:placeholder:text-ds-placeholder',
            medida.campo,
          )}
        />
        {max !== undefined && (
          <span aria-hidden="true" className={cn('shrink-0 px-4 text-ds-pequeno', disabled ? 'text-ds-placeholder' : 'text-ds-subtle')}>
            {tags.length}/{max}
          </span>
        )}
      </div>
      {name && tags.map((tag) => <input key={chave(tag)} type="hidden" name={name} value={tag} />)}
      <span role="status" className="sr-only">
        {aviso}
      </span>
    </>
  )
}

/**
 * Campo que transforma texto em tags. Enter, vírgula ou Tab confirmam; colar uma lista cria várias de uma vez;
 * repetidas são ignoradas; sair do campo confirma o que ficou digitado.
 */
export function TagInput({ label, description, error, labelTooltip, optional, className, ...controle }: TagInputProps) {
  return (
    <CampoDoControle
      id={controle.id}
      label={label}
      description={description}
      error={error}
      labelTooltip={labelTooltip}
      optional={optional}
      required={controle.required}
      disabled={controle.disabled}
      className={className}
    >
      <Controle {...controle} />
    </CampoDoControle>
  )
}

import { TickCircle } from 'iconsax-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { curva, duracao, molaSuave } from '../tokens/motion'
import { Button } from './Button'

export type DiffMode = 'lado-a-lado' | 'empilhado' | 'inline'
export type DiffTone = 'destaque' | 'success'

type Tipo = 'igual' | 'removido' | 'adicionado'
type Trecho = { tipo: Tipo; palavras: string[]; /** Posição da primeira palavra entre as do mesmo tipo, para a sequência da animação. */ ordem: number }

const tons: Record<DiffTone, string> = {
  destaque: 'ds-marca-texto text-ds-strong',
  success: 'rounded-ds-xs bg-ds-sucesso-tint text-ds-sucesso-texto',
}

/** Diff de palavras pela maior subsequência comum: o bastante para uma linha de currículo. */
function compararPalavras(antes: string, depois: string): Trecho[] {
  const a = antes.split(/\s+/).filter(Boolean)
  const b = depois.split(/\s+/).filter(Boolean)

  const tabela = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      tabela[i][j] = a[i] === b[j] ? tabela[i + 1][j + 1] + 1 : Math.max(tabela[i + 1][j], tabela[i][j + 1])
    }
  }

  const trechos: Trecho[] = []
  const contagem: Record<Tipo, number> = { igual: 0, removido: 0, adicionado: 0 }
  const juntar = (tipo: Tipo, palavra: string) => {
    const ultimo = trechos[trechos.length - 1]
    if (ultimo?.tipo === tipo) ultimo.palavras.push(palavra)
    else trechos.push({ tipo, palavras: [palavra], ordem: contagem[tipo] })
    contagem[tipo]++
  }

  let i = 0
  let j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      juntar('igual', a[i])
      i++
      j++
    } else if (i < a.length && (j === b.length || tabela[i + 1][j] >= tabela[i][j + 1])) {
      juntar('removido', a[i++])
    } else {
      juntar('adicionado', b[j++])
    }
  }
  return trechos
}

export type DiffTextoProps = {
  /** Linha original do currículo. */
  before: string
  /** Linha sugerida. */
  after: string
  mode?: DiffMode
  /** Realce das palavras novas: o marca-texto mostarda, de trecho reescrito, ou verde. */
  tone?: DiffTone
  /** O risco se desenha sobre o que sai e as palavras novas entram em sequência. */
  animated?: boolean
  /** Mostra só o que mudou: os trechos iguais mais longos encolhem para reticências, com duas palavras de contexto de cada lado. */
  onlyChanges?: boolean
  /** Faixa no topo com o número de palavras que saem e que entram. */
  showCount?: boolean
  /** Rótulos dos painéis nos modos `lado-a-lado` e `empilhado`. */
  labels?: { before: string; after: string }
  /** Com `onAccept` ou `onReject` o rodapé de ações aparece. */
  onAccept?: () => void
  onReject?: () => void
  acceptLabel?: string
  rejectLabel?: string
  /** Nome do grupo para leitores de tela. */
  'aria-label'?: string
  className?: string
}

/** Palavras de contexto mantidas de cada lado de um trecho igual, no modo `onlyChanges`. */
const CONTEXTO = 2
const palavras = (quantas: number, uma: string, varias: string) => `${quantas} ${quantas === 1 ? uma : varias}`

/** Antes e depois de uma linha do currículo, com as palavras que saem riscadas e as que entram realçadas. */
export function DiffTexto({
  before,
  after,
  mode = 'lado-a-lado',
  tone = 'destaque',
  animated = false,
  onlyChanges = false,
  showCount = false,
  labels = { before: 'Antes', after: 'Depois' },
  onAccept,
  onReject,
  acceptLabel = 'Aceitar',
  rejectLabel = 'Recusar',
  'aria-label': rotuloDoGrupo = 'Alteração sugerida',
  className,
}: DiffTextoProps) {
  const reduzir = useReducedMotion()
  const trechos = useMemo(() => compararPalavras(before, after), [before, after])
  const animar = animated && !reduzir
  const removidas = trechos.reduce((soma, trecho) => soma + (trecho.tipo === 'removido' ? trecho.palavras.length : 0), 0)
  const adicionadas = trechos.reduce((soma, trecho) => soma + (trecho.tipo === 'adicionado' ? trecho.palavras.length : 0), 0)
  // As palavras novas só começam a entrar depois que o risco terminou de passar.
  const esperaDasNovas = removidas > 0 ? Math.min(removidas * 0.05, 0.4) + 0.3 : 0

  const desenhar = (mostrar: Tipo[]) =>
    trechos
      .filter((trecho) => mostrar.includes(trecho.tipo))
      .map((trecho, indice, visiveis) => {
        const chave = `${trecho.tipo}-${indice}`
        if (trecho.tipo === 'igual') {
          if (!onlyChanges || trecho.palavras.length <= CONTEXTO * 2 + 1) return <span key={chave}>{trecho.palavras.join(' ')} </span>
          // Nas pontas não há mudança vizinha de um dos lados, então esse lado não precisa de contexto.
          const inicio = indice === 0 ? [] : trecho.palavras.slice(0, CONTEXTO)
          const fim = indice === visiveis.length - 1 ? [] : trecho.palavras.slice(-CONTEXTO)
          return (
            <span key={chave} data-diff-encolhido>
              {inicio.length > 0 && `${inicio.join(' ')} `}
              <span aria-hidden="true" className="text-ds-inactive">
                …
              </span>
              <span className="sr-only">trecho sem mudança</span> {fim.length > 0 && `${fim.join(' ')} `}
            </span>
          )
        }

        if (trecho.tipo === 'removido') {
          return (
            <span key={chave}>
              <del className="text-ds-subtle no-underline">
                <span className="sr-only">Removido: </span>
                {trecho.palavras.map((palavra, posicao) => (
                  <span key={posicao}>
                    <span className="relative inline-block">
                      {palavra}
                      <motion.span
                        aria-hidden="true"
                        className="absolute -inset-x-2 top-1/2 origin-left rounded-ds-full bg-ds-subtle"
                        style={{ height: 1.5 }}
                        initial={animar ? { scaleX: 0 } : false}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: duracao.media, ease: curva, delay: animar ? (trecho.ordem + posicao) * 0.05 : 0 }}
                      />
                    </span>
                    {posicao < trecho.palavras.length - 1 && ' '}
                  </span>
                ))}
                <span className="sr-only">. </span>
              </del>{' '}
            </span>
          )
        }

        const atraso = esperaDasNovas + trecho.ordem * 0.06
        return (
          <span key={chave}>
            <motion.ins
              className={cn('box-decoration-clone px-4 py-2 font-medium no-underline', tons[tone])}
              initial={animar ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: duracao.rapida, delay: animar ? atraso : 0 }}
            >
              <span className="sr-only">Adicionado: </span>
              {trecho.palavras.map((palavra, posicao) => (
                <span key={posicao}>
                  <motion.span
                    className="inline-block"
                    initial={animar ? { opacity: 0, y: 6 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...molaSuave, delay: animar ? atraso + posicao * 0.06 : 0 }}
                  >
                    {palavra}
                  </motion.span>
                  {posicao < trecho.palavras.length - 1 && ' '}
                </span>
              ))}
              <span className="sr-only">. </span>
            </motion.ins>{' '}
          </span>
        )
      })

  const painel = (rotulo: string, mostrar: Tipo[], depois: boolean) => (
    <div className="flex min-w-0 flex-1 flex-col gap-8 p-16">
      <p className="ds-rotulo flex items-center gap-6">
        <span
          aria-hidden="true"
          className={cn('size-6 shrink-0 rounded-ds-full', depois ? (tone === 'destaque' ? 'bg-ds-mostarda' : 'bg-ds-sucesso') : 'border border-ds-subtle')}
        />
        <span className="min-w-0 truncate">{rotulo}</span>
        {/* Contador de palavras que saem ou entram. */}
        {!showCount && (depois ? adicionadas : removidas) > 0 && (
          <span aria-hidden="true" className="ml-auto shrink-0">
            {depois ? `+${adicionadas}` : `−${removidas}`}
          </span>
        )}
      </p>
      <p className={cn('text-ds-legenda', depois ? 'text-ds-strong' : 'text-ds-default')}>{desenhar(mostrar)}</p>
    </div>
  )

  let miolo: ReactNode
  if (mode === 'inline') {
    miolo = <p className="p-16 text-ds-legenda text-ds-strong">{desenhar(['igual', 'removido', 'adicionado'])}</p>
  } else {
    const ladoALado = mode === 'lado-a-lado'
    miolo = (
      // A troca para colunas segue a largura do próprio componente, não a da janela.
      <div className={cn('flex flex-col', ladoALado && '@min-[480px]:flex-row')}>
        {painel(labels.before, ['igual', 'removido'], false)}
        <div aria-hidden="true" className={cn('ds-line mx-16', ladoALado && '@min-[480px]:hidden')} />
        {ladoALado && <div aria-hidden="true" className="ds-costura-vertical my-16 hidden @min-[480px]:block" />}
        {painel(labels.after, ['igual', 'adicionado'], true)}
      </div>
    )
  }

  return (
    <div
      role="group"
      aria-label={rotuloDoGrupo}
      className={cn('@container w-full overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-base', className)}
    >
      {showCount && (
        <p data-diff-contagem className="flex flex-wrap items-center gap-x-12 gap-y-2 border-b border-ds-hairline bg-ds-tint px-16 py-8 text-ds-pequeno text-ds-subtle">
          {removidas + adicionadas === 0 ? (
            'Nenhuma mudança'
          ) : (
            <>
              <span className="flex items-center gap-6">
                <span aria-hidden="true" className="size-6 shrink-0 rounded-ds-full border border-ds-subtle" />
                {palavras(removidas, 'palavra removida', 'palavras removidas')}
              </span>
              <span className="flex items-center gap-6">
                <span aria-hidden="true" className={cn('size-6 shrink-0 rounded-ds-full', tone === 'destaque' ? 'bg-ds-mostarda' : 'bg-ds-sucesso')} />
                {palavras(adicionadas, 'palavra adicionada', 'palavras adicionadas')}
              </span>
            </>
          )}
        </p>
      )}
      {miolo}
      {(onAccept || onReject) && (
        <div className="flex items-center justify-end gap-8 border-t border-ds-hairline bg-ds-tint px-16 py-10">
          {onReject && (
            <Button variant="ghost" size="sm" onClick={onReject}>
              {rejectLabel}
            </Button>
          )}
          {onAccept && (
            <Button size="sm" leftIcon={TickCircle} onClick={onAccept}>
              {acceptLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

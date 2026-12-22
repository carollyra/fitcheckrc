import { RotateLeft } from 'iconsax-react'
import { useState } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Checkbox } from '../components/Checkbox'
import { DiffTexto } from '../components/DiffTexto'
import { Empty } from '../components/Empty'
import { Meter } from '../components/Meter'
import { Select } from '../components/Select'

export type LinhaDaVersao = {
  /** Identifica a mesma linha em versões diferentes: é por ele que o bloco sabe o que comparar. */
  id: string
  /** Seção do currículo a que a linha pertence, como "Resumo" ou "Experiência". */
  section?: string
  text: string
}

export type VersaoCurriculo = {
  id: string
  /** Nome curto da versão: "v1", "v2". */
  label: string
  /** Nota de aderência da versão, de 0 a 100. */
  score: number
  /** Quando a versão foi salva, já formatado: "12 de mai." */
  date?: string
  lines: LinhaDaVersao[]
}

export type ComparacaoVersoesProps = {
  /** Da mais antiga para a mais nova. */
  versions: VersaoCurriculo[]
  /** Versão do lado esquerdo. Sem ela, a penúltima. */
  defaultLeft?: string
  /** Versão do lado direito. Sem ela, a última. */
  defaultRight?: string
  /** Versão em uso no currículo: nela, o botão de restaurar dá lugar ao selo "Versão atual". Sem ela, a última. */
  currentVersion?: string
  /** Esconde as linhas iguais nas duas versões. */
  onlyChanges?: boolean
  defaultOnlyChanges?: boolean
  onOnlyChangesChange?: (onlyChanges: boolean) => void
  /** Restaura a versão escolhida. Sem ele, os botões não aparecem. */
  onRestore?: (id: string) => void
  /** Id da versão sendo restaurada: o botão dela fica em carregamento e o outro, parado. */
  restoring?: string
  className?: string
}

type Par = { id: string; secao?: string; antes?: string; depois?: string }

/** Junta as linhas das duas versões pelo id, na ordem da versão da direita, com as que saíram no fim. */
function parear(esquerda: VersaoCurriculo, direita: VersaoCurriculo): Par[] {
  const antigas = new Map(esquerda.lines.map((linha) => [linha.id, linha]))
  const pares: Par[] = direita.lines.map((linha) => ({ id: linha.id, secao: linha.section, antes: antigas.get(linha.id)?.text, depois: linha.text }))
  const novas = new Set(direita.lines.map((linha) => linha.id))
  for (const linha of esquerda.lines) if (!novas.has(linha.id)) pares.push({ id: linha.id, secao: linha.section, antes: linha.text })
  return pares
}

const pontos = (quantos: number) => `${Math.abs(quantos)} ${Math.abs(quantos) === 1 ? 'ponto' : 'pontos'}`

/**
 * Duas versões do currículo lado a lado: a nota de cada uma, as linhas que mudaram e a ação de
 * restaurar. A disposição segue a largura do próprio bloco: em telas estreitas, as versões empilham.
 */
export function ComparacaoVersoes({
  versions,
  defaultLeft,
  defaultRight,
  currentVersion,
  onlyChanges,
  defaultOnlyChanges = false,
  onOnlyChangesChange,
  onRestore,
  restoring,
  className,
}: ComparacaoVersoesProps) {
  const ultima = versions[versions.length - 1]
  const penultima = versions[versions.length - 2] ?? ultima
  const [lados, setLados] = useState({ esquerda: defaultLeft ?? penultima?.id, direita: defaultRight ?? ultima?.id })
  const [soMudancasInterno, setSoMudancasInterno] = useState(defaultOnlyChanges)
  const soMudancas = onlyChanges ?? soMudancasInterno

  const esquerda = versions.find((versao) => versao.id === lados.esquerda) ?? penultima
  const direita = versions.find((versao) => versao.id === lados.direita) ?? ultima

  if (!esquerda || !direita || versions.length < 2) {
    return (
      <div className={cn('w-full rounded-ds-lg border border-ds-hairline bg-ds-base', className)}>
        <Empty size="sm" title="Ainda não há o que comparar" description="A comparação aparece quando o currículo tiver pelo menos duas versões salvas." />
      </div>
    )
  }

  const atual = currentVersion ?? ultima.id

  /* Comparar uma versão com ela mesma não mostra nada: escolher a do outro lado troca as duas de lugar. */
  const escolher = (lado: 'esquerda' | 'direita', id: string) =>
    setLados((antes) => {
      const outro = lado === 'esquerda' ? 'direita' : 'esquerda'
      return antes[outro] === id ? { ...antes, [lado]: id, [outro]: antes[lado] } : { ...antes, [lado]: id }
    })

  const alternarSoMudancas = (marcado: boolean) => {
    if (onlyChanges === undefined) setSoMudancasInterno(marcado)
    onOnlyChangesChange?.(marcado)
  }

  const pares = parear(esquerda, direita)
  const mudou = (par: Par) => par.antes !== par.depois
  const alteradas = pares.filter(mudou).length
  const visiveis = soMudancas ? pares.filter(mudou) : pares
  const diferenca = direita.score - esquerda.score
  const opcoes = versions.map((versao) => ({ value: versao.id, label: versao.date ? `${versao.label} · ${versao.date}` : versao.label }))

  const coluna = (lado: 'esquerda' | 'direita', versao: VersaoCurriculo) => (
    <div className="flex min-w-0 flex-1 flex-col gap-12 p-16">
      <Select
        aria-label={lado === 'esquerda' ? 'Versão da esquerda' : 'Versão da direita'}
        size="sm"
        value={versao.id}
        onValueChange={(id) => escolher(lado, id)}
        options={opcoes}
      />
      <Meter value={versao.score} label={`Nota da ${versao.label}`} showValue />
      {versao.id === atual ? (
        <span className="flex h-36 items-center">
          <Badge variant="neutral" dot>
            Versão atual
          </Badge>
        </span>
      ) : (
        onRestore && (
          <span className="flex">
            <Button
              variant="tertiary"
              size="sm"
              leftIcon={RotateLeft}
              loading={restoring === versao.id}
              disabled={restoring !== undefined && restoring !== versao.id}
              onClick={() => onRestore(versao.id)}
              aria-label={`Restaurar esta versão: ${versao.label}`}
            >
              Restaurar esta versão
            </Button>
          </span>
        )
      )}
    </div>
  )

  return (
    <section aria-label="Comparação de versões do currículo" className={cn('@container flex w-full min-w-0 flex-col gap-16 font-ds-sans text-ds-strong', className)}>
      <div className="flex flex-col rounded-ds-lg border border-ds-hairline bg-ds-base @min-[560px]:flex-row">
        {coluna('esquerda', esquerda)}
        <div aria-hidden="true" className="ds-line mx-16 @min-[560px]:hidden" />
        <div aria-hidden="true" className="ds-costura-vertical my-16 hidden @min-[560px]:block" />
        {coluna('direita', direita)}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
        <p aria-live="polite" className="flex flex-wrap items-center gap-8 text-ds-legenda text-ds-default">
          <span>
            {alteradas === 0 ? 'Nenhuma linha mudou' : alteradas === 1 ? '1 linha mudou' : `${alteradas} linhas mudaram`} entre {esquerda.label} e {direita.label}
          </span>
          {diferenca !== 0 && (
            <Badge variant={diferenca > 0 ? 'success' : 'danger'}>
              {diferenca > 0 ? '+' : '−'}
              {pontos(diferenca)}
            </Badge>
          )}
        </p>
        <Checkbox size="sm" label="Só o que mudou" checked={soMudancas} onCheckedChange={alternarSoMudancas} />
      </div>

      {visiveis.length === 0 ? (
        <div className="rounded-ds-lg border border-ds-hairline bg-ds-base">
          <Empty size="sm" variant="no-results" title="As duas versões são iguais" description="Nenhuma linha do currículo mudou entre elas." />
        </div>
      ) : (
        <ol role="list" className="flex flex-col gap-12">
          {visiveis.map((par) => (
            <li key={par.id} className="flex flex-col gap-6">
              {par.secao && <p className="ds-rotulo">{par.secao}</p>}
              {par.antes !== undefined && par.depois !== undefined && mudou(par) ? (
                <DiffTexto
                  before={par.antes}
                  after={par.depois}
                  onlyChanges={soMudancas}
                  labels={{ before: esquerda.label, after: direita.label }}
                  aria-label={`${par.secao ?? 'Linha'}: o que mudou entre ${esquerda.label} e ${direita.label}`}
                />
              ) : (
                <div className="flex flex-col gap-8 rounded-ds-lg border border-ds-hairline bg-ds-base p-16">
                  {mudou(par) && (
                    <span className="flex">
                      {par.antes === undefined ? (
                        <Badge variant="success">Só na {direita.label}</Badge>
                      ) : (
                        <Badge variant="neutral">Só na {esquerda.label}</Badge>
                      )}
                    </span>
                  )}
                  <p className={cn('text-ds-legenda', mudou(par) ? 'text-ds-strong' : 'text-ds-default')}>
                    {!mudou(par) && <span className="sr-only">Igual nas duas versões: </span>}
                    {par.depois ?? par.antes}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

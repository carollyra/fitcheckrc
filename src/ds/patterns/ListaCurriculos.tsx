import { Add, ArrowDown2, ArrowSwapVertical, ArrowUp2, Copy, DocumentDownload, Edit2, Eye, More, SearchNormal1, Trash } from 'iconsax-react'
import { useMemo, useState } from 'react'
import { cn } from '../../lib/cn'
import { Badge, type BadgeVariant } from '../components/Badge'
import { Button } from '../components/Button'
import { Checkbox } from '../components/Checkbox'
import { DatePickerField, type DateRange } from '../components/DatePicker'
import { Dropdown } from '../components/Dropdown'
import { Empty } from '../components/Empty'
import { Icon } from '../components/Icon'
import { Input } from '../components/Input'
import { Pagination } from '../components/Pagination'
import { Select } from '../components/Select'
import { SkeletonLine } from '../components/SkeletonLine'
import { Table } from '../components/Table'
import { Toolbar } from '../components/Toolbar'

export type StatusCurriculo = 'rascunho' | 'pronto' | 'enviado'

export type CurriculoDaLista = {
  id: string
  /** Cargo da vaga para a qual o currículo foi ajustado. */
  role: string
  company: string
  /** Nota de aderência, de 0 a 100. */
  score: number
  /** Dia da última análise, no formato `AAAA-MM-DD`. */
  date: string
  status: StatusCurriculo
}

export type FaixaDeNota = 'todas' | 'alta' | 'media' | 'baixa'
type Coluna = 'vaga' | 'nota' | 'data'
type Ordem = { coluna: Coluna; direcao: 'asc' | 'desc' }

export type ListaCurriculosProps = {
  items: CurriculoDaLista[]
  /** Mostra as linhas em esqueleto enquanto a lista não chega. */
  loading?: boolean
  /** Linhas por página. */
  pageSize?: number
  /** Texto inicial da busca. */
  defaultQuery?: string
  /** Faixa de nota escolhida ao abrir. */
  defaultScoreRange?: FaixaDeNota
  /** Ids marcados ao abrir. */
  defaultSelected?: string[]
  /** Liga a coluna de seleção e a barra de ações em massa. */
  selectable?: boolean
  onView?: (id: string) => void
  onEdit?: (id: string) => void
  onDuplicate?: (id: string) => void
  onDownload?: (id: string) => void
  onDelete?: (id: string) => void
  /** Ações em massa. Recebem só os ids marcados que continuam dentro do filtro. */
  onDownloadMany?: (ids: string[]) => void
  onDeleteMany?: (ids: string[]) => void
  /** Ação do estado vazio. Sem ela, o estado vazio só explica. */
  onCreate?: () => void
  className?: string
}

const TODAS = 'todas'

/** As faixas seguem os mesmos limites do Meter: abaixo de 50, de 50 a 74 e de 75 para cima. */
const faixas: Record<Exclude<FaixaDeNota, 'todas'>, { rotulo: string; nome: string; tom: BadgeVariant; contem: (nota: number) => boolean }> = {
  alta: { rotulo: 'Alta (75 a 100)', nome: 'Alta', tom: 'success', contem: (nota) => nota >= 75 },
  media: { rotulo: 'Média (50 a 74)', nome: 'Média', tom: 'warning', contem: (nota) => nota >= 50 && nota < 75 },
  baixa: { rotulo: 'Baixa (0 a 49)', nome: 'Baixa', tom: 'danger', contem: (nota) => nota < 50 },
}

const faixaDaNota = (nota: number) => (nota >= 75 ? faixas.alta : nota >= 50 ? faixas.media : faixas.baixa)

const status: Record<StatusCurriculo, { rotulo: string; tom: BadgeVariant }> = {
  rascunho: { rotulo: 'Rascunho', tom: 'neutral' },
  pronto: { rotulo: 'Pronto', tom: 'success' },
  enviado: { rotulo: 'Enviado', tom: 'info' },
}

const semAcento = (texto: string) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const paraData = (dia: string) => new Date(`${dia}T00:00:00`)
const formatoDeData = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })
/* No celular os filtros dividem a linha; com espaço, cada um tem largura fixa e a busca fica com o resto. */
const filtro = 'min-w-[132px] flex-1 @min-[720px]:w-[176px] @min-[720px]:flex-none'
const formatoDoFiltro: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short' }
const plural = (quantos: number, um: string, varios: string) => `${quantos} ${quantos === 1 ? um : varios}`

/**
 * Lista de currículos: busca, filtros, ordenação, seleção em massa, ações por linha e paginação.
 * Os dados e as ações vêm de quem usa; o estado da lista (filtros, ordem, página e seleção) é do bloco.
 */
export function ListaCurriculos({
  items,
  loading = false,
  pageSize = 5,
  defaultQuery = '',
  defaultScoreRange = 'todas',
  defaultSelected = [],
  selectable = true,
  onView,
  onEdit,
  onDuplicate,
  onDownload,
  onDelete,
  onDownloadMany,
  onDeleteMany,
  onCreate,
  className,
}: ListaCurriculosProps) {
  const [busca, setBusca] = useState(defaultQuery)
  const [vaga, setVaga] = useState(TODAS)
  const [faixa, setFaixa] = useState<FaixaDeNota>(defaultScoreRange)
  const [periodo, setPeriodo] = useState<DateRange>({ from: null, to: null })
  const [ordem, setOrdem] = useState<Ordem>({ coluna: 'data', direcao: 'desc' })
  const [pagina, setPagina] = useState(1)
  const [marcados, setMarcados] = useState<string[]>(defaultSelected)

  const vagas = useMemo(() => [...new Set(items.map((item) => item.role))].sort((a, b) => a.localeCompare(b, 'pt-BR')), [items])

  const filtrados = useMemo(() => {
    const termo = semAcento(busca.trim())
    const lista = items.filter((item) => {
      if (termo && !semAcento(`${item.role} ${item.company}`).includes(termo)) return false
      if (vaga !== TODAS && item.role !== vaga) return false
      if (faixa !== 'todas' && !faixas[faixa].contem(item.score)) return false
      const dia = paraData(item.date)
      if (periodo.from && dia < periodo.from) return false
      if (periodo.to && dia > periodo.to) return false
      return true
    })
    const sentido = ordem.direcao === 'asc' ? 1 : -1
    return lista.sort((a, b) => {
      if (ordem.coluna === 'nota') return (a.score - b.score) * sentido
      if (ordem.coluna === 'data') return a.date.localeCompare(b.date) * sentido
      return a.role.localeCompare(b.role, 'pt-BR') * sentido
    })
  }, [items, busca, vaga, faixa, periodo, ordem])

  const filtrando = busca.trim() !== '' || vaga !== TODAS || faixa !== 'todas' || periodo.from !== null
  const totalDePaginas = Math.max(1, Math.ceil(filtrados.length / pageSize))
  const paginaAtual = Math.min(pagina, totalDePaginas)
  const daPagina = filtrados.slice((paginaAtual - 1) * pageSize, paginaAtual * pageSize)

  /* A seleção só vale para o que está dentro do filtro: o que saiu da lista não entra na ação em massa. */
  const selecionados = marcados.filter((id) => filtrados.some((item) => item.id === id))
  const marcadosNaPagina = daPagina.filter((item) => selecionados.includes(item.id)).length
  const paginaToda = daPagina.length > 0 && marcadosNaPagina === daPagina.length

  /* Mudar busca, filtro ou ordem muda o que cada página contém: a lista volta para a primeira. */
  const comPrimeiraPagina =
    <Valor,>(definir: (valor: Valor) => void) =>
    (valor: Valor) => {
      definir(valor)
      setPagina(1)
    }

  const limparFiltros = () => {
    setBusca('')
    setVaga(TODAS)
    setFaixa('todas')
    setPeriodo({ from: null, to: null })
    setPagina(1)
  }

  const ordenarPor = (coluna: Coluna) => {
    /* Primeiro clique numa coluna nova: texto de A a Z; nota e data do maior para o menor. */
    const inicial = coluna === 'vaga' ? 'asc' : 'desc'
    setOrdem((atual) => (atual.coluna === coluna ? { coluna, direcao: atual.direcao === 'asc' ? 'desc' : 'asc' } : { coluna, direcao: inicial }))
    setPagina(1)
  }

  const alternar = (id: string, marcado: boolean) => setMarcados((atual) => (marcado ? [...atual, id] : atual.filter((outro) => outro !== id)))

  const alternarPagina = (marcado: boolean) => {
    const ids = daPagina.map((item) => item.id)
    setMarcados((atual) => (marcado ? [...new Set([...atual, ...ids])] : atual.filter((id) => !ids.includes(id))))
  }

  const emMassa = (acao: ((ids: string[]) => void) | undefined) => () => {
    acao?.(selecionados)
    setMarcados([])
  }

  const cabecalho = (coluna: Coluna, rotulo: string) => {
    const ativa = ordem.coluna === coluna
    return (
      <Table.Head aria-sort={ativa ? (ordem.direcao === 'asc' ? 'ascending' : 'descending') : 'none'}>
        <button
          type="button"
          onClick={() => ordenarPor(coluna)}
          className={cn(
            'ds-foco -mx-6 inline-flex h-28 cursor-pointer items-center gap-4 rounded-ds-xs px-6 font-medium transition-colors duration-200 ease-ds hover:text-ds-strong',
            ativa ? 'text-ds-strong' : 'text-ds-subtle',
          )}
        >
          {rotulo}
          <Icon icon={ativa ? (ordem.direcao === 'asc' ? ArrowUp2 : ArrowDown2) : ArrowSwapVertical} size={14} />
        </button>
      </Table.Head>
    )
  }

  if (!loading && items.length === 0) {
    return (
      <div className={cn('w-full rounded-ds-md border border-ds-hairline bg-ds-base', className)}>
        <Empty
          variant="no-data"
          title="Nenhum currículo por aqui"
          description="Cole uma vaga e envie o seu currículo. A análise aparece nesta lista com a nota de aderência."
          actions={
            onCreate && (
              <Button leftIcon={Add} onClick={onCreate}>
                Nova análise
              </Button>
            )
          }
        />
      </div>
    )
  }

  const anuncio = loading
    ? 'Carregando currículos'
    : filtrados.length === 0
      ? 'Nenhum currículo encontrado'
      : `${plural(filtrados.length, 'currículo', 'currículos')}${filtrando ? ` de ${items.length}` : ''}${
          selecionados.length > 0 ? `, ${plural(selecionados.length, 'selecionado', 'selecionados')}` : ''
        }`

  return (
    <div aria-busy={loading || undefined} className={cn('@container flex w-full min-w-0 flex-col gap-12 font-ds-sans text-ds-strong', className)}>
      <Toolbar.Root variant="plain" aria-label="Buscar e filtrar currículos" className="gap-8">
        <div className="w-full min-w-[200px] @min-[720px]:w-auto @min-[720px]:flex-1">
          <Input
            aria-label="Buscar por vaga ou empresa"
            placeholder="Buscar por vaga ou empresa"
            leftIcon={SearchNormal1}
            size="sm"
            type="search"
            disabled={loading}
            value={busca}
            onChange={(evento) => comPrimeiraPagina(setBusca)(evento.target.value)}
          />
        </div>
        <div className={filtro}>
          <Select
            aria-label="Filtrar por vaga"
            size="sm"
            disabled={loading}
            value={vaga}
            onValueChange={comPrimeiraPagina(setVaga)}
            options={[{ value: TODAS, label: 'Todas as vagas' }, ...vagas.map((nome) => ({ value: nome, label: nome }))]}
          />
        </div>
        <div className={filtro}>
          <Select
            aria-label="Filtrar por nota"
            size="sm"
            disabled={loading}
            value={faixa}
            onValueChange={(valor) => comPrimeiraPagina(setFaixa)(valor as FaixaDeNota)}
            options={[
              { value: 'todas', label: 'Todas as notas' },
              { value: 'alta', label: faixas.alta.rotulo },
              { value: 'media', label: faixas.media.rotulo },
              { value: 'baixa', label: faixas.baixa.rotulo },
            ]}
          />
        </div>
        <div className={filtro}>
          <DatePickerField
            mode="range"
            aria-label="Filtrar por data"
            placeholder="Qualquer data"
            size="sm"
            format={formatoDoFiltro}
            disabled={loading}
            value={periodo}
            onValueChange={comPrimeiraPagina(setPeriodo)}
          />
        </div>
        {filtrando && <Toolbar.Button onClick={limparFiltros}>Limpar filtros</Toolbar.Button>}
      </Toolbar.Root>

      {selectable && selecionados.length > 0 && (
        <div role="group" aria-label="Ações em massa" className="flex flex-wrap items-center gap-8 rounded-ds-md border border-ds-hairline bg-ds-tint px-12 py-8">
          <p className="mr-auto text-ds-legenda font-medium text-ds-strong">{plural(selecionados.length, 'selecionado', 'selecionados')}</p>
          <Button variant="ghost" size="sm" onClick={() => setMarcados([])}>
            Limpar seleção
          </Button>
          <Button variant="tertiary" size="sm" leftIcon={DocumentDownload} disabled={!onDownloadMany} onClick={emMassa(onDownloadMany)}>
            Baixar PDF
          </Button>
          <Button variant="destructive" size="sm" leftIcon={Trash} disabled={!onDeleteMany} onClick={emMassa(onDeleteMany)}>
            Excluir
          </Button>
        </div>
      )}

      {!loading && filtrados.length === 0 ? (
        <div className="w-full rounded-ds-md border border-ds-hairline bg-ds-base">
          <Empty
            variant="no-results"
            title="Nenhum currículo com esse filtro"
            description="Confira a busca ou afrouxe os filtros de vaga, nota e data."
            actions={
              <Button variant="tertiary" onClick={limparFiltros}>
                Limpar filtros
              </Button>
            }
          />
        </div>
      ) : (
        <>
          <Table.Root aria-label="Currículos" className="min-w-[640px]">
            <Table.Header>
              <Table.Row>
                {selectable && (
                  <Table.Head width={48}>
                    <Checkbox
                      aria-label="Selecionar todos os currículos desta página"
                      disabled={loading}
                      checked={paginaToda}
                      indeterminate={marcadosNaPagina > 0 && !paginaToda}
                      onCheckedChange={alternarPagina}
                    />
                  </Table.Head>
                )}
                {cabecalho('vaga', 'Vaga')}
                {cabecalho('nota', 'Nota')}
                {cabecalho('data', 'Data')}
                <Table.Head>Status</Table.Head>
                <Table.Head width={64} align="end">
                  <span className="sr-only">Ações</span>
                </Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {loading
                ? Array.from({ length: pageSize }, (_, indice) => (
                    <Table.Row key={indice}>
                      {selectable && (
                        <Table.Cell>
                          <SkeletonLine width={20} size="lg" />
                        </Table.Cell>
                      )}
                      <Table.Cell>
                        <SkeletonLine lines={2} widths={['70%', '40%']} />
                      </Table.Cell>
                      <Table.Cell>
                        <SkeletonLine width={72} />
                      </Table.Cell>
                      <Table.Cell>
                        <SkeletonLine width={88} />
                      </Table.Cell>
                      <Table.Cell>
                        <SkeletonLine width={72} />
                      </Table.Cell>
                      <Table.Cell>
                        <SkeletonLine width={24} />
                      </Table.Cell>
                    </Table.Row>
                  ))
                : daPagina.map((item) => {
                    const nome = `${item.role} · ${item.company}`
                    const marcado = selecionados.includes(item.id)
                    const nota = faixaDaNota(item.score)
                    return (
                      <Table.Row key={item.id} selected={selectable ? marcado : undefined}>
                        {selectable && (
                          <Table.Cell>
                            <Checkbox aria-label={`Selecionar ${nome}`} checked={marcado} onCheckedChange={(valor) => alternar(item.id, valor)} />
                          </Table.Cell>
                        )}
                        <Table.Cell rowHeader>
                          <span className="flex flex-col gap-2">
                            <span className="whitespace-nowrap">{item.role}</span>
                            <span className="text-ds-pequeno font-normal text-ds-subtle">{item.company}</span>
                          </span>
                        </Table.Cell>
                        <Table.Cell>
                          <span className="flex items-center gap-8 whitespace-nowrap">
                            <Badge variant={nota.tom}>
                              {item.score}
                              <span className="sr-only"> de 100</span>
                            </Badge>
                            <span className="text-ds-pequeno text-ds-subtle">{nota.nome}</span>
                          </span>
                        </Table.Cell>
                        <Table.Cell className="whitespace-nowrap">
                          <time dateTime={item.date}>{formatoDeData.format(paraData(item.date))}</time>
                        </Table.Cell>
                        <Table.Cell>
                          <Badge variant={status[item.status].tom} dot>
                            {status[item.status].rotulo}
                          </Badge>
                        </Table.Cell>
                        <Table.Cell align="end">
                          <Dropdown.Root placement="bottom-end">
                            <Dropdown.Trigger>
                              <Button variant="ghost" size="sm" iconOnly={More} aria-label={`Ações de ${nome}`} />
                            </Dropdown.Trigger>
                            <Dropdown.Content aria-label={`Ações de ${nome}`}>
                              <Dropdown.Item icon={Eye} disabled={!onView} onSelect={() => onView?.(item.id)}>
                                Ver
                              </Dropdown.Item>
                              <Dropdown.Item icon={Edit2} disabled={!onEdit} onSelect={() => onEdit?.(item.id)}>
                                Editar
                              </Dropdown.Item>
                              <Dropdown.Item icon={Copy} disabled={!onDuplicate} onSelect={() => onDuplicate?.(item.id)}>
                                Duplicar
                              </Dropdown.Item>
                              <Dropdown.Item icon={DocumentDownload} disabled={!onDownload} onSelect={() => onDownload?.(item.id)}>
                                Baixar PDF
                              </Dropdown.Item>
                              <Dropdown.Separator />
                              <Dropdown.Item icon={Trash} variant="destructive" disabled={!onDelete} onSelect={() => onDelete?.(item.id)}>
                                Excluir
                              </Dropdown.Item>
                            </Dropdown.Content>
                          </Dropdown.Root>
                        </Table.Cell>
                      </Table.Row>
                    )
                  })}
            </Table.Body>
          </Table.Root>

          {!loading && (
            <Pagination size="sm" label="Páginas da lista de currículos" totalItems={filtrados.length} pageSize={pageSize} page={paginaAtual} onPageChange={setPagina} />
          )}
        </>
      )}

      <span aria-live="polite" className="sr-only">
        {anuncio}
      </span>
    </div>
  )
}

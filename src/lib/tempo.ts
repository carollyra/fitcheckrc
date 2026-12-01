const doisDigitos = (n: number) => String(n).padStart(2, '0')

/** Data local no formato AAAA-MM-DD (o limite diário vira à meia-noite local). */
export function hojeLocal(agora = new Date()) {
  return `${agora.getFullYear()}-${doisDigitos(agora.getMonth() + 1)}-${doisDigitos(agora.getDate())}`
}

/** Tempo até a próxima meia-noite local, no formato "6h 12min". */
export function tempoAteAmanha(agora = new Date()) {
  const amanha = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + 1)
  const minutos = Math.max(1, Math.ceil((amanha.getTime() - agora.getTime()) / 60_000))
  const horas = Math.floor(minutos / 60)
  const resto = minutos % 60
  if (!horas) return `${resto}min`
  return resto ? `${horas}h ${resto}min` : `${horas}h`
}

const formatoDiaMes = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long' })

/** Próxima renovação mensal a partir da data de início, no formato "18 de dezembro". */
export function dataRenovacao(inicioIso: string | undefined, agora = new Date()) {
  const inicio = inicioIso ? new Date(inicioIso) : agora
  const base = Number.isNaN(inicio.getTime()) ? agora : inicio
  const proxima = new Date(base.getFullYear(), base.getMonth() + 1, base.getDate())
  return formatoDiaMes.format(proxima)
}

const meses = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

/** Há quanto tempo algo aconteceu, no estilo do histórico: "agora", "há 2 horas", "ontem", "28 out". */
export function quandoFoi(iso: string, agora = new Date()) {
  const data = new Date(iso)
  if (Number.isNaN(data.getTime())) return ''
  const horas = Math.floor((agora.getTime() - data.getTime()) / 3_600_000)
  if (horas < 1) return 'agora'
  if (horas < 24 && hojeLocal(data) === hojeLocal(agora)) return horas === 1 ? 'há 1 hora' : `há ${horas} horas`
  const ontem = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() - 1)
  if (hojeLocal(data) === hojeLocal(ontem)) return 'ontem'
  return `${data.getDate()} ${meses[data.getMonth()]}`
}

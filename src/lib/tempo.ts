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

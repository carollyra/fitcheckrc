/** Id do campo da vaga no hero. As chamadas de "Analisar currículo" da página levam até ele. */
export const ID_CAMPO_VAGA = 'campo-vaga'

/** Rola até o campo da vaga no topo da página e coloca o foco nele. */
export function irParaCampoDaVaga() {
  const campo = document.getElementById(ID_CAMPO_VAGA)
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  campo?.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'center' })
  campo?.focus({ preventScroll: true })
}

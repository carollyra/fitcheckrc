/** Leva ao campo da vaga no topo da Home e coloca o foco nele (ação principal do site). */
export function focarCampoDaVaga(reduzirMovimento: boolean) {
  const campo = document.querySelector<HTMLTextAreaElement>('section[aria-labelledby="hero-title"] textarea')
  campo?.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth', block: 'center' })
  campo?.focus({ preventScroll: true })
}

/** Nome das telas para o botão voltar ("‹ Chat") e o estado guardado na navegação. */
export const nomeDaTela: Record<string, string> = {
  '/chat': 'Chat',
  '/analise': 'Análise',
  '/historico': 'Histórico',
  '/conta': 'Conta',
}

/** Estado de navegação: de onde a pessoa veio. `novaConversa` abre o chat vazio. */
export type EstadoNavegacao = { de?: string; depois?: 'assinar-pro'; novaConversa?: boolean } | null

/** Nome da tela de uma rota, inclusive com id (ex.: /analise/nubank → "Análise"). */
export const nomeDaRota = (rota: string) => nomeDaTela[`/${rota.split('/')[1] ?? ''}`]

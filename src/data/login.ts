export type MensagemLogin = {
  selos: string[]
  texto: string
}

/** Mensagens do cartão de vidro do painel de login. */
export const mensagensLogin: MensagemLogin[] = [
  { selos: ['Análise com IA', 'Sob medida'], texto: '3 análises grátis por dia. Sem cartão de crédito.' },
  { selos: ['Chat', 'Edição ao vivo'], texto: 'Peça mudanças no chat e veja o resultado ao lado.' },
  { selos: ['Privacidade', 'Sem treinamento'], texto: 'Dados pessoais removidos antes do envio.' },
]

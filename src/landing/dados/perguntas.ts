import type { PerguntaFAQ } from '../../ds/patterns/FAQ'
import { LIMITE_DIARIO } from '../../state/limite-context'

/** Perguntas da landing. As respostas só afirmam o que o produto faz hoje. */
export const perguntas: PerguntaFAQ[] = [
  {
    question: 'O Fitcheck inventa experiência no meu currículo?',
    answer: 'Não. O Fitcheck reescreve o que você já fez na linguagem da vaga. Tudo vem do seu histórico.',
  },
  {
    question: 'Como a nota de aderência é calculada?',
    answer:
      'A nota compara o que a vaga pede com o que aparece no seu currículo. Junto com ela, a análise mostra as palavras-chave da vaga que você já tem e as que faltam.',
  },
  {
    question: 'Preciso de um currículo diferente para cada vaga?',
    answer:
      'Cada vaga pede uma coisa, mas você não refaz nada do zero. Envie o currículo que já tem: a cada vaga, o Fitcheck ajusta uma versão que destaca o que aquela empresa procura.',
  },
  {
    question: 'O PDF passa nos sistemas de triagem?',
    answer:
      'Muitas empresas filtram currículos por palavras-chave. O Fitcheck usa a linguagem da vaga no seu currículo para ele chegar a quem decide. O download em PDF faz parte do plano Pro.',
  },
  {
    question: 'Em quanto tempo fica pronto?',
    answer: 'A nota e a análise saem em cerca de 10 segundos. O ajuste por chat é feito na hora, e você revisa antes de baixar.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: `Pode. O Pro é cancelado quando você quiser, na sua conta. Os planos Visitante e Grátis não têm cobrança e incluem ${LIMITE_DIARIO} análises por dia.`,
  },
]

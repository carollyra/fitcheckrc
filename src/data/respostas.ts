import type { IdMudanca } from './curriculo'

export type Resposta = {
  texto: string
  aplicar?: IdMudanca
  atalhos?: string[]
}

export const atalhosForaDoEscopo = [
  'Destacar resultados',
  'Adaptar o resumo à vaga',
  'Encurtar o currículo',
]

const PALAVRAS_DO_ESCOPO = [
  'curricul', 'cv', 'vaga', 'resum', 'experienc', 'habilidad', 'competenc', 'formac',
  'nota', 'figma', 'entrevist', 'carta', 'cargo', 'empresa', 'emprego', 'trabalh',
  'linkedin', 'portfoli', 'projeto', 'destac', 'adapt', 'encurt', 'curt', 'melhor',
  'ajust', 'reescrev', 'sugest', 'aplic', 'secao', 'palavra', 'ferrament', 'resultado',
  'conquist', 'numero', 'metrica', 'recrutador', 'candidat', 'design', 'texto', 'frase',
]

const normalizar = (texto: string) =>
  texto.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')

export function estaNoEscopo(texto: string) {
  const t = normalizar(texto)
  return PALAVRAS_DO_ESCOPO.some((palavra) => t.includes(palavra))
}

/** Resposta simulada para a mensagem do usuário. */
export function responder(texto: string): Resposta {
  if (!estaNoEscopo(texto)) {
    return {
      texto: 'Por aqui eu ajudo só com o seu currículo e com vagas. Quer tentar um destes?',
      atalhos: atalhosForaDoEscopo,
    }
  }

  const t = normalizar(texto)

  if (/encurt|curt/.test(t)) {
    return {
      texto: 'Encurtei para 2 linhas, mantendo os números. A mudança já está no currículo ao lado.',
      aplicar: 'resumoCurto',
    }
  }
  if (/adapt/.test(t)) {
    return {
      texto: 'Adaptei o resumo ao que a vaga pede, com resultados em números. A mudança já está no currículo ao lado.',
      aplicar: 'resumo',
    }
  }
  if (/destac|resultado|conquist|numero|resum/.test(t)) {
    return {
      texto: 'Reescrevi o resumo destacando resultados com números. A mudança já está no currículo ao lado.',
      aplicar: 'resumo',
    }
  }
  if (/experienc|subir|ordem|prioriz/.test(t)) {
    return {
      texto: 'Subi a Experiência para o topo. É seu ponto mais forte para essa vaga.',
      aplicar: 'experiencia',
    }
  }
  if (/figma|habilidad|ferrament|competenc/.test(t)) {
    return {
      texto: 'Figma está nas suas habilidades, com destaque no currículo ao lado.',
      aplicar: 'figma',
    }
  }

  return {
    texto:
      'Anotado. Por enquanto consigo reescrever o resumo, subir a Experiência ou adicionar Figma às habilidades. Quer que eu faça algum desses?',
  }
}

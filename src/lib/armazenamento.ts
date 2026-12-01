const PREFIXO = 'fitcheck:'

/** Apaga tudo o que o Fitcheck guardou neste navegador. */
export function apagarDadosLocais() {
  for (const armazenamento of [localStorage, sessionStorage]) {
    try {
      Object.keys(armazenamento)
        .filter((chave) => chave.startsWith(PREFIXO))
        .forEach((chave) => armazenamento.removeItem(chave))
    } catch {
      // Armazenamento bloqueado: não há o que apagar.
    }
  }
}

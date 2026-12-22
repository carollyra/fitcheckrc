/** Converte o conteúdo de uma página da documentação em markdown, pulando os previews ao vivo. */
export function paraMarkdown(raiz: HTMLElement): string {
  const blocos: string[] = []
  const texto = (elemento: Element) => (elemento.textContent ?? '').replace(/\s+/g, ' ').trim()
  const celula = (elemento: Element) => texto(elemento).replace(/\|/g, '\\|')

  const visitar = (elemento: Element) => {
    if (elemento.closest('[data-doc-preview], [data-doc-fora]')) return
    const tag = elemento.tagName.toLowerCase()
    if (/^h[1-4]$/.test(tag)) {
      blocos.push(`${'#'.repeat(Number(tag[1]))} ${texto(elemento)}`)
    } else if (tag === 'p') {
      if (texto(elemento)) blocos.push(texto(elemento))
    } else if (tag === 'pre') {
      blocos.push('```tsx\n' + (elemento.textContent ?? '').trim() + '\n```')
    } else if (tag === 'ul' || tag === 'ol') {
      blocos.push(
        [...elemento.querySelectorAll(':scope > li')]
          .map((item, indice) => `${tag === 'ol' ? `${indice + 1}.` : '-'} ${texto(item)}`)
          .join('\n'),
      )
    } else if (tag === 'table') {
      const cabecalho = [...elemento.querySelectorAll('thead th')].map(celula)
      const linhas = [...elemento.querySelectorAll('tbody tr')].map((linha) => [...linha.children].map(celula))
      if (cabecalho.length > 0) {
        blocos.push(
          [`| ${cabecalho.join(' | ')} |`, `| ${cabecalho.map(() => '---').join(' | ')} |`, ...linhas.map((linha) => `| ${linha.join(' | ')} |`)].join('\n'),
        )
      }
    } else {
      for (const filho of elemento.children) visitar(filho)
    }
  }

  visitar(raiz)
  return blocos.join('\n\n') + '\n'
}

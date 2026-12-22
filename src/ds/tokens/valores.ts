/** Os mesmos fundamentos do tokens.css, em dados, para a documentação e para quem precisa do valor em código. */

export type TokenCor = { nome: string; claro: string; escuro: string; uso: string; grupo: string }

/** Todos os tokens de cor, nomeados pelo papel. Os mesmos valores do tokens.css. */
export const cores: TokenCor[] = [
  { nome: 'canvas', claro: '#FFFFFF', escuro: '#12100E', uso: 'Fundo da página', grupo: 'Superfícies' },
  { nome: 'base', claro: '#FAFAF9', escuro: '#1A1715', uso: 'Superfície padrão: cards, painéis, campos', grupo: 'Superfícies' },
  { nome: 'elevated', claro: '#FFFFFF', escuro: '#221E1B', uso: 'Superfície elevada: menus, diálogos, popovers', grupo: 'Superfícies' },
  { nome: 'recessed', claro: '#F5F4F2', escuro: '#0E0C0B', uso: 'Área rebaixada: trilhos, código, poços', grupo: 'Superfícies' },
  { nome: 'tint', claro: '#F7F5F2', escuro: '#1E1A17', uso: 'Tom leve: linhas alternadas, hover de linha', grupo: 'Superfícies' },
  { nome: 'contrast', claro: '#161412', escuro: '#F3EEE4', uso: 'Seções e elementos invertidos', grupo: 'Superfícies' },
  { nome: 'strong', claro: '#161412', escuro: '#F3EEE4', uso: 'Títulos e texto de maior peso', grupo: 'Texto' },
  { nome: 'default', claro: '#2B2622', escuro: '#DDD5C8', uso: 'Texto corrido', grupo: 'Texto' },
  { nome: 'subtle', claro: '#6E675E', escuro: '#A8A094', uso: 'Texto secundário', grupo: 'Texto' },
  { nome: 'inactive', claro: '#9A9286', escuro: '#857D72', uso: 'Segunda linha de títulos, itens inativos', grupo: 'Texto' },
  { nome: 'placeholder', claro: '#A8A094', escuro: '#6E675E', uso: 'Placeholder de campos, texto desabilitado', grupo: 'Texto' },
  { nome: 'faint', claro: '#C9C2B6', escuro: '#4A433D', uso: 'Itens fora de foco numa lista guiada pela rolagem; nunca texto que precisa ser lido', grupo: 'Texto' },
  { nome: 'inverse', claro: '#F3EEE4', escuro: '#161412', uso: 'Texto sobre contrast', grupo: 'Texto' },
  { nome: 'link', claro: '#5A1E2B', escuro: '#E0A3AF', uso: 'Links e texto de marca', grupo: 'Texto' },
  { nome: 'hairline', claro: '#ECE9E4', escuro: '#2A2521', uso: 'Borda de superfícies sem sombra, divisores', grupo: 'Bordas' },
  { nome: 'line', claro: '#E2DED8', escuro: '#3A332E', uso: 'Borda de superfícies elevadas, com sombra', grupo: 'Bordas' },
  { nome: 'brand', claro: '#5A1E2B', escuro: '#7A2A3B', uso: 'Marca: botão primário, logo, seleção', grupo: 'Marca' },
  { nome: 'brand-hover', claro: '#4A1823', escuro: '#8C3347', uso: 'Marca em hover e pressionado', grupo: 'Marca' },
  { nome: 'brand-tint', claro: '#F3E4E6', escuro: '#2A1319', uso: 'Fundo leve de marca: selecionado, sugerido', grupo: 'Marca' },
  { nome: 'on-brand', claro: '#FFFFFF', escuro: '#FFFFFF', uso: 'Texto e ícone sobre brand', grupo: 'Marca' },
  { nome: 'rose', claro: '#F6ECEC', escuro: '#F6ECEC', uso: 'Card e objeto rosé claro', grupo: 'Família vinho' },
  { nome: 'rose-borda', claro: '#EBDADB', escuro: '#EBDADB', uso: 'Borda do rosé claro', grupo: 'Família vinho' },
  { nome: 'rose-texto', claro: '#4A1823', escuro: '#4A1823', uso: 'Texto sobre o rosé claro', grupo: 'Família vinho' },
  { nome: 'rose-subtle', claro: '#8A5A62', escuro: '#8A5A62', uso: 'Texto secundário sobre o rosé claro', grupo: 'Família vinho' },
  { nome: 'rose-tag', claro: '#F1E4E5', escuro: '#F1E4E5', uso: 'Fundo de tag em card claro', grupo: 'Família vinho' },
  { nome: 'rose-ponto', claro: '#E9C6CB', escuro: '#E9C6CB', uso: 'Ponto de tag e detalhe em card escuro', grupo: 'Família vinho' },
  { nome: 'vinho', claro: '#5A1E2B', escuro: '#5A1E2B', uso: 'Card e objeto vinho; ponto e texto de tag em card claro', grupo: 'Família vinho' },
  { nome: 'vinho-escuro', claro: '#2E1016', escuro: '#2E1016', uso: 'Card e objeto vinho escuro', grupo: 'Família vinho' },
  { nome: 'on-vinho', claro: '#FFFFFF', escuro: '#FFFFFF', uso: 'Texto sobre vinho e vinho escuro', grupo: 'Família vinho' },
  { nome: 'marinho', claro: '#14213D', escuro: '#14213D', uso: 'Reserva: a mesma cor do status, fora de cards e objetos da landing', grupo: 'Apoio' },
  { nome: 'musgo', claro: '#2F3B2A', escuro: '#2F3B2A', uso: 'Reserva: a mesma cor do status, fora de cards e objetos da landing', grupo: 'Apoio' },
  { nome: 'mostarda', claro: '#B8862B', escuro: '#B8862B', uso: 'Reserva: a cor do alerta e do marca-texto, fora de cards e objetos da landing', grupo: 'Apoio' },
  { nome: 'tinta-quente', claro: '#2A2320', escuro: '#2A2320', uso: 'Reserva: bloco escuro neutro, fora de cards e objetos da landing', grupo: 'Apoio' },
  { nome: 'on-apoio', claro: '#F3EEE4', escuro: '#F3EEE4', uso: 'Texto sobre marinho, musgo, tinta quente e brand em bloco', grupo: 'Apoio' },
  { nome: 'on-mostarda', claro: '#161412', escuro: '#161412', uso: 'Texto sobre mostarda', grupo: 'Apoio' },
  { nome: 'info', claro: '#14213D', escuro: '#9DB2DC', uso: 'Informação: ícones e pontos', grupo: 'Status' },
  { nome: 'info-tint', claro: '#EAEDF3', escuro: '#131B2E', uso: 'Informação: fundo de Badge e Banner', grupo: 'Status' },
  { nome: 'info-texto', claro: '#14213D', escuro: '#C3D0EA', uso: 'Informação: texto sobre o tint', grupo: 'Status' },
  { nome: 'info-borda', claro: '#CDD4E2', escuro: '#22335A', uso: 'Informação: borda sobre o tint', grupo: 'Status' },
  { nome: 'sucesso', claro: '#2F3B2A', escuro: '#A9C399', uso: 'Sucesso: ícones e pontos', grupo: 'Status' },
  { nome: 'sucesso-tint', claro: '#E8EBE3', escuro: '#1A2117', uso: 'Sucesso: fundo de Badge e Banner', grupo: 'Status' },
  { nome: 'sucesso-texto', claro: '#263021', escuro: '#C4D8B8', uso: 'Sucesso: texto sobre o tint', grupo: 'Status' },
  { nome: 'sucesso-borda', claro: '#CFD6C6', escuro: '#2F3B2A', uso: 'Sucesso: borda sobre o tint', grupo: 'Status' },
  { nome: 'alerta', claro: '#B8862B', escuro: '#D9A94A', uso: 'Alerta: ícones e pontos', grupo: 'Status' },
  { nome: 'alerta-tint', claro: '#F6EEDC', escuro: '#2A2010', uso: 'Alerta: fundo de Badge e Banner', grupo: 'Status' },
  { nome: 'alerta-texto', claro: '#6F4E12', escuro: '#E7C377', uso: 'Alerta: texto sobre o tint', grupo: 'Status' },
  { nome: 'alerta-borda', claro: '#E6D5A9', escuro: '#4D3A14', uso: 'Alerta: borda sobre o tint', grupo: 'Status' },
  { nome: 'erro', claro: '#5A1E2B', escuro: '#E0A3AF', uso: 'Erro: ícones e pontos', grupo: 'Status' },
  { nome: 'erro-tint', claro: '#F3E4E6', escuro: '#2A1319', uso: 'Erro: fundo de Badge e Banner', grupo: 'Status' },
  { nome: 'erro-texto', claro: '#4A1823', escuro: '#EDC0C8', uso: 'Erro: texto sobre o tint', grupo: 'Status' },
  { nome: 'erro-borda', claro: '#E3C3C8', escuro: '#4F202B', uso: 'Erro: borda sobre o tint', grupo: 'Status' },
  { nome: 'on-status', claro: '#FFFFFF', escuro: '#12100E', uso: 'Texto sobre info, sucesso e erro sólidos', grupo: 'Status' },
  { nome: 'on-alerta', claro: '#161412', escuro: '#12100E', uso: 'Texto sobre alerta sólido', grupo: 'Status' },
  { nome: 'focus', claro: '#5A1E2B', escuro: '#E0A3AF', uso: 'Anel de foco', grupo: 'Interação' },
  { nome: 'hover', claro: 'rgb(22 20 18 / 0.05)', escuro: 'rgb(255 255 255 / 0.06)', uso: 'Véu de hover sobre qualquer superfície', grupo: 'Interação' },
  { nome: 'pressed', claro: 'rgb(22 20 18 / 0.09)', escuro: 'rgb(255 255 255 / 0.1)', uso: 'Véu de pressionado', grupo: 'Interação' },
  { nome: 'overlay', claro: 'rgb(22 20 18 / 0.45)', escuro: 'rgb(0 0 0 / 0.64)', uso: 'Fundo atrás de diálogos', grupo: 'Interação' },
  { nome: 'glass', claro: 'rgb(250 247 241 / 0.92)', escuro: 'rgb(26 23 21 / 0.88)', uso: 'Barra translúcida', grupo: 'Interação' },
  { nome: 'marca-texto', claro: 'rgb(184 134 43 / 0.35)', escuro: 'rgb(184 134 43 / 0.4)', uso: 'Marca-texto de trecho reescrito', grupo: 'Interação' },
  { nome: 'sobre-midia', claro: '#FFFFFF', escuro: '#FFFFFF', uso: 'Texto e botão sobre foto ou vídeo', grupo: 'Mídia' },
  { nome: 'sobre-midia-texto', claro: '#161412', escuro: '#161412', uso: 'Texto do botão claro sobre mídia', grupo: 'Mídia' },
  { nome: 'sobre-midia-hover', claro: '#F3EEE4', escuro: '#F3EEE4', uso: 'Hover do botão claro sobre mídia', grupo: 'Mídia' },
]

export const gruposDeCor = ['Superfícies', 'Texto', 'Bordas', 'Marca', 'Família vinho', 'Apoio', 'Status', 'Interação', 'Mídia'] as const

export const espacos = [4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80, 96, 120, 160] as const

export const raios = [
  { nome: 'xs', valor: 6 },
  { nome: 'sm', valor: 10 },
  { nome: 'md', valor: 14 },
  { nome: 'lg', valor: 20 },
  { nome: 'xl', valor: 28 },
  { nome: '2xl', valor: 40 },
  { nome: 'full', valor: 999 },
] as const

export const camadas = [
  { nome: 'base', valor: 0 },
  { nome: 'raised', valor: 10 },
  { nome: 'sticky', valor: 100 },
  { nome: 'dropdown', valor: 200 },
  { nome: 'overlay', valor: 300 },
  { nome: 'modal', valor: 400 },
  { nome: 'toast', valor: 500 },
  { nome: 'tooltip', valor: 600 },
] as const

export type EstiloTexto = { nome: string; uso: string; tamanho: string; mobile?: string; entrelinha: string; espacamento: string; peso: number }

/** A escala tipográfica inteira. Só Inter, com o desenho Display nos tamanhos grandes (eixo opsz). */
export const tipos: EstiloTexto[] = [
  { nome: 'gigante', uso: 'Título gigante de destaque', tamanho: '112px', mobile: '56px', entrelinha: '1.0', espacamento: '-0.02em', peso: 600 },
  { nome: 'hero', uso: 'Título do hero', tamanho: '80px', mobile: '48px', entrelinha: '1.05', espacamento: '-0.015em', peso: 600 },
  { nome: 'secao', uso: 'Título de seção', tamanho: '56px', mobile: '40px', entrelinha: '1.07', espacamento: '-0.005em', peso: 600 },
  { nome: 'subtitulo', uso: 'Subtítulo', tamanho: '40px', mobile: '32px', entrelinha: '1.1', espacamento: '0', peso: 600 },
  { nome: 'titulo-card', uso: 'Título de card', tamanho: '28px', entrelinha: '1.14', espacamento: '0.007em', peso: 600 },
  { nome: 'texto-grande', uso: 'Texto grande', tamanho: '21px', entrelinha: '1.38', espacamento: '0.011em', peso: 400 },
  { nome: 'corpo', uso: 'Corpo', tamanho: '17px', entrelinha: '1.47', espacamento: '-0.022em', peso: 400 },
  { nome: 'legenda', uso: 'Legenda', tamanho: '14px', entrelinha: '1.43', espacamento: '-0.016em', peso: 400 },
  { nome: 'pequeno', uso: 'Pequeno', tamanho: '12px', entrelinha: '1.33', espacamento: '-0.01em', peso: 400 },
  { nome: 'rotulo', uso: 'Rótulo em caixa alta', tamanho: '12px', entrelinha: '1.33', espacamento: '0.08em', peso: 500 },
]

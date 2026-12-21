/** Os mesmos fundamentos do tokens.css, em dados, para a documentação e para quem precisa do valor em código. */

/** As seis cores de base da paleta Inverno. */
export const inverno = [
  { nome: 'creme', valor: '#F3EEE4', uso: 'Fundo da página' },
  { nome: 'papel', valor: '#FBF8F2', uso: 'Superfícies e cards claros' },
  { nome: 'linha', valor: '#E4DED3', uso: 'Bordas e divisores' },
  { nome: 'tinta', valor: '#161412', uso: 'Texto e títulos' },
  { nome: 'pedra', valor: '#6E675E', uso: 'Texto secundário' },
  { nome: 'cinza-quente', valor: '#9A9286', uso: 'Segunda linha de títulos' },
] as const

/** Blocos de cor sólidos: cards e grandes áreas de fundo. Uso: ver a página de cores. */
export const blocos = [
  { nome: 'vinho', valor: '#5A1E2B', sobre: '#F3EEE4', uso: 'Cor de marca: botões primários, logo e links' },
  { nome: 'marinho', valor: '#14213D', sobre: '#F3EEE4', uso: 'Bloco de cor' },
  { nome: 'musgo', valor: '#2F3B2A', sobre: '#F3EEE4', uso: 'Bloco de cor' },
  { nome: 'mostarda', valor: '#B8862B', sobre: '#161412', uso: 'Bloco de cor e marca-texto' },
] as const

export const neutros = [
  { nome: 'gray-0', valor: '#FFFFFF' },
  { nome: 'gray-50', valor: '#FBF8F2' },
  { nome: 'gray-100', valor: '#F3EEE4' },
  { nome: 'gray-200', valor: '#E4DED3' },
  { nome: 'gray-300', valor: '#D3CBBD' },
  { nome: 'gray-400', valor: '#9A9286' },
  { nome: 'gray-500', valor: '#6E675E' },
  { nome: 'gray-600', valor: '#4F4942' },
  { nome: 'gray-800', valor: '#2A2622' },
  { nome: 'gray-900', valor: '#1E1B18' },
  { nome: 'gray-950', valor: '#161412' },
] as const

export const vinho = [
  { nome: 'vinho-50', valor: '#F6EAEC' },
  { nome: 'vinho-100', valor: '#EBD3D8' },
  { nome: 'vinho-200', valor: '#D2A3AD' },
  { nome: 'vinho-300', valor: '#A86474' },
  { nome: 'vinho-400', valor: '#7E3545' },
  { nome: 'vinho-500', valor: '#5A1E2B' },
  { nome: 'vinho-600', valor: '#4C1924' },
  { nome: 'vinho-700', valor: '#3E141D' },
  { nome: 'vinho-800', valor: '#301017' },
  { nome: 'vinho-900', valor: '#220B10' },
] as const

export const semanticas = ['success', 'warning', 'danger', 'info'] as const

export const papeis = [
  'bg', 'bg-subtle', 'bg-muted', 'surface', 'surface-raised', 'surface-inverse', 'border', 'border-strong',
  'fg', 'fg-secondary', 'fg-muted', 'fg-subtle', 'fg-quiet', 'fg-disabled', 'brand', 'brand-hover', 'brand-pressed',
  'brand-subtle', 'brand-fg', 'focus',
] as const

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

export type EstiloTexto = { nome: string; tamanho: string; entrelinha: string; espacamento: string; peso: number }

export const tiposMarketing: EstiloTexto[] = [
  { nome: 'display-xl', tamanho: 'até 160px', entrelinha: '0.92', espacamento: '-0.035em', peso: 600 },
  { nome: 'display-lg', tamanho: 'até 112px', entrelinha: '0.92', espacamento: '-0.035em', peso: 600 },
  { nome: 'display', tamanho: '86px', entrelinha: '1', espacamento: '-0.035em', peso: 600 },
  { nome: 'h1', tamanho: '56px', entrelinha: '1.05', espacamento: '-0.035em', peso: 600 },
  { nome: 'h2', tamanho: '46px', entrelinha: '1.05', espacamento: '-0.035em', peso: 600 },
  { nome: 'h3', tamanho: '40px', entrelinha: '44px', espacamento: '-0.035em', peso: 600 },
  { nome: 'h4', tamanho: '32px', entrelinha: '36px', espacamento: '-0.035em', peso: 600 },
  { nome: 'h5', tamanho: '24px', entrelinha: '28px', espacamento: '-0.035em', peso: 600 },
  { nome: 'eyebrow', tamanho: '21px', entrelinha: '25px', espacamento: '-0.01em', peso: 600 },
]

export const tiposInterface: EstiloTexto[] = [
  { nome: 'large-title', tamanho: '34px', entrelinha: '41px', espacamento: '-0.035em', peso: 600 },
  { nome: 'title1', tamanho: '28px', entrelinha: '34px', espacamento: '-0.035em', peso: 600 },
  { nome: 'title2', tamanho: '22px', entrelinha: '28px', espacamento: '-0.035em', peso: 600 },
  { nome: 'title3', tamanho: '20px', entrelinha: '25px', espacamento: '-0.035em', peso: 600 },
  { nome: 'headline', tamanho: '17px', entrelinha: '22px', espacamento: '-0.01em', peso: 600 },
  { nome: 'lead', tamanho: '19px', entrelinha: '1.5', espacamento: '0', peso: 400 },
  { nome: 'body', tamanho: '17px', entrelinha: '1.5', espacamento: '0', peso: 400 },
  { nome: 'callout', tamanho: '16px', entrelinha: '21px', espacamento: '-0.008em', peso: 400 },
  { nome: 'subheadline', tamanho: '15px', entrelinha: '20px', espacamento: '-0.006em', peso: 400 },
  { nome: 'footnote', tamanho: '13px', entrelinha: '18px', espacamento: '0', peso: 400 },
  { nome: 'caption1', tamanho: '12px', entrelinha: '16px', espacamento: '0', peso: 400 },
  { nome: 'caption2', tamanho: '11px', entrelinha: '13px', espacamento: '0.01em', peso: 400 },
]

/** Os mesmos fundamentos do tokens.css, em dados, para a documentação e para quem precisa do valor em código. */

export const neutros = [
  { nome: 'gray-0', valor: '#FFFFFF' },
  { nome: 'gray-50', valor: '#FAFAFA' },
  { nome: 'gray-100', valor: '#F4F4F5' },
  { nome: 'gray-200', valor: '#E4E4E7' },
  { nome: 'gray-300', valor: '#D4D4D8' },
  { nome: 'gray-400', valor: '#A1A1AA' },
  { nome: 'gray-500', valor: '#71717A' },
  { nome: 'gray-600', valor: '#52525B' },
  { nome: 'gray-800', valor: '#27272A' },
  { nome: 'gray-900', valor: '#18181B' },
  { nome: 'gray-950', valor: '#09090B' },
] as const

export const indigo = [
  { nome: 'indigo-50', valor: '#EEF0FF' },
  { nome: 'indigo-100', valor: '#E0E3FF' },
  { nome: 'indigo-200', valor: '#C7CBFE' },
  { nome: 'indigo-300', valor: '#A5A8FB' },
  { nome: 'indigo-400', valor: '#7C78F3' },
  { nome: 'indigo-500', valor: '#4F46E5' },
  { nome: 'indigo-600', valor: '#4338CA' },
  { nome: 'indigo-700', valor: '#372FA5' },
  { nome: 'indigo-800', valor: '#2E2982' },
  { nome: 'indigo-900', valor: '#1E1B4B' },
] as const

/** Cores do espectro, na ordem do gradiente. Uso restrito: ver a página de cores. */
export const espectro = ['ciano', 'azul', 'violeta', 'rosa', 'laranja'] as const
export const semanticas = ['success', 'warning', 'danger', 'info'] as const

export const papeis = [
  'bg', 'bg-subtle', 'bg-muted', 'surface', 'surface-raised', 'surface-inverse', 'border', 'border-strong',
  'fg', 'fg-secondary', 'fg-muted', 'fg-subtle', 'fg-disabled', 'brand', 'brand-hover', 'brand-pressed',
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
  { nome: 'display-xl', tamanho: 'até 160px', entrelinha: '0.92', espacamento: '-0.045em', peso: 600 },
  { nome: 'display-lg', tamanho: 'até 112px', entrelinha: '0.92', espacamento: '-0.045em', peso: 600 },
  { nome: 'display', tamanho: '80px', entrelinha: '84px', espacamento: '-0.03em', peso: 600 },
  { nome: 'h1', tamanho: '64px', entrelinha: '68px', espacamento: '-0.028em', peso: 600 },
  { nome: 'h2', tamanho: '48px', entrelinha: '52px', espacamento: '-0.025em', peso: 600 },
  { nome: 'h3', tamanho: '40px', entrelinha: '44px', espacamento: '-0.022em', peso: 600 },
  { nome: 'h4', tamanho: '32px', entrelinha: '36px', espacamento: '-0.02em', peso: 600 },
  { nome: 'h5', tamanho: '24px', entrelinha: '28px', espacamento: '-0.015em', peso: 600 },
  { nome: 'eyebrow', tamanho: '21px', entrelinha: '25px', espacamento: '-0.01em', peso: 600 },
]

export const tiposInterface: EstiloTexto[] = [
  { nome: 'large-title', tamanho: '34px', entrelinha: '41px', espacamento: '-0.02em', peso: 600 },
  { nome: 'title1', tamanho: '28px', entrelinha: '34px', espacamento: '-0.018em', peso: 600 },
  { nome: 'title2', tamanho: '22px', entrelinha: '28px', espacamento: '-0.015em', peso: 600 },
  { nome: 'title3', tamanho: '20px', entrelinha: '25px', espacamento: '-0.012em', peso: 600 },
  { nome: 'headline', tamanho: '17px', entrelinha: '22px', espacamento: '-0.01em', peso: 600 },
  { nome: 'body', tamanho: '17px', entrelinha: '25px', espacamento: '-0.01em', peso: 400 },
  { nome: 'callout', tamanho: '16px', entrelinha: '21px', espacamento: '-0.008em', peso: 400 },
  { nome: 'subheadline', tamanho: '15px', entrelinha: '20px', espacamento: '-0.006em', peso: 400 },
  { nome: 'footnote', tamanho: '13px', entrelinha: '18px', espacamento: '0', peso: 400 },
  { nome: 'caption1', tamanho: '12px', entrelinha: '16px', espacamento: '0', peso: 400 },
  { nome: 'caption2', tamanho: '11px', entrelinha: '13px', espacamento: '0.01em', peso: 400 },
]

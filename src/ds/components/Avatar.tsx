import { motion, useReducedMotion } from 'framer-motion'
import { Children, createContext, useContext, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { molaSuave } from '../tokens/motion'

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl'
export type AvatarStatus = 'online' | 'busy' | 'away' | 'offline'

const tamanhos: Record<AvatarSize, { caixa: string; texto: string; status: string; sobra: string }> = {
  sm: { caixa: 'size-32', texto: 'text-ds-caption1', status: 'size-8', sobra: 'text-ds-caption2' },
  md: { caixa: 'size-40', texto: 'text-ds-footnote', status: 'size-10', sobra: 'text-ds-caption1' },
  lg: { caixa: 'size-48', texto: 'text-ds-callout', status: 'size-12', sobra: 'text-ds-footnote' },
  xl: { caixa: 'size-64', texto: 'text-ds-title3', status: 'size-14', sobra: 'text-ds-callout' },
}

const status: Record<AvatarStatus, { cor: string; nome: string }> = {
  online: { cor: 'bg-ds-success-solid', nome: 'online' },
  busy: { cor: 'bg-ds-danger-solid', nome: 'ocupado' },
  away: { cor: 'bg-ds-warning-solid', nome: 'ausente' },
  offline: { cor: 'bg-ds-fg-subtle', nome: 'offline' },
}

// Só neutros: a cor fica para o que o produto faz, não para decorar pessoas.
const neutros = [
  'bg-ds-bg-muted text-ds-fg-secondary',
  'bg-ds-border text-ds-fg',
  'bg-ds-border-strong text-ds-fg',
  'bg-ds-fg-muted text-ds-fg-inverse',
  'bg-ds-surface-inverse text-ds-fg-inverse',
]

/** O mesmo nome cai sempre no mesmo tom. */
function corDoNome(nome: string) {
  let soma = 0
  for (const letra of nome) soma = (soma * 31 + (letra.codePointAt(0) ?? 0)) % 9973
  return neutros[soma % neutros.length]
}

function iniciais(nome: string) {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return '?'
  const primeira = [...partes[0]][0]
  const ultima = partes.length > 1 ? [...partes[partes.length - 1]][0] : ''
  return (primeira + ultima).toUpperCase()
}

const TamanhoDoGrupo = createContext<AvatarSize | null>(null)

export type AvatarProps = {
  /** Nome da pessoa: vira o texto alternativo e as iniciais do fallback. */
  name: string
  src?: string
  size?: AvatarSize
  status?: AvatarStatus
  className?: string
}

/** Foto de uma pessoa. Sem imagem (ou se ela falhar), mostra as iniciais sobre um tom neutro estável. */
export function Avatar({ name, src, size, status: estado, className }: AvatarProps) {
  const doGrupo = useContext(TamanhoDoGrupo)
  const medida = tamanhos[size ?? doGrupo ?? 'md']
  const [falhou, setFalhou] = useState<string | null>(null)
  const comImagem = Boolean(src) && falhou !== src

  return (
    <span
      role="img"
      aria-label={estado ? `${name}, ${status[estado].nome}` : name}
      className={cn('relative inline-flex shrink-0 select-none', medida.caixa, medida.texto, className)}
    >
      <span
        className={cn(
          // Fio de borda por cima da foto, para ela não se perder em fundos claros.
          'flex size-full items-center justify-center overflow-hidden rounded-ds-full font-medium outline -outline-offset-1 outline-ds-fg/10',
          !comImagem && corDoNome(name),
        )}
      >
        {comImagem ? (
          <img src={src} alt="" draggable={false} onError={() => setFalhou(src ?? null)} className="size-full object-cover" />
        ) : (
          <span aria-hidden="true">{iniciais(name)}</span>
        )}
      </span>
      {estado && (
        <span
          aria-hidden="true"
          className={cn('absolute right-0 bottom-0 rounded-ds-full ring-2 ring-ds-bg', medida.status, status[estado].cor)}
        />
      )}
    </span>
  )
}

export type AvatarGroupProps = {
  /** Quantos avatares aparecem; o resto vira "+N". */
  max?: number
  /** Tamanho aplicado a todos os avatares do grupo. */
  size?: AvatarSize
  /** Nome acessível do grupo, por exemplo "Quem revisou este currículo". */
  'aria-label'?: string
  className?: string
  children: ReactNode
}

const sobreposicao: Record<AvatarSize, { junto: number; afastado: number }> = {
  sm: { junto: -8, afastado: -3 },
  md: { junto: -10, afastado: -4 },
  lg: { junto: -12, afastado: -5 },
  xl: { junto: -16, afastado: -7 },
}

/** Pilha de avatares sobrepostos. No hover eles se afastam de leve. */
export function AvatarGroup({ max, size = 'md', className, children, ...resto }: AvatarGroupProps) {
  const reduzir = useReducedMotion()
  const todos = Children.toArray(children)
  const visiveis = max !== undefined && todos.length > max ? todos.slice(0, max) : todos
  const sobra = todos.length - visiveis.length
  const medida = tamanhos[size]
  const margem = sobreposicao[size]
  const variantes = {
    junto: { marginLeft: margem.junto },
    afastado: { marginLeft: margem.afastado },
  }

  return (
    <TamanhoDoGrupo.Provider value={size}>
      <motion.div
        role="group"
        aria-label={resto['aria-label']}
        initial="junto"
        whileHover={reduzir ? undefined : 'afastado'}
        className={cn('inline-flex items-center', className)}
      >
        {visiveis.map((avatar, indice) => (
          <motion.span
            key={indice}
            variants={indice === 0 ? undefined : variantes}
            transition={molaSuave}
            className="inline-flex rounded-ds-full ring-2 ring-ds-bg"
          >
            {avatar}
          </motion.span>
        ))}
        {sobra > 0 && (
          <motion.span
            variants={variantes}
            transition={molaSuave}
            aria-label={`mais ${sobra}`}
            role="img"
            className={cn(
              'inline-flex shrink-0 items-center justify-center rounded-ds-full bg-ds-bg-muted font-ds-mono font-medium text-ds-fg-secondary ring-2 ring-ds-bg',
              medida.caixa,
              medida.sobra,
            )}
          >
            <span aria-hidden="true">+{sobra}</span>
          </motion.span>
        )}
      </motion.div>
    </TamanhoDoGrupo.Provider>
  )
}

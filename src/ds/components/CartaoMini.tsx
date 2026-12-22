import type { CSSProperties, Ref } from 'react'
import { cn } from '../../lib/cn'

export type CartaoMiniCor = 'papel' | 'vinho' | 'tinta'
export type CartaoMiniSize = 'sm' | 'md'

export type CartaoMiniConteudo =
  | { kind: 'vaga'; title: string; tags: string[] }
  | { kind: 'nota'; score: number; caption: string }
  | { kind: 'curriculo'; name: string; role: string; photo: string }

export type CartaoMiniProps = CartaoMiniConteudo & {
  /** Superfície do card. O currículo é sempre em papel. */
  color?: CartaoMiniCor
  /** `sm` 192×126, para a roda; `md` 248×164, para faixas. */
  size?: CartaoMiniSize
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLDivElement>
}

type Superficie = { caixa: string; secundario: string; tag: string; nota: string }

/* A mostarda entra só como detalhe: o número da nota em papel e tinta, e o ponto antes das tags. */
const superficies: Record<CartaoMiniCor, Superficie> = {
  papel: {
    caixa: 'border border-ds-hairline bg-ds-base text-ds-strong',
    secundario: 'text-ds-subtle',
    tag: 'bg-ds-recessed text-ds-subtle',
    nota: 'text-ds-mostarda',
  },
  vinho: {
    caixa: 'bg-ds-brand text-ds-on-apoio',
    secundario: 'text-ds-on-apoio/65',
    tag: 'bg-ds-on-apoio/12 text-ds-on-apoio',
    nota: 'text-ds-on-apoio',
  },
  tinta: {
    caixa: 'bg-ds-tinta-quente text-ds-on-apoio',
    secundario: 'text-ds-on-apoio/60',
    tag: 'bg-ds-on-apoio/12 text-ds-on-apoio',
    nota: 'text-ds-mostarda',
  },
}

const tamanhos: Record<CartaoMiniSize, { caixa: string; titulo: string; tag: string; nota: string }> = {
  sm: { caixa: 'h-[126px] w-[192px] p-14', titulo: 'text-[14px]', tag: 'text-[10px]', nota: 'text-[34px]' },
  md: { caixa: 'h-[164px] w-[248px] p-[18px]', titulo: 'text-[16px]', tag: 'text-[11px]', nota: 'text-[44px]' },
}

const classeRotulo = 'text-[10.5px] leading-normal font-medium tracking-[0.08em] uppercase'
const classeTitulo = 'leading-tight font-semibold tracking-[-0.01em]'

/** Card pequeno numa das três superfícies (papel, vinho ou tinta): uma vaga, uma nota de aderência ou um currículo com foto. */
export function CartaoMini({ color = 'papel', size = 'sm', className, style, ref, ...conteudo }: CartaoMiniProps) {
  const medida = tamanhos[size]
  const superficie = superficies[conteudo.kind === 'curriculo' ? 'papel' : color]

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        'flex shrink-0 flex-col justify-between rounded-[18px] font-ds-sans text-[12px] leading-normal shadow-ds-3',
        medida.caixa,
        superficie.caixa,
        className,
      )}
    >
      {conteudo.kind === 'vaga' && (
        <>
          <div className={cn(classeRotulo, superficie.secundario)}>Vaga</div>
          <div className={cn(classeTitulo, 'whitespace-nowrap', medida.titulo)}>{conteudo.title}</div>
          <div className="flex flex-wrap gap-6">
            {conteudo.tags.map((tag) => (
              <span key={tag} className={cn('inline-flex items-center gap-[5px] rounded-[6px] px-8 py-[3px]', medida.tag, superficie.tag)}>
                <i aria-hidden="true" className="size-6 shrink-0 rounded-full bg-ds-mostarda" />
                {tag}
              </span>
            ))}
          </div>
        </>
      )}

      {conteudo.kind === 'nota' && (
        <>
          <div className={cn(classeRotulo, superficie.secundario)}>Aderência à vaga</div>
          <div className={cn('leading-none font-semibold tracking-[-0.04em]', medida.nota, superficie.nota)}>
            {conteudo.score}
            <span className={cn('text-[18px]', superficie.secundario)}>/100</span>
          </div>
          <div className={superficie.secundario}>{conteudo.caption}</div>
        </>
      )}

      {conteudo.kind === 'curriculo' && (
        <>
          <div className="flex items-center gap-10">
            <img src={conteudo.photo} alt="" width={32} height={32} loading="lazy" decoding="async" className="size-32 rounded-full object-cover" />
            <div className="min-w-0">
              <div className={cn(classeTitulo, 'text-[14px]')}>{conteudo.name}</div>
              <div className={superficie.secundario}>{conteudo.role}</div>
            </div>
          </div>
          <div aria-hidden="true">
            <i className="mt-[7px] block h-[5px] rounded-[3px] bg-ds-recessed" />
            <i className="mt-[7px] block h-[5px] w-[78%] rounded-[3px] bg-ds-recessed" />
            <i className="mt-[7px] block h-[5px] w-[56%] rounded-[3px] bg-ds-recessed" />
          </div>
        </>
      )}
    </div>
  )
}

import type { CSSProperties, Ref } from 'react'
import { cn } from '../../lib/cn'

export type CartaoMiniCor = 'branco' | 'rose' | 'vinho' | 'vinho-escuro'
export type CartaoMiniSize = 'sm' | 'md'

export type CartaoMiniConteudo =
  | { kind: 'vaga'; title: string; tags: string[] }
  | { kind: 'nota'; score: number; caption: string }
  | { kind: 'curriculo'; name: string; role: string; photo: string }

export type CartaoMiniProps = CartaoMiniConteudo & {
  /** Superfície do card, num dos quatro tons da família vinho. O currículo só usa os claros: branco ou rosé. */
  color?: CartaoMiniCor
  /** `sm` 192×126, para a roda; `md` 248×164, para faixas. */
  size?: CartaoMiniSize
  className?: string
  style?: CSSProperties
  ref?: Ref<HTMLDivElement>
}

type Superficie = { caixa: string; secundario: string; tag: string; ponto: string; linha: string; nota: string }

/* Uma família só, o vinho, em quatro tons. Os claros levam tag rosada com ponto vinho; os escuros, tag translúcida com ponto rosé. */
const superficies: Record<CartaoMiniCor, Superficie> = {
  branco: {
    caixa: 'border border-ds-hairline bg-ds-elevated text-ds-strong',
    secundario: 'text-ds-subtle',
    tag: 'bg-ds-rose-tag text-ds-vinho',
    ponto: 'bg-ds-vinho',
    linha: 'bg-ds-recessed',
    nota: 'text-ds-strong',
  },
  rose: {
    caixa: 'border border-ds-rose-borda bg-ds-rose text-ds-rose-texto',
    secundario: 'text-ds-rose-subtle',
    tag: 'bg-ds-rose-tag text-ds-vinho',
    ponto: 'bg-ds-vinho',
    linha: 'bg-ds-rose-borda',
    nota: 'text-ds-sobre-midia-texto',
  },
  vinho: {
    caixa: 'bg-ds-vinho text-ds-on-vinho',
    secundario: 'text-ds-on-vinho/70',
    tag: 'bg-ds-on-vinho/12 text-ds-on-vinho',
    ponto: 'bg-ds-rose-ponto',
    linha: 'bg-ds-on-vinho/20',
    nota: 'text-ds-on-vinho',
  },
  'vinho-escuro': {
    caixa: 'bg-ds-vinho-escuro text-ds-on-vinho',
    secundario: 'text-ds-on-vinho/65',
    tag: 'bg-ds-on-vinho/12 text-ds-on-vinho',
    ponto: 'bg-ds-rose-ponto',
    linha: 'bg-ds-on-vinho/20',
    nota: 'text-ds-on-vinho',
  },
}

const tamanhos: Record<CartaoMiniSize, { caixa: string; titulo: string; tag: string; nota: string }> = {
  sm: { caixa: 'h-[126px] w-[192px] p-14', titulo: 'text-[14px]', tag: 'text-[10px]', nota: 'text-[34px]' },
  md: { caixa: 'h-[164px] w-[248px] p-[18px]', titulo: 'text-[16px]', tag: 'text-[11px]', nota: 'text-[44px]' },
}

const classeRotulo = 'text-[10.5px] leading-normal font-medium tracking-[0.08em] uppercase'
const classeTitulo = 'leading-tight font-semibold tracking-[-0.01em]'

/** Card pequeno num dos quatro tons da família vinho (branco, rosé, vinho ou vinho escuro): uma vaga, uma nota de aderência ou um currículo com foto. */
export function CartaoMini({ color = 'branco', size = 'sm', className, style, ref, ...conteudo }: CartaoMiniProps) {
  const medida = tamanhos[size]
  const superficie = superficies[conteudo.kind === 'curriculo' && color !== 'rose' ? 'branco' : color]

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
                <i aria-hidden="true" className={cn('size-6 shrink-0 rounded-full', superficie.ponto)} />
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
            <i className={cn('mt-[7px] block h-[5px] rounded-[3px]', superficie.linha)} />
            <i className={cn('mt-[7px] block h-[5px] w-[78%] rounded-[3px]', superficie.linha)} />
            <i className={cn('mt-[7px] block h-[5px] w-[56%] rounded-[3px]', superficie.linha)} />
          </div>
        </>
      )}
    </div>
  )
}

import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'iconsax-react'
import { useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { CartaoCurriculo3D } from '../components/CartaoCurriculo3D'
import { ChatBubble } from '../components/ChatBubble'
import { molaBrincalhona } from '../tokens/motion'
import { BarrasSubindo, CosturaDesenhando, DiffTrocando, EstadoCelulaBento, EtiquetasBalancando, FitaMedindo } from './bentoAnimacoes'

export type GridBentoColumns = 4 | 6

export type GridBentoProps = {
  /** Colunas na largura cheia. Abaixo de 760px de contêiner a grade cai para 2 colunas, e abaixo de 520px para 1. */
  columns?: GridBentoColumns
  /** Altura mínima de cada linha, em px. A linha cresce se o conteúdo pedir. */
  rowHeight?: number
  className?: string
  children: ReactNode
}

const colunasDaGrade: Record<GridBentoColumns, string> = {
  4: '@min-[760px]:grid-cols-4',
  6: '@min-[760px]:grid-cols-6',
}

/** Grade de células de tamanhos variados. Segue a largura do contêiner, não a da janela. */
export function GridBento({ columns = 4, rowHeight = 232, className, children }: GridBentoProps) {
  return (
    <div className={cn('@container w-full', className)}>
      <div
        className={cn('grid grid-flow-dense grid-cols-1 gap-16 @min-[520px]:grid-cols-2', colunasDaGrade[columns])}
        style={{ gridAutoRows: `minmax(${rowHeight}px, auto)` }}
      >
        {children}
      </div>
    </div>
  )
}

export type CelulaBentoColSpan = 1 | 2 | 3 | 4 | 6
export type CelulaBentoTone = 'surface' | 'suave' | 'marca' | 'indigo'

export type CelulaBentoProps = {
  /** Colunas ocupadas na largura cheia. */
  colSpan?: CelulaBentoColSpan
  /** Linhas ocupadas, a partir de 2 colunas. */
  rowSpan?: 1 | 2
  /** Colunas ocupadas na grade de 2 colunas. Por padrão, 2 quando `colSpan` passa de 1. */
  tabletColSpan?: 1 | 2
  tone?: CelulaBentoTone
  title: ReactNode
  description?: ReactNode
  /** O objeto da célula: uma microanimação, uma ilustração, um número. */
  visual?: ReactNode
  /** Onde o objeto fica em relação ao texto. `lado` só vale quando a célula tem largura para isso. */
  visualPosition?: 'base' | 'topo' | 'lado'
  /** Inclinação no hover, em graus. Alterne o sinal entre células vizinhas. */
  tilt?: number
  /** Nível do título, de 2 a 4. */
  headingLevel?: 2 | 3 | 4
  className?: string
  /** Conteúdo extra abaixo da descrição, como um botão. */
  children?: ReactNode
}

const colunasCheias: Record<CelulaBentoColSpan, string> = {
  1: '@min-[760px]:col-span-1',
  2: '@min-[760px]:col-span-2',
  3: '@min-[760px]:col-span-3',
  4: '@min-[760px]:col-span-4',
  6: '@min-[760px]:col-span-6',
}

// A faixa de 2 colunas tem limite de cima para não disputar com as classes da largura cheia.
const colunasMedias: Record<1 | 2, string> = {
  1: '',
  2: '@min-[520px]:@max-[759.98px]:col-span-2',
}

const tons: Record<CelulaBentoTone, { caixa: string; titulo: string; texto: string }> = {
  surface: { caixa: 'border border-ds-border bg-ds-surface', titulo: 'text-ds-fg', texto: 'text-ds-fg-muted' },
  suave: { caixa: 'border border-transparent bg-ds-bg-muted', titulo: 'text-ds-fg', texto: 'text-ds-fg-muted' },
  marca: { caixa: 'border border-transparent bg-ds-brand-subtle', titulo: 'text-ds-fg', texto: 'text-ds-fg-secondary' },
  indigo: { caixa: 'border border-transparent bg-ds-indigo-900', titulo: 'text-ds-gray-0', texto: 'text-ds-indigo-200' },
}

/**
 * Célula do bento. Observa se está na tela e repassa isso, junto com o hover, para a microanimação
 * de dentro: os loops param fora da tela e o objeto reage quando o mouse chega.
 */
export function CelulaBento({
  colSpan = 1,
  rowSpan = 1,
  tabletColSpan,
  tone = 'surface',
  title,
  description,
  visual,
  visualPosition = 'base',
  tilt = 1,
  headingLevel = 3,
  className,
  children,
}: CelulaBentoProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { amount: 0.25 })
  const [hover, setHover] = useState(false)
  const tom = tons[tone]
  const Titulo = `h${headingLevel}` as const
  const medio = tabletColSpan ?? (colSpan > 1 ? 2 : 1)

  const texto = (
    <div className="flex min-w-0 flex-col gap-6">
      <Titulo className={cn('text-ds-headline text-balance', tom.titulo)}>{title}</Titulo>
      {description && <p className={cn('text-ds-footnote text-pretty', tom.texto)}>{description}</p>}
      {children && <div className="pt-8">{children}</div>}
    </div>
  )

  const objeto = visual && (
    <div className={cn('flex min-h-0 min-w-0 flex-1', visualPosition === 'topo' ? 'items-start' : 'items-end', 'justify-center')}>{visual}</div>
  )

  return (
    <motion.div
      ref={raiz}
      // O índigo é escuro nos dois temas: o que vai dentro usa os papéis do tema escuro.
      data-ds-theme={tone === 'indigo' ? 'dark' : undefined}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileHover={reduzir ? undefined : { rotate: tilt, y: -4 }}
      transition={molaBrincalhona}
      className={cn(
        'group/celula @container relative isolate flex min-w-0 flex-col rounded-ds-xl',
        tom.caixa,
        colunasMedias[medio],
        colunasCheias[colSpan],
        rowSpan === 2 && '@min-[520px]:row-span-2',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-ds-xl opacity-0 shadow-ds-3 transition-opacity duration-300 ease-ds group-hover/celula:opacity-100"
      />
      <EstadoCelulaBento ativa={naTela} hover={hover}>
        <div
          className={cn(
            'flex h-full min-w-0 flex-1 gap-20 overflow-hidden rounded-ds-xl p-20 @min-[360px]:p-24',
            visualPosition === 'lado' ? 'flex-col @min-[360px]:flex-row @min-[360px]:items-stretch' : 'flex-col',
          )}
        >
          {visualPosition === 'topo' ? (
            <>
              {objeto}
              {texto}
            </>
          ) : (
            <>
              {visualPosition === 'lado' ? <div className="flex min-w-0 flex-1 flex-col justify-between">{texto}</div> : texto}
              {objeto}
            </>
          )}
        </div>
      </EstadoCelulaBento>
    </motion.div>
  )
}

export type BentoFitcheckProps = {
  /** Clique no botão da célula "R$ 0 para começar". */
  onStart?: () => void
  className?: string
}

/** O produto contado em sete células: cada uma com o seu objeto em movimento. */
export function BentoFitcheck({ onStart, className }: BentoFitcheckProps) {
  return (
    <GridBento columns={4} className={className}>
      <CelulaBento
        colSpan={2}
        visualPosition="lado"
        tilt={-1}
        title="Nota em 10 segundos"
        description="Cole a vaga, envie o currículo e veja a aderência antes de o café esfriar."
        visual={<BarrasSubindo />}
      />

      <CelulaBento
        colSpan={2}
        visualPosition="topo"
        tone="suave"
        title="Etiquetas da vaga"
        description="As palavras-chave que o recrutador procura, penduradas uma a uma: as que você já tem e as que faltam."
        visual={<EtiquetasBalancando />}
      />

      <CelulaBento
        rowSpan={2}
        tone="indigo"
        tilt={-1}
        title="Uma versão por vaga"
        description="Cada candidatura ganha o seu currículo, guardado e pronto para baixar."
        visual={
          <div className="flex w-full justify-center self-center">
            <CartaoCurriculo3D size="sm" finish="papel" score={88} tags={['Figma', 'Pesquisa']} />
          </div>
        }
      />

      <CelulaBento
        colSpan={2}
        title="Medida de aderência"
        description="A fita mostra quanto do que a vaga pede já está no seu currículo."
        visual={<FitaMedindo />}
      />

      <CelulaBento
        tone="marca"
        visualPosition="topo"
        tilt={-1}
        title={
          <>
            <span className="sr-only">R$ 0 </span>para começar
          </>
        }
        description="Três análises por mês, sem cartão."
        visual={
          <p aria-hidden="true" className="flex items-baseline gap-6 self-center text-ds-fg">
            <span className="text-ds-headline text-ds-fg-muted">R$</span>
            <span className="text-ds-h1 transition-transform duration-300 ease-ds group-hover/celula:scale-110 motion-reduce:transform-none">0</span>
          </p>
        }
      >
        <Button variant="accent" size="sm" rightIcon={ArrowRight} onClick={onStart}>
          Começar
        </Button>
      </CelulaBento>

      <CelulaBento
        colSpan={2}
        title="Edição por chat"
        description="Peça como pediria a um amigo. Você aplica ou recusa cada troca."
        visual={
          <div aria-hidden="true" className="flex w-full flex-col gap-6 self-end rounded-ds-lg border border-ds-border bg-ds-bg-subtle p-12">
            <ChatBubble author="user" avatar="/avatares/julia.webp" animated={false}>
              Deixa mais direto
            </ChatBubble>
            <ChatBubble author="assistant" name="Fitcheck" animated={false}>
              <DiffTrocando />
            </ChatBubble>
          </div>
        }
      />

      <CelulaBento
        tone="suave"
        tilt={-1}
        title="Nada inventado"
        description="Cada ajuste é costurado a algo que você já escreveu."
        visual={<CosturaDesenhando />}
      />
    </GridBento>
  )
}

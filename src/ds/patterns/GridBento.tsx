import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'iconsax-react'
import { useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Button } from '../components/Button'
import { CartaoCurriculo3D } from '../components/CartaoCurriculo3D'
import { ChatBubble } from '../components/ChatBubble'
import { molaSuave } from '../tokens/motion'
import { BarrasSubindo, DiffReescrevendo, EstadoCelulaBento, FeixeLendo, ReguaMedindo, TagsEntrando } from './bentoAnimacoes'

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
export type CelulaBentoTone = 'surface' | 'suave' | 'grade' | 'escura'

export type CelulaBentoProps = {
  /** Colunas ocupadas na largura cheia. */
  colSpan?: CelulaBentoColSpan
  /** Linhas ocupadas, a partir de 2 colunas. */
  rowSpan?: 1 | 2
  /** Colunas ocupadas na grade de 2 colunas. Por padrão, 2 quando `colSpan` passa de 1. */
  tabletColSpan?: 1 | 2
  tone?: CelulaBentoTone
  /** Rótulo técnico acima do título, em mono: "01 · Nota". */
  label?: string
  title: ReactNode
  description?: ReactNode
  /** O objeto da célula: uma microanimação, uma ilustração, um número. */
  visual?: ReactNode
  /** Onde o objeto fica em relação ao texto. `lado` só vale quando a célula tem largura para isso. */
  visualPosition?: 'base' | 'topo' | 'lado'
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

const tons: Record<CelulaBentoTone, string> = {
  surface: 'border-ds-border bg-ds-surface',
  suave: 'border-ds-border bg-ds-bg-subtle',
  grade: 'border-ds-border bg-ds-surface',
  // Preto fixo: a célula escura é a mesma nos dois temas.
  escura: 'border-ds-border bg-ds-gray-950',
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
  label,
  title,
  description,
  visual,
  visualPosition = 'base',
  headingLevel = 3,
  className,
  children,
}: CelulaBentoProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { amount: 0.25 })
  const [hover, setHover] = useState(false)
  const Titulo = `h${headingLevel}` as const
  const medio = tabletColSpan ?? (colSpan > 1 ? 2 : 1)

  const texto = (
    <div className="flex min-w-0 flex-col gap-6">
      {label && <p className="ds-rotulo">{label}</p>}
      <Titulo className="text-ds-headline text-balance text-ds-fg">{title}</Titulo>
      {description && <p className="text-ds-footnote text-pretty text-ds-fg-muted">{description}</p>}
      {children && <div className="pt-8">{children}</div>}
    </div>
  )

  const objeto = visual && (
    <div className={cn('flex min-h-0 min-w-0 flex-1', visualPosition === 'topo' ? 'items-start' : 'items-end', 'justify-center')}>{visual}</div>
  )

  return (
    <motion.div
      ref={raiz}
      // O que vai dentro da célula escura usa sempre os papéis do tema escuro.
      data-ds-theme={tone === 'escura' ? 'dark' : undefined}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      whileHover={reduzir ? undefined : { y: -2 }}
      transition={molaSuave}
      className={cn(
        'group/celula @container relative isolate flex min-w-0 flex-col rounded-ds-lg border',
        'transition-colors duration-200 ease-ds hover:border-ds-border-strong',
        tons[tone],
        colunasMedias[medio],
        colunasCheias[colSpan],
        rowSpan === 2 && '@min-[520px]:row-span-2',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-ds-lg opacity-0 shadow-ds-2 transition-opacity duration-300 ease-ds group-hover/celula:opacity-100"
      />
      {tone === 'grade' && (
        <span
          aria-hidden="true"
          className="ds-grade pointer-events-none absolute inset-0 -z-10 rounded-ds-lg"
          style={{ maskImage: 'linear-gradient(to bottom, #000, transparent 85%)' }}
        />
      )}
      <EstadoCelulaBento ativa={naTela} hover={hover}>
        <div
          className={cn(
            'flex h-full min-w-0 flex-1 gap-20 overflow-hidden rounded-ds-lg p-20 @min-[360px]:p-24',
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

/** Linhas do currículo da célula "Uma versão por vaga": sem números, para a página não prometer resultado. */
const LINHAS_DO_CARTAO = [
  { text: 'Designer de produto com foco em pesquisa com usuários', highlight: 'pesquisa com usuários' },
  { text: 'Design system, criando experiências simples e acessíveis.', highlight: 'Design system' },
]

/** O produto contado em sete células: cada uma com o seu objeto em movimento. */
export function BentoFitcheck({ onStart, className }: BentoFitcheckProps) {
  return (
    <GridBento columns={4} className={className}>
      <CelulaBento
        colSpan={2}
        visualPosition="lado"
        label="01 · Nota"
        title="Nota em 10 segundos"
        description="Cole a vaga, envie o currículo e veja a aderência antes de o café esfriar."
        visual={<BarrasSubindo />}
      />

      <CelulaBento
        colSpan={2}
        tone="suave"
        label="02 · Vaga"
        title="O que a vaga pede, uma a uma"
        description="As palavras-chave que o recrutador procura: as que você já tem e as que o Fitcheck sugere incluir."
        visual={<TagsEntrando size="sm" />}
      />

      <CelulaBento
        rowSpan={2}
        tone="escura"
        label="03 · Versões"
        title="Uma versão por vaga"
        description="Cada candidatura ganha o seu currículo, guardado e pronto para baixar."
        visual={
          <div className="flex w-full justify-center self-center">
            <CartaoCurriculo3D
              size="sm"
              finish="espectro"
              name="Ana Souza"
              role="Designer de produto"
              score={86}
              items={LINHAS_DO_CARTAO}
              tags={['Design system', 'Pesquisa']}
            />
          </div>
        }
      />

      <CelulaBento
        colSpan={2}
        label="04 · Aderência"
        title="Medida de aderência"
        description="A régua mostra quanto do que a vaga pede já está no seu currículo."
        visual={<ReguaMedindo />}
      />

      <CelulaBento
        tone="grade"
        visualPosition="topo"
        label="05 · Preço"
        title={
          <>
            <span className="sr-only">R$ 0 </span>para começar
          </>
        }
        description="Três análises por dia, sem cartão."
        visual={
          <p aria-hidden="true" className="flex items-baseline gap-6 self-center font-ds-mono text-ds-fg">
            <span className="text-ds-subheadline text-ds-fg-muted">R$</span>
            <span className="text-ds-h1 font-medium">0</span>
          </p>
        }
      >
        <Button variant="primary" size="sm" rightIcon={ArrowRight} onClick={onStart}>
          Começar
        </Button>
      </CelulaBento>

      <CelulaBento
        colSpan={2}
        label="06 · Edição"
        title="Edição por chat"
        description="Peça com as suas palavras. Você aplica ou recusa cada troca."
        visual={
          <div aria-hidden="true" className="flex w-full flex-col gap-6 self-end rounded-ds-md border border-ds-border bg-ds-bg-subtle p-12">
            <ChatBubble author="user" avatar="/avatares/julia.webp" animated={false}>
              Deixa mais direto
            </ChatBubble>
            <ChatBubble author="assistant" name="Fitcheck" animated={false}>
              <DiffReescrevendo />
            </ChatBubble>
          </div>
        }
      />

      <CelulaBento
        tone="suave"
        label="07 · Origem"
        title="Nada inventado"
        description="Cada trecho reescrito aponta para algo que você já escreveu."
        visual={<FeixeLendo className="self-center" />}
      />
    </GridBento>
  )
}

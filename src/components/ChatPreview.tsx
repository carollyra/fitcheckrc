import type { Icon as IconsaxIcon } from 'iconsax-react'
import { Add, ArrowSwapVertical, DocumentDownload, Edit2 } from 'iconsax-react'
import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { cn } from '../lib/cn'
import { Logo } from './Logo'
import { PromptBox } from './PromptBox'
import { Button } from './ui/Button'
import { Icon } from './ui/Icon'
import { Pill } from './ui/Pill'

/**
 * Mockup da tela de chat do Fitcheck.
 *
 * No Figma a tela aparece reduzida a 75% (1080 × 675). Aqui ela é montada em
 * escala real (1440 × 900), usando os mesmos tokens do resto da página, e
 * reduzida para caber na moldura em qualquer largura.
 */
const APP_WIDTH = 1440

export function ChatPreview() {
  const screenRef = useRef<HTMLDivElement>(null)
  const scale = useScaleToFit(screenRef, APP_WIDTH)

  return (
    <figure
      aria-label="Prévia do Fitcheck: chat com sugestões da IA ao lado do currículo sendo editado"
      className="relative aspect-mockup w-full max-w-mockup overflow-hidden rounded-2xl bg-neutral-50"
    >
      <div
        ref={screenRef}
        className="absolute top-1/16 left-1/20 aspect-app w-9/10 overflow-hidden rounded-lg bg-neutral-0 shadow-lg"
      >
        <div
          inert
          aria-hidden="true"
          className="flex h-app-height w-app origin-top-left flex-col select-none"
          style={{ transform: `scale(${scale})` }}
        >
          <AppTopBar />
          <div className="flex min-h-0 flex-1">
            <ChatPanel />
            <ResumePanel />
          </div>
        </div>
      </div>
    </figure>
  )
}

function useScaleToFit(ref: RefObject<HTMLElement | null>, baseWidth: number) {
  const [scale, setScale] = useState(0.75)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setScale(el.clientWidth / baseWidth)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, baseWidth])

  return scale
}

/* ------------------------------------------------------------------ */
/* Topo do app                                                         */
/* ------------------------------------------------------------------ */

function AppTopBar() {
  return (
    <div className="flex h-64 shrink-0 items-center justify-between border-b border-neutral-100 px-24">
      <div className="flex items-center gap-16">
        <Logo />
        <span className="h-20 w-px bg-neutral-200" />
        <div className="flex flex-col">
          <span className="text-label text-neutral-900">Product Designer Pleno</span>
          <span className="text-caption text-neutral-500">Nubank</span>
        </div>
      </div>
      <div className="flex items-center gap-16">
        <Pill variant="plain">2 de 3 análises hoje</Pill>
        <span className="flex size-32 items-center justify-center rounded-full bg-neutral-100 font-display text-label text-neutral-700">
          A
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Painel de chat                                                      */
/* ------------------------------------------------------------------ */

type Suggestion = {
  icon: IconsaxIcon
  tone: 'mint' | 'primary' | 'peach'
  title: string
  description: string
  applied?: boolean
}

const suggestions: Suggestion[] = [
  {
    icon: Add,
    tone: 'mint',
    title: 'Adicionar Figma',
    description: 'Você usou em 3 projetos, mas não está no currículo',
    applied: true,
  },
  {
    icon: Edit2,
    tone: 'primary',
    title: 'Reescrever resumo',
    description: 'Destaque resultados com números, como a vaga pede',
  },
  {
    icon: ArrowSwapVertical,
    tone: 'peach',
    title: 'Subir Experiência',
    description: 'É seu ponto mais forte para essa vaga',
  },
]

const toneStyles: Record<Suggestion['tone'], string> = {
  mint: 'bg-mint-200 text-green-700',
  primary: 'bg-primary-100 text-primary-500',
  peach: 'bg-peach-200 text-yellow-700',
}

function ChatPanel() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-24 border-r border-neutral-100 px-40 pt-32 pb-24">
      <div className="flex min-h-0 flex-1 flex-col gap-24 overflow-hidden p-10">
        <AiMessage>
          Analisei seu currículo para a vaga de Product Designer Pleno. Sua nota é 78. Separei 3
          ajustes que podem subir essa nota.
        </AiMessage>

        <div className="pl-24">
          <ul className="overflow-hidden rounded-2xl border border-neutral-100">
            {suggestions.map((suggestion) => (
              <SuggestionRow key={suggestion.title} {...suggestion} />
            ))}
          </ul>
        </div>

        <div className="flex justify-end p-10">
          <p className="rounded-xl bg-neutral-50 px-12 py-16 text-body-md font-normal text-neutral-900">
            Pode deixar o resumo mais curto?
          </p>
        </div>

        <AiMessage className="max-w-bubble">
          Encurtei para 2 linhas, mantendo os números. A mudança já está no currículo ao lado.
        </AiMessage>
      </div>

      <PromptBox placeholder="Peça uma mudança no currículo…" />
    </div>
  )
}

function AiMessage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-start gap-12 text-body-md font-normal', className)}>
      <span className="font-display font-semibold tracking-logo text-primary-500">✦</span>
      <p className="flex-1 text-neutral-700">{children}</p>
    </div>
  )
}

function SuggestionRow({ icon, tone, title, description, applied = false }: Suggestion) {
  return (
    <li className="flex items-center gap-16 border-b border-neutral-100 px-20 py-16 last:border-b-0">
      <span className={cn('flex items-center justify-center rounded-full p-10', toneStyles[tone])}>
        <Icon icon={icon} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <span
          className={cn(
            'text-body-md font-medium',
            applied ? 'text-neutral-500' : 'text-neutral-900',
          )}
        >
          {title}
        </span>
        <span className="truncate text-body-sm text-neutral-500">{description}</span>
      </div>
      {applied ? (
        <span className="text-label whitespace-nowrap text-green-700">✓ Aplicado</span>
      ) : (
        <Button size="sm">Aplicar</Button>
      )}
    </li>
  )
}

/* ------------------------------------------------------------------ */
/* Painel do currículo                                                 */
/* ------------------------------------------------------------------ */

function ResumePanel() {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-16 overflow-hidden bg-linear-125 from-primary-100 from-4% to-mint-200 to-96% px-10 pt-40">
      <div className="flex w-full max-w-sheet items-center justify-between p-10">
        <span className="text-body-sm text-neutral-700">curriculo-ana-souza.pdf</span>
        <Button variant="frosted" size="sm">
          <Icon icon={DocumentDownload} className="text-neutral-700" />
          Baixar currículo
        </Button>
      </div>

      <div className="flex w-full max-w-sheet flex-1 flex-col gap-32 rounded-xs bg-neutral-0 p-56">
        <div className="flex flex-col gap-4">
          <span className="font-display text-title font-medium text-neutral-900">Ana Souza</span>
          <span className="text-caption text-neutral-500">
            Product Designer · São Paulo · ana@email.com
          </span>
        </div>

        <hr className="h-px border-0 bg-neutral-100" />

        <ResumeSection title="Resumo">
          <p className="text-body-sm text-neutral-900">
            Designer com 3 anos de experiência em produtos digitais, focada em pesquisa e
            interfaces acessíveis.
          </p>
        </ResumeSection>

        <ResumeSection title="Experiência">
          <div className="flex flex-col gap-16">
            <ResumeItem
              title="Product Designer · Agência Lume · 2022–atual"
              description="Redesenhei o app de agendamento, reduzindo o abandono no cadastro."
            />
            <ResumeItem
              title="UX Designer · Studio Vela · 2020–2022"
              description="Conduzi pesquisas com 40 usuários e criei o design system do produto."
            />
          </div>
        </ResumeSection>

        <ResumeSection title="Formação">
          <ResumeItem
            title="Design Gráfico · Universidade Federal · 2017–2021"
            description="Bacharelado com foco em interfaces digitais."
          />
        </ResumeSection>

        <ResumeSection title="Habilidades">
          <div className="flex items-center gap-8">
            <span className="text-body-sm text-neutral-700">
              Pesquisa com usuários · Prototipação · Design system
            </span>
            <span className="rounded-sm bg-mint-200 px-8 py-2 text-label text-green-700">
              Figma
            </span>
          </div>
        </ResumeSection>
      </div>
    </div>
  )
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-8">
      <span className="text-caption font-medium tracking-eyebrow text-neutral-400 uppercase">
        {title}
      </span>
      {children}
    </div>
  )
}

function ResumeItem({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-label text-neutral-900">{title}</span>
      <span className="text-body-sm text-neutral-700">{description}</span>
    </div>
  )
}

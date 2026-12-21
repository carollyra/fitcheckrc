import { Sms } from 'iconsax-react'
import { useId, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Accordion, AccordionItem } from '../components/Accordion'
import { Avatar, AvatarGroup } from '../components/Avatar'
import { Button } from '../components/Button'
import { Card } from '../components/Card'

export type PerguntaFAQ = { question: string; answer: ReactNode }

export type ContatoFAQ = {
  title: string
  description?: string
  actionLabel: string
  onAction?: () => void
  /** Quem responde: aparecem como um grupo de fotos. */
  people?: Array<{ name: string; src?: string }>
}

export type FAQProps = {
  title?: string
  /** Rótulo pequeno acima do título. Por padrão, a contagem de perguntas. */
  eyebrow?: string
  /** Trecho do título que recebe o destaque. Precisa estar contido em `title`. */
  highlight?: string
  description?: ReactNode
  items: PerguntaFAQ[]
  /** Chamada de contato. Sem ela, só as perguntas aparecem. */
  contact?: ContatoFAQ
  /**
   * `lado`: título e contato à esquerda, perguntas à direita (empilha quando falta largura). `empilhado`: tudo em uma coluna.
   * `colunas`: título em cima e as perguntas divididas em duas colunas (uma só quando falta largura).
   */
  layout?: 'lado' | 'empilhado' | 'colunas'
  /** `false` tira rótulo, título e descrição, para quando a página já dá o título da seção. Aí passe `aria-label` ou `aria-labelledby`. */
  header?: boolean
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Pergunta que começa aberta, pela posição na lista. */
  defaultOpen?: number | null
  /** Deixa abrir várias respostas ao mesmo tempo. */
  multiple?: boolean
  className?: string
}

/** Separa o título em volta da palavra de destaque. */
function comDestaque(titulo: string, destaque?: string): ReactNode {
  const inicio = destaque ? titulo.indexOf(destaque) : -1
  if (!destaque || inicio < 0) return titulo
  return (
    <>
      {titulo.slice(0, inicio)}
      <span className="ds-destaque whitespace-nowrap">{destaque}</span>
      {titulo.slice(inicio + destaque.length)}
    </>
  )
}

/** Perguntas frequentes com uma saída para quem não achou a resposta. */
export function FAQ({
  eyebrow,
  title = 'Perguntas frequentes',
  highlight = 'frequentes',
  description,
  items,
  contact,
  layout = 'lado',
  defaultOpen = 0,
  multiple = false,
  header = true,
  'aria-label': rotulo,
  'aria-labelledby': rotuladoPor,
  className,
}: FAQProps) {
  const idTitulo = useId()
  const lado = layout === 'lado'
  const colunas = layout === 'colunas'
  const aberta = defaultOpen === null ? null : `pergunta-${defaultOpen}`

  const perguntas = items.map((item, indice) => (
    <AccordionItem
      key={item.question}
      value={`pergunta-${indice}`}
      title={
        <span className="flex items-baseline gap-12">
          <span aria-hidden="true" className="text-ds-legenda font-normal text-ds-subtle">
            {String(indice + 1).padStart(2, '0')}
          </span>
          <span>{item.question}</span>
        </span>
      }
    >
      {item.answer}
    </AccordionItem>
  ))

  // Em colunas, a primeira metade fica à esquerda. As duas seguem no mesmo acordeão: as setas e a regra de abrir uma por vez valem para todas.
  const metade = Math.ceil(perguntas.length / 2)
  const lista = colunas ? (
    <>
      <div className="flex min-w-0 flex-1 flex-col border-y border-ds-hairline">{perguntas.slice(0, metade)}</div>
      {/* Empilhada, a segunda coluna aproveita a linha de baixo da primeira. */}
      <div className="flex min-w-0 flex-1 flex-col border-b border-ds-hairline @min-[760px]:border-t">{perguntas.slice(metade)}</div>
    </>
  ) : (
    perguntas
  )
  const classeDaLista = colunas ? '@min-[760px]:flex-row @min-[760px]:items-start @min-[760px]:gap-x-56' : undefined

  const chamada = contact && (
    <Card padding="md">
      <div className={cn('flex flex-col gap-16', !lado && '@min-[640px]:flex-row @min-[640px]:items-center @min-[640px]:justify-between')}>
        <div className="flex flex-col gap-12">
          {contact.people && contact.people.length > 0 && (
            <AvatarGroup size="sm" aria-label="Quem responde">
              {contact.people.map((pessoa) => (
                <Avatar key={pessoa.name} name={pessoa.name} src={pessoa.src} />
              ))}
            </AvatarGroup>
          )}
          <div className="flex flex-col gap-4">
            <p className="text-ds-corpo font-semibold text-ds-strong">{contact.title}</p>
            {contact.description && <p className="text-ds-legenda text-ds-subtle">{contact.description}</p>}
          </div>
        </div>
        <Button variant="tertiary" leftIcon={Sms} onClick={contact.onAction} className="self-start">
          {contact.actionLabel}
        </Button>
      </div>
    </Card>
  )

  return (
    <section
      aria-label={header ? undefined : rotulo}
      aria-labelledby={header ? idTitulo : rotuladoPor}
      className={cn('@container w-full', className)}
    >
      <div className={cn('flex flex-col gap-32', lado && '@min-[760px]:flex-row @min-[760px]:gap-56')}>
        {header && (
          <div className={cn('flex flex-col gap-24', lado ? '@min-[760px]:w-2/5 @min-[760px]:shrink-0' : 'items-start')}>
            <div className="flex flex-col gap-12">
              <p className="ds-rotulo">{eyebrow ?? `FAQ · ${items.length} ${items.length === 1 ? 'pergunta' : 'perguntas'}`}</p>
              <h2 id={idTitulo} className="text-ds-titulo-card text-balance text-ds-strong @min-[760px]:text-ds-subtitulo">
                {comDestaque(title, highlight)}
              </h2>
              {description && <p className="max-w-ds-prosa text-ds-corpo text-ds-subtle">{description}</p>}
            </div>
            {/* No modo lado a lado o contato fica sob o título; em telas estreitas desce para depois das perguntas. */}
            {lado && chamada && <div className="hidden @min-[760px]:block">{chamada}</div>}
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col gap-32">
          {multiple ? (
            <Accordion type="multiple" size="lg" defaultValue={aberta ? [aberta] : []} className={classeDaLista}>
              {lista}
            </Accordion>
          ) : (
            <Accordion size="lg" defaultValue={aberta} className={classeDaLista}>
              {lista}
            </Accordion>
          )}
          {chamada && <div className={cn(lado && '@min-[760px]:hidden')}>{chamada}</div>}
        </div>
      </div>
    </section>
  )
}

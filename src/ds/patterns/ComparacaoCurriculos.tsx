import { CloseCircle, TickCircle } from 'iconsax-react'
import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { Divider } from '../components/Divider'
import { Progress } from '../components/Progress'
import { TagEtiqueta } from '../components/TagEtiqueta'

export type ComparacaoCurriculosProps = {
  /** Palavras-chave da vaga, as mesmas nos dois lados. */
  keywords: string[]
  /** Quais delas o currículo genérico já traz. */
  genericMatches: string[]
  genericTitle?: string
  fitcheckTitle?: string
  genericDescription?: string
  fitcheckDescription?: string
  /** As etiquetas acendem em sequência quando a comparação entra na tela, uma única vez. */
  animated?: boolean
  className?: string
}

/** Intervalo, em ms, entre uma etiqueta acender e a próxima. */
const PASSO = 260

/**
 * O mesmo currículo, duas leituras: o genérico acende poucas palavras da vaga e fica pelo caminho;
 * a versão ajustada acende todas.
 */
export function ComparacaoCurriculos({
  keywords,
  genericMatches,
  genericTitle = 'Currículo genérico',
  fitcheckTitle = 'Com o Fitcheck',
  genericDescription = 'O mesmo arquivo para todas as vagas.',
  fitcheckDescription = 'Uma versão ajustada para esta vaga.',
  animated = false,
  className,
}: ComparacaoCurriculosProps) {
  const reduzir = useReducedMotion()
  const raiz = useRef<HTMLDivElement>(null)
  const naTela = useInView(raiz, { once: true, amount: 0.4 })
  const animar = animated && !reduzir

  const total = keywords.length
  const doGenerico = keywords.filter((palavra) => genericMatches.includes(palavra))
  // A leitura percorre primeiro o lado genérico, depois o ajustado.
  const fim = doGenerico.length + total
  const [passo, setPasso] = useState(0)

  useEffect(() => {
    if (!animar || !naTela || passo >= fim) return
    const espera = window.setTimeout(() => setPasso((atual) => atual + 1), passo === 0 ? 400 : PASSO)
    return () => window.clearTimeout(espera)
  }, [animar, naTela, passo, fim])

  const atual = animar ? passo : fim
  const acesasNoGenerico = Math.min(atual, doGenerico.length)
  const acesasNoFitcheck = Math.max(0, atual - doGenerico.length)
  const terminou = atual >= fim

  return (
    <div ref={raiz} className={cn('@container w-full', className)}>
      <div className="flex flex-col gap-20 @min-[680px]:flex-row @min-[680px]:items-stretch @min-[680px]:gap-24">
        {/* Cada painel fica dentro de uma coluna sem preenchimento, para as duas dividirem a largura por igual. */}
        <div className="flex min-w-0 flex-1">
          <Card padding="lg" className="w-full">
            <Lado
              titulo={genericTitle}
              descricao={genericDescription}
              palavras={keywords}
              acesa={(palavra) => doGenerico.indexOf(palavra) > -1 && doGenerico.indexOf(palavra) < acesasNoGenerico}
              encontradas={acesasNoGenerico}
              selo={
                <Badge variant={acesasNoGenerico === doGenerico.length ? 'danger' : 'neutral'} icon={CloseCircle} size="lg">
                  {acesasNoGenerico === doGenerico.length ? 'Barrado' : 'Lendo'} · {acesasNoGenerico} de {total}
                </Badge>
              }
              tom="danger"
            />
          </Card>
        </div>

        {/* O divisor acompanha a disposição: deitado quando os painéis empilham, em pé quando ficam lado a lado. */}
        <div aria-hidden="true" className="@min-[680px]:hidden">
          <Divider variant="costura" decorative animated={animated} />
        </div>
        <div aria-hidden="true" className="hidden @min-[680px]:flex">
          <Divider variant="costura" orientation="vertical" decorative animated={animated} />
        </div>

        <div className="flex min-w-0 flex-1">
          <Card variant="destaque" padding="lg" className="w-full">
            <Lado
              titulo={fitcheckTitle}
              descricao={fitcheckDescription}
              palavras={keywords}
              acesa={(palavra) => keywords.indexOf(palavra) < acesasNoFitcheck}
              encontradas={acesasNoFitcheck}
              selo={
                terminou ? (
                  <Badge variant="accent" appearance="solid" icon={TickCircle} size="lg">
                    Aprovado · {total} de {total}
                  </Badge>
                ) : (
                  <Badge variant="neutral" size="lg">
                    Lendo · {acesasNoFitcheck} de {total}
                  </Badge>
                )
              }
              tom="success"
            />
          </Card>
        </div>
      </div>
    </div>
  )
}

type LadoProps = {
  titulo: string
  descricao: string
  palavras: string[]
  acesa: (palavra: string) => boolean
  encontradas: number
  selo: ReactNode
  tom: 'danger' | 'success'
}

function Lado({ titulo, descricao, palavras, acesa, encontradas, selo, tom }: LadoProps) {
  return (
    <div className="flex h-full flex-col gap-20">
      <div className="flex flex-col gap-4">
        <h3 className="text-ds-title3 text-ds-fg">{titulo}</h3>
        <p className="text-ds-subheadline text-ds-fg-muted">{descricao}</p>
      </div>
      <ul role="list" aria-label="Palavras-chave da vaga" className="flex flex-wrap gap-8">
        {palavras.map((palavra) => (
          <li key={palavra} className="flex">
            <TagEtiqueta state={acesa(palavra) ? 'acesa' : 'apagada'}>{palavra}</TagEtiqueta>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-col gap-16 pt-4">
        <Progress
          value={encontradas}
          max={palavras.length}
          size="sm"
          tone={tom === 'success' ? 'success' : 'danger'}
          aria-label={`Palavras-chave encontradas em ${titulo}`}
        />
        <div className="flex" aria-live="polite">
          {selo}
        </div>
      </div>
    </div>
  )
}

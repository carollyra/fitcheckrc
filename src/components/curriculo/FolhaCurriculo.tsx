import type { ReactNode } from 'react'
import { conteudoMudancas, curriculoBase, type IdMudanca, type ItemCurriculo } from '../../data/curriculo'
import { cn } from '../../lib/cn'
import { Destaque } from './Destaque'

type FolhaCurriculoProps = {
  /** Mudanças aplicadas que entram no texto. Vazio = currículo original. */
  aplicadas: ReadonlySet<IdMudanca>
  /** Mostra o destaque verde nos trechos alterados. */
  destacar: boolean
  id?: string
  className?: string
}

export function FolhaCurriculo({ aplicadas, destacar, id, className }: FolhaCurriculoProps) {
  const tem = (mudanca: IdMudanca) => aplicadas.has(mudanca)
  const marcar = (mudanca: IdMudanca) => destacar && tem(mudanca)

  const resumo = (
    <SecaoCurriculo key="resumo" titulo="Resumo">
      <p className="text-body-sm text-neutral-900">
        {tem('resumo') ? (
          <Destaque ativo={marcar('resumo')}>{conteudoMudancas.resumo}</Destaque>
        ) : (
          curriculoBase.resumo
        )}
      </p>
    </SecaoCurriculo>
  )

  const experiencia = (
    <SecaoCurriculo key="experiencia" titulo="Experiência" destacada={marcar('experiencia')}>
      <div className="flex flex-col gap-16">
        {curriculoBase.experiencias.map((item) => (
          <ItemDaFolha key={item.titulo} {...item} />
        ))}
      </div>
    </SecaoCurriculo>
  )

  const secoesIniciais = tem('experiencia') ? [experiencia, resumo] : [resumo, experiencia]

  return (
    <article
      id={id}
      aria-label={`Currículo de ${curriculoBase.nome}`}
      className={cn('flex w-full max-w-sheet flex-col gap-32 rounded-xs bg-neutral-0 p-56 @max-tela-sm:p-24', className)}
    >
      <header className="flex flex-col gap-4">
        <h2 className="font-display text-title font-medium text-neutral-900">{curriculoBase.nome}</h2>
        <p className="text-caption text-neutral-500">{curriculoBase.contato}</p>
      </header>

      <hr className="h-px border-0 bg-neutral-100" />

      {secoesIniciais}

      <SecaoCurriculo titulo="Formação">
        {curriculoBase.formacao.map((item) => (
          <ItemDaFolha key={item.titulo} {...item} />
        ))}
      </SecaoCurriculo>

      <SecaoCurriculo titulo="Habilidades">
        <p className="flex flex-wrap items-center gap-8 text-body-sm text-neutral-700">
          <span>{curriculoBase.habilidades}</span>
          {tem('figma') &&
            (destacar ? (
              <>
                <span aria-hidden="true" className="hidden print:inline">
                  ·
                </span>
                <Destaque ativo formato="tag">
                  {conteudoMudancas.figma}
                </Destaque>
              </>
            ) : (
              <span>· {conteudoMudancas.figma}</span>
            ))}
        </p>
      </SecaoCurriculo>
    </article>
  )
}

function SecaoCurriculo({
  titulo,
  destacada = false,
  children,
}: {
  titulo: string
  destacada?: boolean
  children: ReactNode
}) {
  return (
    <section
      className={cn(
        'flex flex-col gap-8',
        destacada && 'animate-destaque -m-8 rounded-item bg-green-100 p-8 print:m-0 print:bg-transparent print:p-0',
      )}
    >
      <h3 className="flex items-center gap-6 text-caption font-medium tracking-eyebrow text-neutral-400 uppercase">
        {destacada && (
          <span aria-hidden="true" className="text-primary-500 normal-case print:hidden">
            ✦
          </span>
        )}
        {titulo}
        {destacada && <span className="sr-only"> (seção movida para cima)</span>}
      </h3>
      {children}
    </section>
  )
}

function ItemDaFolha({ titulo, descricao }: ItemCurriculo) {
  return (
    <div className="flex flex-col gap-4">
      <span className="text-label text-neutral-900">{titulo}</span>
      <span className="text-body-sm text-neutral-700">{descricao}</span>
    </div>
  )
}

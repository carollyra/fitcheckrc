import { motion } from 'framer-motion'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { conteudoMudancas, curriculoBase, type IdMudanca, type ItemCurriculo } from '../../data/curriculo'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { Destaque } from './Destaque'

const transicaoSecao = { duration: 0.45, ease: [0.32, 0.72, 0, 1] as const }

type FolhaCurriculoProps = {
  /** Mudanças aplicadas que entram no texto. Vazio = currículo original (como foi enviado). */
  aplicadas: ReadonlySet<IdMudanca>
  /** Mostra o destaque verde nos trechos alterados. */
  destacar: boolean
  /**
   * Conteúdo que entra no lugar do texto do Resumo, marcado com ✦; as outras seções
   * ficam apagadas (ex.: o antes e depois do resumo no "Por que o Fitcheck").
   */
  resumoEmFoco?: ReactNode
  id?: string
  className?: string
}

export function FolhaCurriculo({ aplicadas, destacar, resumoEmFoco, id, className }: FolhaCurriculoProps) {
  const reduzirMovimento = usePrefersReducedMotion()
  const transicao = reduzirMovimento ? { duration: 0 } : transicaoSecao
  const tem = (mudanca: IdMudanca) => aplicadas.has(mudanca)
  const marcar = (mudanca: IdMudanca) => destacar && tem(mudanca)

  // "Reescrever resumo" vale mais que o resumo encurtado pela conversa.
  const textoResumo = tem('resumo')
    ? conteudoMudancas.resumo
    : tem('resumoCurto')
      ? conteudoMudancas.resumoCurto
      : curriculoBase.resumo
  const resumoMudou = textoResumo !== curriculoBase.resumo
  const apagada = resumoEmFoco !== undefined

  const resumo = resumoEmFoco ? (
    <SecaoCurriculo key="resumo" titulo="Resumo" marcada transicao={transicao}>
      {resumoEmFoco}
    </SecaoCurriculo>
  ) : (
    <SecaoCurriculo key="resumo" titulo="Resumo" transicao={transicao}>
      <AlturaSuave>
        <p className="text-body-sm text-neutral-900">
          {resumoMudou ? (
            <Destaque key={textoResumo} ativo={destacar}>
              {textoResumo}
            </Destaque>
          ) : (
            textoResumo
          )}
        </p>
      </AlturaSuave>
    </SecaoCurriculo>
  )

  const experiencia = (
    <SecaoCurriculo
      key="experiencia"
      titulo="Experiência"
      destacada={marcar('experiencia')}
      apagada={apagada}
      transicao={transicao}
    >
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
        <h2 className="font-display text-title text-neutral-900">{curriculoBase.nome}</h2>
        <p className="text-caption text-neutral-500">{curriculoBase.contato}</p>
      </header>

      <hr className="h-px border-0 bg-neutral-100" />

      {secoesIniciais}

      <SecaoCurriculo titulo="Formação" apagada={apagada} transicao={transicao}>
        {curriculoBase.formacao.map((item) => (
          <ItemDaFolha key={item.titulo} {...item} />
        ))}
      </SecaoCurriculo>

      <SecaoCurriculo titulo="Habilidades" apagada={apagada} transicao={transicao}>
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
  marcada = destacada,
  apagada = false,
  transicao,
  children,
}: {
  titulo: string
  /** Seção que a sugestão moveu para cima: fundo verde e ✦ no título. */
  destacada?: boolean
  /** Só o ✦ no título. */
  marcada?: boolean
  apagada?: boolean
  transicao: object
  children: ReactNode
}) {
  return (
    <motion.section
      layout="position"
      transition={transicao}
      className={cn(
        'flex flex-col gap-8',
        apagada && 'opacity-35',
        destacada && 'animate-destaque -m-8 rounded-lg bg-green-100 p-8 print:m-0 print:bg-transparent print:p-0',
      )}
    >
      <h3 className="flex items-center gap-6 text-caption font-medium tracking-eyebrow text-neutral-400 uppercase">
        {marcada && (
          <span aria-hidden="true" className="text-primary-500 normal-case print:hidden">
            ✦
          </span>
        )}
        {titulo}
        {destacada && <span className="sr-only"> (seção movida para cima)</span>}
      </h3>
      {children}
    </motion.section>
  )
}

/** Acompanha a altura do conteúdo com uma transição suave quando o texto muda. */
function AlturaSuave({ children }: { children: ReactNode }) {
  const conteudoRef = useRef<HTMLDivElement>(null)
  const [altura, setAltura] = useState<number>()

  useLayoutEffect(() => {
    const el = conteudoRef.current
    if (!el) return
    const medir = () => setAltura(el.offsetHeight)
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div style={{ height: altura }} className="overflow-hidden transition-[height] duration-300 ease-apple print:h-auto!">
      <div ref={conteudoRef}>{children}</div>
    </div>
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

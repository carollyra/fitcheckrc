import { motion, type Transition, type Variants } from 'framer-motion'
import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { porque } from '../../data/porque'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useScaleToFit } from '../../hooks/useScaleToFit'
import { cn } from '../../lib/cn'
import { ChipAderencia } from '../ChipAderencia'
import { FolhaCurriculo } from '../curriculo/FolhaCurriculo'
import { ItemPasta } from '../historico/ItemPasta'
import { classesCabecalho, classesGrade, classesSecao } from './layout'

/** Largura real da folha antes de reduzir (tokens `folha-real` e `folha-real-sm`). */
const FOLHA_REAL = { tela: 548, celular: 400 }
const semMudancas = new Set<never>()
const ease = 'easeOut' as const
const viewport = { once: true, amount: 0.3 }

type Entrada = Record<
  'cabecalho' | 'cardAjuste' | 'cardPastas' | 'folha' | 'foto' | 'chip' | 'antigo' | 'risco' | 'novo',
  Variants
>

/**
 * Sequência de entrada (uma vez, ao aparecer na tela): cabeçalho, cards, folha, foto, chip,
 * texto antigo, risco da esquerda para a direita e texto novo. Com movimento reduzido tudo
 * já aparece no estado final.
 */
function criarEntrada(reduzir: boolean): Entrada {
  const t = (transicao: Transition): Transition => (reduzir ? { duration: 0 } : transicao)
  const subir = (y: number, transicao: Transition): Variants => ({
    oculto: { opacity: 0, y },
    visivel: { opacity: 1, y: 0, transition: t({ ease, ...transicao }) },
  })

  return {
    cabecalho: subir(24, { duration: 0.6 }),
    cardAjuste: subir(32, { duration: 0.6 }),
    cardPastas: subir(32, { duration: 0.6, delay: 0.15 }),
    folha: subir(40, { duration: 0.7, delay: 0.3 }),
    foto: subir(24, { duration: 0.6, delay: 0.55 }),
    chip: subir(8, { duration: 0.5, delay: 0.8 }),
    antigo: {
      oculto: { opacity: 0 },
      visivel: { opacity: 1, transition: t({ duration: 0.3, delay: 1.1, ease }) },
    },
    risco: {
      oculto: { backgroundSize: '0% 1px' },
      visivel: { backgroundSize: '100% 1px', transition: t({ duration: 0.6, delay: 1.4, ease: 'easeInOut' }) },
    },
    novo: subir(6, { duration: 0.4, delay: 2 }),
  }
}

export function BlocoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  const entrada = useMemo(() => criarEntrada(reduzirMovimento), [reduzirMovimento])
  const inicial = reduzirMovimento ? false : 'oculto'
  // O chip começa na nota antiga e conta até a nova quando o resumo novo aparece.
  const [nota, setNota] = useState(reduzirMovimento ? porque.ajuste.nota.depois : porque.ajuste.nota.antes)
  const mostrarNotaNova = useCallback(() => setNota(porque.ajuste.nota.depois), [])
  const [linha1, linha2] = porque.titulo

  return (
    <section aria-labelledby="porque-titulo" className={classesSecao}>
      <motion.div
        variants={entrada.cabecalho}
        initial={inicial}
        whileInView="visivel"
        viewport={viewport}
        className={classesCabecalho}
      >
        <h2 id="porque-titulo" className="font-display text-h1 text-neutral-900">
          {linha1} <br className="max-md:hidden" />
          {linha2}
        </h2>
        <p className="max-w-porque-texto text-body-lg text-neutral-500">{porque.descricao}</p>
      </motion.div>

      <div className={classesGrade}>
        <motion.div
          variants={entrada.cardAjuste}
          initial={inicial}
          whileInView="visivel"
          viewport={viewport}
          className="porque-card-ajuste"
        >
          <FolhaAjustada entrada={entrada} onNovoVisivel={mostrarNotaNova} />

          <motion.div variants={entrada.foto} className="porque-foto">
            <img
              src={porque.foto.src}
              width={porque.foto.largura}
              height={porque.foto.altura}
              alt={porque.foto.alt}
              loading="lazy"
              decoding="async"
              className="size-full rounded-2xl border-6 border-neutral-0 bg-primary-50 object-cover shadow-lg"
            />
          </motion.div>

          {/* A nota conta de 64 a 72 só como ilustração: a legenda já diz o que o card mostra. */}
          <motion.div variants={entrada.chip} aria-hidden="true" className="porque-chip">
            <ChipAderencia valor={nota} apoio={`era ${porque.ajuste.nota.antes}`} />
          </motion.div>

          <Legenda titulo={porque.ajuste.titulo} apoio={porque.ajuste.apoio} />
        </motion.div>

        <motion.div
          variants={entrada.cardPastas}
          initial={inicial}
          whileInView="visivel"
          viewport={viewport}
          className="porque-card-pastas"
        >
          <ul aria-hidden="true" className="porque-lista flex flex-col gap-8">
            {porque.pastas.itens.map((pasta) => (
              <li key={pasta.empresa}>
                <ItemPasta
                  empresa={pasta.empresa}
                  cargo={pasta.cargo}
                  nota={pasta.nota}
                  destaque={pasta.destaque}
                  className={cn(pasta.apagada && 'opacity-55')}
                />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="porque-fade" />
          <Legenda titulo={porque.pastas.titulo} apoio={porque.pastas.apoio} larga />
        </motion.div>
      </div>
    </section>
  )
}

/**
 * Folha do chat em perspectiva, com o resumo antigo riscado e o novo embaixo.
 * Memorizada para a contagem do chip não refazer a folha a cada número.
 */
const FolhaAjustada = memo(function FolhaAjustada({
  entrada,
  onNovoVisivel,
}: {
  entrada: Entrada
  onNovoVisivel: () => void
}) {
  const areaRef = useRef<HTMLDivElement>(null)
  const telaLarga = useMediaQuery('(min-width: 768px)')
  const escala = useScaleToFit(areaRef, telaLarga ? FOLHA_REAL.tela : FOLHA_REAL.celular)

  return (
    <motion.div variants={entrada.folha} aria-hidden="true" inert className="absolute inset-0">
      <div ref={areaRef} className="porque-folha">
        <div
          className="w-folha-real-sm origin-top-left overflow-hidden rounded-16 border border-neutral-100 md:w-folha-real"
          style={{ transform: `scale(${escala})` }}
        >
          <FolhaCurriculo
            aplicadas={semMudancas}
            destacar={false}
            resumoEmFoco={
              <div className="flex flex-col gap-8 rounded-lg bg-primary-50 p-16">
                <motion.p variants={entrada.antigo} className="text-caption text-neutral-400">
                  <motion.span variants={entrada.risco} className="risco-desenhado">
                    {porque.ajuste.resumoAntigo}
                  </motion.span>
                </motion.p>
                <motion.p
                  variants={entrada.novo}
                  onAnimationComplete={(definicao) => definicao === 'visivel' && onNovoVisivel()}
                  className="text-body-sm font-medium text-neutral-900"
                >
                  {porque.ajuste.resumoNovo}
                </motion.p>
              </div>
            }
          />
        </div>
      </div>
    </motion.div>
  )
})

function Legenda({ titulo, apoio, larga = false }: { titulo: string; apoio: string; larga?: boolean }) {
  return (
    <div className={cn('porque-legenda flex flex-col gap-8', larga && 'porque-legenda-larga')}>
      <h3 className="font-display text-title text-neutral-900">{titulo}</h3>
      <p className="text-body-md text-neutral-700">{apoio}</p>
    </div>
  )
}

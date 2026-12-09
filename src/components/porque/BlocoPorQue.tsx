import { motion, useInView, type Transition, type Variants } from 'framer-motion'
import { MagicStar } from 'iconsax-react'
import { useMemo, useRef, useState, type FocusEvent, type PointerEvent } from 'react'
import { porque, type NumeroPorque } from '../../data/porque'
import { useCountUp } from '../../hooks/useCountUp'
import { useEmbaralhar } from '../../hooks/useEmbaralhar'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'
import { Pill } from '../ui/Pill'
import { classesBloco } from './layout'

const ease = 'easeOut' as const
const viewport = { once: true, amount: 0.3 }
/** Volta ao estado original em 250 ms; a ida usa uma mola suave. */
const saida: Transition = { duration: 0.25, ease }
const mola: Transition = { type: 'spring', stiffness: 300, damping: 22 }
/** Atraso de entrada de cada card lateral (o scramble começa logo depois que ele aparece). */
const atrasoCard = (indice: number) => 0.1 + indice * 0.08

type Entrada = Record<'cabecalho' | 'linha2' | 'card' | 'foto' | 'zoom' | 'cartao' | 'linhaAjuste', Variants>

/**
 * Entrada (uma vez, quando aparece na tela): cabeçalho, segunda linha do título revelada,
 * cards laterais em sequência, zoom da foto, cartão "Ajustes aplicados" e suas linhas.
 * Com movimento reduzido tudo já aparece no estado final.
 */
function criarEntrada(reduzir: boolean): Entrada {
  const t = (transicao: Transition): Transition => (reduzir ? { duration: 0 } : transicao)
  return {
    cabecalho: {
      oculto: { opacity: 0, y: 12 },
      visivel: { opacity: 1, y: 0, transition: t({ duration: 0.5, ease }) },
    },
    linha2: {
      oculto: { clipPath: 'inset(-20% 100% -20% 0%)' },
      visivel: { clipPath: 'inset(-20% 0% -20% 0%)', transition: t({ duration: 0.6, delay: 0.15, ease }) },
    },
    card: {
      oculto: { opacity: 0, y: 16, filter: 'blur(6px)' },
      visivel: (indice: number) => ({
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: t({ duration: 0.5, delay: atrasoCard(indice), ease }),
      }),
    },
    foto: {
      oculto: { opacity: 0 },
      visivel: { opacity: 1, transition: t({ duration: 0.4, ease }) },
    },
    zoom: {
      oculto: { scale: 1.06 },
      visivel: { scale: 1, transition: t({ duration: 0.9, ease }) },
    },
    cartao: {
      oculto: { opacity: 0, y: 16 },
      visivel: { opacity: 1, y: 0, transition: t({ duration: 0.45, delay: 0.5, ease }) },
    },
    linhaAjuste: {
      oculto: { opacity: 0, y: 4 },
      visivel: (indice: number) => ({
        opacity: 1,
        y: 0,
        transition: t({ duration: 0.3, delay: 0.75 + indice * 0.1, ease }),
      }),
    },
  }
}

export function BlocoPorQue() {
  const reduzirMovimento = usePrefersReducedMotion()
  const entrada = useMemo(() => criarEntrada(reduzirMovimento), [reduzirMovimento])
  const inicial = reduzirMovimento ? false : 'oculto'
  const [linha1, linha2] = porque.titulo
  const [n1, n2, n3, n4] = porque.numeros

  return (
    <section aria-labelledby="porque-titulo" className={classesBloco}>
      <motion.div
        variants={entrada.cabecalho}
        initial={inicial}
        whileInView="visivel"
        viewport={viewport}
        className="flex flex-col items-center gap-16 text-center"
      >
        <Pill variant="branca">
          <span aria-hidden="true" className="text-primary-500">
            ✦
          </span>
          &nbsp;{porque.rotulo}
        </Pill>
        <h2 id="porque-titulo" className="font-display text-h1-sm tracking-titulo md:text-h1">
          <span className="block text-neutral-900">{linha1}</span>
          <motion.span variants={entrada.linha2} className="inline-block text-neutral-400">
            {linha2}
          </motion.span>
        </h2>
      </motion.div>

      <div className="porque-grade">
        <CardNumero item={n1} indice={0} entrada={entrada} />
        <CardNumero item={n2} indice={1} entrada={entrada} />
        <CardFoto entrada={entrada} inicial={inicial} />
        <CardNumero item={n3} indice={2} entrada={entrada} />
        <CardNumero item={n4} indice={3} entrada={entrada} />
      </div>
    </section>
  )
}

/**
 * Card de número. Com mouse ou foco por teclado: sobe e cresce, borda e sombra lilás, ícone
 * gira, rótulo e unidade ficam lilás, a divisória se preenche e um brilho segue o mouse.
 * Sem mouse (celular), as cores mudam quando o card está na tela.
 */
function CardNumero({ item, indice, entrada }: { item: NumeroPorque; indice: number; entrada: Entrada }) {
  const reduzirMovimento = usePrefersReducedMotion()
  const comMouse = useMediaQuery('(hover: hover) and (pointer: fine)')
  const cardRef = useRef<HTMLElement>(null)
  const naTela = useInView(cardRef, { amount: 0.6 })
  const [mouseEmCima, setMouseEmCima] = useState(false)
  const [focoPeloTeclado, setFocoPeloTeclado] = useState(false)
  const [entrou, setEntrou] = useState(false)
  const numero = useEmbaralhar(item.valor, entrou && !reduzirMovimento, (atrasoCard(indice) + 0.2) * 1000)

  const destacado = mouseEmCima || focoPeloTeclado
  const ativo = destacado || (!comMouse && naTela)
  const movimento = destacado && !reduzirMovimento
  const brilho = mouseEmCima && comMouse && !reduzirMovimento

  const aoMover = (event: PointerEvent<HTMLElement>) => {
    if (!brilho) return
    const caixa = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--brilho-x', `${event.clientX - caixa.left}px`)
    event.currentTarget.style.setProperty('--brilho-y', `${event.clientY - caixa.top}px`)
  }
  const aoFocar = (event: FocusEvent<HTMLElement>) => {
    if (event.currentTarget.matches(':focus-visible')) setFocoPeloTeclado(true)
  }

  const unidade = (
    <span className="text-unidade text-neutral-400 transition-colors duration-250 ease-out group-data-ativo:text-primary-500">
      {item.unidade}
    </span>
  )

  return (
    <motion.div
      variants={entrada.card}
      custom={indice}
      initial={reduzirMovimento ? false : 'oculto'}
      whileInView="visivel"
      viewport={viewport}
      onViewportEnter={() => setEntrou(true)}
      className={cn('porque-numero', `porque-numero-${indice + 1}`)}
    >
      <motion.article
        ref={cardRef}
        tabIndex={0}
        initial={false}
        animate={movimento ? 'ativo' : 'repouso'}
        variants={{ repouso: { y: 0, scale: 1, transition: saida }, ativo: { y: -4, scale: 1.02, transition: mola } }}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setMouseEmCima(true)}
        onPointerLeave={() => setMouseEmCima(false)}
        onPointerMove={aoMover}
        onFocus={aoFocar}
        onBlur={() => setFocoPeloTeclado(false)}
        data-ativo={ativo || undefined}
        className={cn(
          'group relative flex h-full flex-col justify-between gap-16 overflow-hidden rounded-2xl border border-black/5 bg-neutral-0 p-24',
          'transition-[border-color,box-shadow] duration-250 ease-out data-ativo:border-primary-500/30 data-ativo:shadow-destaque',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'porque-brilho pointer-events-none absolute inset-0 transition-opacity duration-250 ease-out',
            brilho ? 'opacity-100' : 'opacity-0',
          )}
        />

        <div className="relative flex items-center justify-between gap-8">
          <span className="font-mono text-rotulo-mono tracking-mono text-neutral-400 uppercase transition-colors duration-250 ease-out group-data-ativo:text-primary-500">
            {item.rotulo}
          </span>
          <motion.span
            variants={{ repouso: { rotate: 0, scale: 1, transition: saida }, ativo: { rotate: 8, scale: 1.15, transition: mola } }}
            className="flex text-neutral-400 transition-colors duration-250 ease-out group-data-ativo:text-primary-500"
          >
            <Icon icon={item.icone} />
          </motion.span>
        </div>

        <p className="relative font-display text-numero tracking-numero whitespace-nowrap text-neutral-900 tabular-nums">
          <span aria-hidden="true">
            {item.unidadeAntes ? (
              <>
                {unidade} {numero}
              </>
            ) : (
              <>
                {numero} {unidade}
              </>
            )}
          </span>
          <span className="sr-only">{item.leitura}</span>
        </p>

        <div className="relative flex flex-col gap-12">
          <span aria-hidden="true" className="relative h-px w-full bg-black/6">
            <motion.span
              initial={false}
              animate={{ scaleX: ativo ? 1 : 0 }}
              transition={reduzirMovimento ? { duration: 0 } : ativo ? { duration: 0.4, ease } : saida}
              className="absolute inset-0 origin-left bg-primary-500"
            />
          </span>
          <p className="text-body-sm text-neutral-500">{item.legenda}</p>
        </div>
      </motion.article>
    </motion.div>
  )
}

/** Foto com o cartão "Ajustes aplicados"; no hover a foto aproxima e o cartão sobe. */
function CardFoto({ entrada, inicial }: { entrada: Entrada; inicial: false | 'oculto' }) {
  return (
    <motion.div
      variants={entrada.foto}
      initial={inicial}
      whileInView="visivel"
      viewport={viewport}
      className="porque-foto group bg-primary-50"
    >
      <motion.div variants={entrada.zoom} className="absolute inset-0">
        <img
          src={porque.foto.src}
          width={porque.foto.largura}
          height={porque.foto.altura}
          alt={porque.foto.alt}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-600 ease-out motion-safe:group-hover:scale-104"
        />
      </motion.div>

      {/* Ilustração do que acontece depois da análise: a foto já tem o texto alternativo. */}
      <motion.div variants={entrada.cartao} aria-hidden="true" className="absolute inset-x-16 bottom-16">
        <div className="rounded-16 bg-neutral-0 p-14 shadow-md transition-transform duration-250 ease-out motion-safe:group-hover:-translate-y-4">
          <div className="flex items-center justify-between pb-8">
            <span className="text-label text-neutral-900">{porque.ajustes.titulo}</span>
            <span className="group/ver flex items-center text-caption font-medium text-primary-500">
              {porque.ajustes.verTodos}
              <span className="max-w-0 overflow-hidden opacity-0 transition-[max-width,opacity,translate] duration-250 ease-out group-hover/ver:max-w-12 group-hover/ver:opacity-100 motion-safe:group-hover/ver:translate-x-4">
                &nbsp;→
              </span>
            </span>
          </div>
          <ul>
            {porque.ajustes.itens.map((item, indice) => (
              <LinhaAjuste key={item.titulo} {...item} indice={indice} entrada={entrada} />
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}

/** Linha do cartão: aparece e conta de +0 até os pontos do ajuste. No celular, só as 2 primeiras. */
function LinhaAjuste({
  titulo,
  local,
  pontos,
  indice,
  entrada,
}: {
  titulo: string
  local: string
  pontos: number
  indice: number
  entrada: Entrada
}) {
  const reduzirMovimento = usePrefersReducedMotion()
  const [contar, setContar] = useState(reduzirMovimento)
  const valor = Math.round(useCountUp(contar ? pontos : 0, 500))

  return (
    <motion.li
      variants={entrada.linhaAjuste}
      custom={indice}
      onAnimationComplete={(definicao) => definicao === 'visivel' && setContar(true)}
      className={cn('border-t border-black/6', indice === 2 && 'max-md:hidden')}
    >
      <div className="group/linha -mx-6 flex items-center gap-12 rounded-md px-6 py-6 transition-colors duration-200 ease-out hover:bg-primary-50">
        <span className="flex size-28 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-500">
          <Icon
            icon={MagicStar}
            tamanho={14}
            className="transition-transform duration-250 ease-out motion-safe:group-hover/linha:rotate-20"
          />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="truncate text-label-sm text-neutral-900">{titulo}</span>
          <span className="truncate text-caption text-neutral-400">{local}</span>
        </span>
        <span className="font-mono text-valor-mono text-green-700 tabular-nums">+{valor}</span>
      </div>
    </motion.li>
  )
}

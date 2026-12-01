import { ArrowLeft, ArrowRight } from 'iconsax-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MensagemLogin } from '../../data/login'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { cn } from '../../lib/cn'
import { Icon } from '../ui/Icon'

const INTERVALO_MS = 6000
const RAIO = 16

/**
 * Contorno do cartão (Figma): retângulo de cantos 16 com um recorte no canto
 * inferior direito, onde ficam as setas. O recorte é um retângulo arredondado
 * de 104 × 56 que passa 8px das bordas, por isso encontra o cartão em quina.
 */
function contorno(w: number, h: number) {
  const r = RAIO
  return [
    `M ${r} 0 H ${w - r} A ${r} ${r} 0 0 1 ${w} ${r}`,
    `V ${h - 45.86} A ${r} ${r} 0 0 0 ${w - 8} ${h - 48}`,
    `H ${w - 80} A ${r} ${r} 0 0 0 ${w - 96} ${h - 32}`,
    `V ${h - 8} A ${r} ${r} 0 0 0 ${w - 93.86} ${h}`,
    `H ${r} A ${r} ${r} 0 0 1 0 ${h - r} V ${r} A ${r} ${r} 0 0 1 ${r} 0 Z`,
  ].join(' ')
}

type CartaoVidroProps = {
  mensagens: MensagemLogin[]
  className?: string
}

/** Cartão de vidro com mensagens que trocam pelas setas e sozinhas a cada 6 s. */
export function CartaoVidro({ mensagens, className }: CartaoVidroProps) {
  const [atual, setAtual] = useState(0)
  const [pausado, setPausado] = useState(false)
  const [tamanho, setTamanho] = useState({ w: 0, h: 0 })
  const cartaoRef = useRef<HTMLDivElement>(null)
  const reduzirMovimento = usePrefersReducedMotion()
  const total = mensagens.length
  const automatico = !pausado && !reduzirMovimento

  useLayoutEffect(() => {
    const el = cartaoRef.current
    if (!el) return
    const medir = () => setTamanho({ w: el.offsetWidth, h: el.offsetHeight })
    medir()
    const observer = new ResizeObserver(medir)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Recomeça a contagem a cada troca (também quando a pessoa usa as setas).
  useEffect(() => {
    if (!automatico) return
    const timer = window.setTimeout(() => setAtual((i) => (i + 1) % total), INTERVALO_MS)
    return () => window.clearTimeout(timer)
  }, [automatico, atual, total])

  const ir = (passo: number) => setAtual((i) => (i + passo + total) % total)
  const mensagem = mensagens[atual]
  const pronto = tamanho.w > 0

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Por que usar o Fitcheck"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPausado(false)
      }}
      className={cn('relative w-full max-w-cartao-vidro', className)}
    >
      <div
        ref={cartaoRef}
        className={cn('relative h-140 bg-neutral-0/40 px-20 pt-20 backdrop-blur-glass', !pronto && 'rounded-16')}
        style={pronto ? { clipPath: `path('${contorno(tamanho.w, tamanho.h)}')` } : undefined}
      >
        {pronto && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 text-neutral-0/60"
            width={tamanho.w}
            height={tamanho.h}
          >
            {/* Traço de 2px recortado pelo próprio contorno: sobra 1px por dentro. */}
            <path d={contorno(tamanho.w, tamanho.h)} fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}

        {/* Só anuncia a troca quando a pessoa está interagindo (não a cada 6 s). */}
        <div aria-live={automatico ? 'off' : 'polite'} aria-atomic="true">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={atual}
              role="group"
              aria-roledescription="slide"
              aria-label={`${atual + 1} de ${total}`}
              initial={{ opacity: 0, x: reduzirMovimento ? 0 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduzirMovimento ? 0 : -12 }}
              transition={reduzirMovimento ? { duration: 0 } : { duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
              className="flex flex-col gap-12"
            >
              <ul className="flex flex-wrap gap-8">
                {mensagem.selos.map((selo) => (
                  <li key={selo} className="rounded-full bg-neutral-0/50 px-14 py-8 text-body-sm text-neutral-900">
                    {selo}
                  </li>
                ))}
              </ul>
              <p className="text-body-sm text-neutral-700">{mensagem.texto}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 flex gap-8">
        <BotaoSeta rotulo="Mensagem anterior" icone={ArrowLeft} onClick={() => ir(-1)} />
        <BotaoSeta rotulo="Próxima mensagem" icone={ArrowRight} onClick={() => ir(1)} />
      </div>
    </section>
  )
}

function BotaoSeta({ rotulo, icone, onClick }: { rotulo: string; icone: typeof ArrowLeft; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      className={cn(
        'flex size-40 cursor-pointer items-center justify-center rounded-full border border-neutral-0/70 bg-neutral-0/60 text-neutral-700 backdrop-blur-glass',
        'transition-colors duration-200 ease-apple hover:bg-neutral-0/90',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400',
      )}
    >
      <Icon icon={icone} />
    </button>
  )
}

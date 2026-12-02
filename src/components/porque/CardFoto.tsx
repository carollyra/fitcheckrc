import { motion, type Variants } from 'framer-motion'
import { porque } from '../../data/porque'
import { tomDaNota } from '../../lib/nota'
import { MiniAnel } from '../MiniAnel'
import type { StatusSugestao } from './CardAntesDepois'

type CardFotoProps = {
  /** Com a sugestão aplicada, a nota do chip sobe de 64 para 72. */
  status: StatusSugestao
  reduzirMovimento: boolean
}

/** Card da foto: sobe com fade ao entrar na tela e o chip da nota chega logo depois. */
export function CardFoto({ status, reduzirMovimento }: CardFotoProps) {
  const { foto } = porque
  const nota = status === 'aplicado' ? porque.nota.aplicada : porque.nota.inicial
  const semMovimento = { duration: 0 }

  const cartao: Variants = {
    oculto: { opacity: 0, y: 16 },
    visivel: { opacity: 1, y: 0, transition: reduzirMovimento ? semMovimento : { duration: 0.6, ease: 'easeOut' } },
  }
  const chip: Variants = {
    oculto: { opacity: 0, y: 8 },
    visivel: {
      opacity: 1,
      y: 0,
      transition: reduzirMovimento ? semMovimento : { duration: 0.5, delay: 0.35, ease: 'easeOut' },
    },
  }

  return (
    <motion.figure
      variants={cartao}
      initial={reduzirMovimento ? false : 'oculto'}
      whileInView="visivel"
      viewport={{ once: true, amount: 0.3 }}
      className="relative isolate min-h-bento overflow-hidden rounded-2xl bg-primary-50"
    >
      <img
        src={foto.src}
        width={foto.largura}
        height={foto.altura}
        alt="Mulher sorri enquanto lê um currículo impresso."
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover object-top md:object-center"
      />

      <motion.div
        variants={chip}
        className="vidro absolute top-24 right-16 flex items-center gap-10 rounded-xl px-14 py-10"
      >
        <MiniAnel valor={nota.valor} tom={tomDaNota(nota.valor)} />
        <span aria-hidden="true" className="flex flex-col">
          <span className="text-label text-neutral-900">Aderência</span>
          <span key={nota.apoio} className="animate-fade-in text-caption text-neutral-500">
            {nota.apoio}
          </span>
        </span>
        <span className="sr-only">
          Aderência {nota.valor}, {nota.apoio}
        </span>
      </motion.div>

      {/* Card de vidro sobre a base da foto: largura da foto no celular e no tablet, do texto no desktop.
          O apoio fica em neutral-700 para manter 4,5:1 sobre as partes mais escuras da foto. */}
      <figcaption className="vidro absolute inset-x-16 bottom-16 flex flex-col gap-4 rounded-xl px-14 py-10 lg:right-auto lg:bottom-24 lg:left-24">
        <h3 className="font-display text-title text-neutral-900">{foto.titulo}</h3>
        <p className="text-body-sm text-neutral-700">{foto.texto}</p>
      </figcaption>
    </motion.figure>
  )
}

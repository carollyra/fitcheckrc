import { motion, useReducedMotion } from 'framer-motion'
import { FAQ } from '../../ds/patterns/FAQ'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'
import { perguntas } from '../dados/perguntas'

const ID = 'perguntas'

export function Perguntas() {
  const reduzir = useReducedMotion()

  return (
    <SecaoPagina
      id={ID}
      eyebrow="Perguntas"
      title={
        <>
          Perguntas <span className="ds-destaque">frequentes</span>
        </>
      }
      description="O que as pessoas mais perguntam antes de ajustar o primeiro currículo."
    >
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
      >
        {/* O título vem do SecaoPagina; o pattern entra só com as perguntas. */}
        <FAQ layout="colunas" header={false} aria-labelledby={`${ID}-titulo`} items={perguntas} defaultOpen={null} />
      </motion.div>
    </SecaoPagina>
  )
}

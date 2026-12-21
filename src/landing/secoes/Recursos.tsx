import { motion, useReducedMotion } from 'framer-motion'
import { BentoFitcheck } from '../../ds/patterns/GridBento'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'
import { irParaCampoDaVaga } from '../foco'

export function Recursos() {
  const reduzir = useReducedMotion()

  return (
    <SecaoPagina
      id="recursos"
      eyebrow="Recursos"
      title={
        <>
          Da nota ao currículo <span className="ds-destaque">pronto para enviar</span>
        </>
      }
      description="A análise mostra o que a vaga pede, o chat ajusta com você e cada candidatura fica com a sua versão. Tudo a partir do que você já escreveu."
    >
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
      >
        <BentoFitcheck onStart={irParaCampoDaVaga} />
      </motion.div>
    </SecaoPagina>
  )
}

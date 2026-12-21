import { motion, useReducedMotion } from 'framer-motion'
import { BarrasComparacao, type BarraComparacao } from '../../ds/components/BarrasComparacao'
import { Card } from '../../ds/components/Card'
import { Tabs } from '../../ds/components/Tabs'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'
import { porque } from '../../data/porque'

const { triagem, versoes } = porque
const TOTAL_PALAVRAS = triagem.palavras.length
/** A frase da home promete a nota em cerca de 10 segundos. */
const SEGUNDOS_ATE_A_NOTA = 10

const NOTA_EXEMPLO = 'Exemplo ilustrativo · vaga de Product Designer Pleno'

type Aba = {
  value: string
  label: string
  /** O que as barras medem, para leitores de tela. */
  medida: string
  leitura: string
  max: number
  format: (valor: number) => string
  barras: BarraComparacao[]
}

const escreverTempo = (segundos: number) => (segundos < 60 ? `${Math.round(segundos)} s` : `${Math.round(segundos / 60)} min`)

// Só entram números que o produto já mostra. O que não tem número real vai marcado como exemplo.
const ABAS: Aba[] = [
  {
    value: 'aderencia',
    label: 'Aderência',
    medida: 'Nota de aderência à vaga, de 0 a 100',
    leitura: 'O currículo ajustado responde ao que a vaga pede. No genérico, parte da sua experiência fica sem o nome que a vaga usa.',
    max: 100,
    format: (valor) => `${Math.round(valor)}/100`,
    barras: [
      { label: 'Currículo Fitcheck', value: versoes.lista[0].nota, tone: 'marca' },
      { label: 'Currículo genérico', value: 52, tone: 'neutro', illustrative: true },
    ],
  },
  {
    value: 'palavras',
    label: 'Palavras-chave da vaga',
    medida: 'Palavras-chave da vaga encontradas na triagem',
    leitura: 'Muitas empresas filtram currículos por palavras-chave. O Fitcheck usa a linguagem da vaga para o seu passar.',
    max: TOTAL_PALAVRAS,
    format: (valor) => `${Math.round(valor)} de ${TOTAL_PALAVRAS}`,
    barras: [
      { label: 'Currículo Fitcheck', value: TOTAL_PALAVRAS, tone: 'marca' },
      { label: 'Currículo genérico', value: triagem.generico.encontradas.length, tone: 'neutro' },
    ],
  },
  {
    value: 'tempo',
    label: 'Tempo para adaptar',
    medida: 'Tempo para adaptar o currículo a uma vaga',
    leitura: 'Com o Fitcheck, a nota de aderência aparece em cerca de 10 segundos. Reescrever à mão, vaga por vaga, toma bem mais do seu tempo.',
    max: 40 * 60,
    format: escreverTempo,
    barras: [
      { label: 'Fitcheck, até ver a nota', value: SEGUNDOS_ATE_A_NOTA, tone: 'marca' },
      { label: 'Currículo genérico, adaptado à mão', value: 40 * 60, tone: 'neutro', illustrative: true },
    ],
  },
]

/** Seção 6: Fitcheck e currículo genérico lado a lado, em três medidas. */
export function Comparacao() {
  const reduzir = useReducedMotion()

  return (
    <SecaoPagina
      id="comparacao"
      eyebrow="Comparação"
      align="left"
      title={
        <>
          <span className="ds-destaque">Fitcheck</span> × currículo genérico
        </>
      }
      description="O mesmo histórico, lido pela mesma vaga. A diferença está em falar a língua que a vaga usa."
    >
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
      >
        <Tabs
          variant="pill"
          label="Medidas da comparação"
          className="gap-24"
          // Os três painéis têm a mesma estrutura: ao trocar de aba as barras continuam montadas e animam até o novo valor.
          items={ABAS.map((aba) => ({
            value: aba.value,
            label: aba.label,
            content: (
              <Card padding="lg" className="md:p-48">
                <div className="grid items-center gap-32 md:grid-cols-5 md:gap-64">
                  <p className="text-ds-corpo font-semibold text-ds-strong md:col-span-2 md:text-ds-texto-grande md:font-semibold">{aba.leitura}</p>
                  <BarrasComparacao
                    className="md:col-span-3"
                    label={aba.medida}
                    items={aba.barras}
                    max={aba.max}
                    format={aba.format}
                    note={NOTA_EXEMPLO}
                  />
                </div>
              </Card>
            ),
          }))}
        />
      </motion.div>
    </SecaoPagina>
  )
}

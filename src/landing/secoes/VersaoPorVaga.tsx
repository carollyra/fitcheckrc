import { motion, useReducedMotion } from 'framer-motion'
import { porque, type VersaoCurriculo } from '../../data/porque'
import { CartaoCurriculo3D, type CartaoFinish, type CartaoItem } from '../../ds/components/CartaoCurriculo3D'
import { ScoreRing } from '../../ds/components/ScoreRing'
import { CarrosselPerspectiva } from '../../ds/patterns/CarrosselPerspectiva'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { molaSuave } from '../../ds/tokens/motion'

type Versao = {
  empresa: string
  cargo: string
  nota: number
  acabamento: CartaoFinish
  documento: string
  linhas: CartaoItem[]
  palavras: string[]
}

const { pessoa, lista, rotuloNota } = porque.versoes
const etapa = porque.etapas.find(({ id }) => id === 'versoes')
/** O cartão desliga a própria inclinação: quem gira é o carrossel. */
const RETO = { x: 0, y: 0 }

const comMaiuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1)

/** O resumo da versão vira duas linhas do documento, uma para cada trecho que o Fitcheck destacou. */
function linhasDoResumo(resumo: VersaoCurriculo['resumo']): CartaoItem[] {
  const segundo = resumo.findIndex((trecho, indice) => trecho.destaque && resumo.slice(0, indice).some((anterior) => anterior.destaque))
  if (segundo < 0) return [resumo.map((trecho) => trecho.texto).join('')]
  // O conector entre os dois destaques (" e ") fica de fora.
  const partes = [resumo.slice(0, segundo - 1), resumo.slice(segundo)]
  return partes.map((parte) => {
    const destaque = parte.find((trecho) => trecho.destaque)?.texto
    return {
      text: comMaiuscula(parte.map((trecho) => trecho.texto).join('').trim()),
      // Se a linha começa no destaque, ele ganha a mesma maiúscula para continuar casando com o texto.
      highlight: destaque && parte[0].destaque ? comMaiuscula(destaque) : destaque,
    }
  })
}

const ACABAMENTOS: Record<string, CartaoFinish> = { Nubank: 'claro', iFood: 'espectro', Itaú: 'escuro' }

const reais: Versao[] = lista.map((versao, indice) => ({
  empresa: versao.empresa,
  cargo: versao.cargo.split(' · ')[0],
  nota: versao.nota,
  acabamento: ACABAMENTOS[versao.empresa] ?? 'claro',
  documento: `CV-042${7 + indice}`,
  linhas: linhasDoResumo(versao.resumo),
  palavras: versao.destaques,
}))

/** Vagas de exemplo que completam o carrossel, com notas ilustrativas. */
const exemplos: Versao[] = [
  {
    empresa: 'Mercado Livre',
    cargo: 'Product designer',
    nota: 84,
    acabamento: 'vidro',
    documento: 'CV-0426',
    linhas: [
      { text: 'Designer de produto com foco em fluxos de compra', highlight: 'fluxos de compra' },
      { text: 'Pesquisa com usuários para priorizar o que entra no produto.', highlight: 'Pesquisa com usuários' },
    ],
    palavras: ['Pesquisa', 'Figma', 'Mobile'],
  },
  {
    empresa: 'Stone',
    cargo: 'UX designer pleno',
    nota: 93,
    acabamento: 'blueprint',
    documento: 'CV-0425',
    linhas: [
      { text: 'Designer com experiência em design system', highlight: 'design system' },
      { text: 'Métricas de impacto para acompanhar cada entrega.', highlight: 'Métricas de impacto' },
    ],
    palavras: ['Design system', 'Métricas', 'Acessibilidade'],
  },
]

// As três versões reais ficam no meio; o carrossel abre na primeira delas com vizinhos dos dois lados.
const VERSOES: Versao[] = [exemplos[0], ...reais, exemplos[1]]
const INICIAL = 2

const arquivoDe = (empresa: string) =>
  `curriculo-${empresa
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/\s+/g, '-')}.pdf`

export function VersaoPorVaga() {
  const reduzir = useReducedMotion()

  return (
    <SecaoPagina
      id="versoes"
      eyebrow="Uma versão por vaga"
      title={
        <>
          Cada vaga pede <span className="ds-destaque">uma coisa</span>
        </>
      }
      description={etapa?.texto}
      width="cheia"
      className="overflow-x-clip"
    >
      <motion.div
        initial={reduzir ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={molaSuave}
        className="flex flex-col items-center gap-24"
      >
        <CarrosselPerspectiva
          aria-label="Versões do currículo, uma por vaga"
          items={VERSOES}
          defaultIndex={INICIAL}
          getKey={(versao) => versao.empresa}
          getItemLabel={(versao) => `${versao.empresa}, ${versao.cargo}, ${rotuloNota.toLowerCase()} ${versao.nota}`}
          renderItem={(versao) => (
            <CartaoCurriculo3D
              size="lg"
              finish={versao.acabamento}
              tilt={RETO}
              docId={versao.documento}
              company={versao.empresa}
              jobTitle={versao.cargo}
              name={pessoa.nome}
              role="Designer de produto"
              score={versao.nota}
              items={versao.linhas}
              tags={versao.palavras}
              chip={null}
              fileName={arquivoDe(versao.empresa)}
            />
          )}
          renderCaption={(versao) => (
            <div className="flex items-center gap-12 text-left">
              <ScoreRing value={versao.nota} size="sm" aria-label={`${rotuloNota}: ${versao.nota} de 100`} />
              <div className="flex min-w-0 flex-col gap-2">
                <p className="ds-rotulo text-ds-fg">{versao.empresa}</p>
                <p className="font-ds-mono text-ds-caption1 text-ds-fg-muted">{versao.cargo}</p>
              </div>
            </div>
          )}
        />
        <p className="px-20 text-center font-ds-mono text-ds-caption1 text-ds-fg-subtle">Currículos de exemplo, com notas ilustrativas.</p>
      </motion.div>
    </SecaoPagina>
  )
}

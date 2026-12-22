import { CenaCarteira, CenaDados, CenaEnvio, CenaNota, CenaVersoes } from '../../ds/patterns/CenasBeneficios'
import { PalcoRolagem, type ContextoEtapaPalco, type EtapaPalco } from '../../ds/patterns/PalcoRolagem'
import { LIMITE_DIARIO } from '../../state/limite-context'

const BENEFICIOS: EtapaPalco[] = [
  { id: 'gratis', title: 'Grátis, sem cartão', description: `Guarde o cartão. ${LIMITE_DIARIO} análises grátis por dia.` },
  { id: 'dados', title: 'Seus dados ficam com você', description: 'CPF, telefone e endereço saem do currículo antes da análise.' },
  { id: 'nota', title: 'Nota em segundos', description: 'A nota de aderência à vaga aparece em cerca de 10 segundos.' },
  { id: 'versoes', title: 'Uma versão por vaga', description: 'Cada vaga fica com o seu currículo, sem misturar versões.' },
  { id: 'envio', title: 'Pronto para enviar', description: 'Baixe o currículo ajustado em PDF e envie.' },
]

/** Altura da barra de navegação flutuante: o palco centraliza o conteúdo abaixo dela. */
const ALTURA_NAVEGACAO = 80

function cena(etapa: EtapaPalco, _indice: number, contexto: ContextoEtapaPalco) {
  switch (etapa.id) {
    case 'gratis':
      return <CenaCarteira t={contexto.progress} />
    case 'dados':
      return <CenaDados t={contexto.progress} />
    case 'nota':
      return <CenaNota t={contexto.progress} />
    case 'versoes':
      return <CenaVersoes t={contexto.progress} />
    default:
      return <CenaEnvio t={contexto.progress} />
  }
}

/** Benefícios: cinco cenas contadas pela rolagem, com o palco preso na tela. */
export function Beneficios() {
  return (
    <section id="recursos" aria-labelledby="beneficios-titulo" className="pb-96 @tela-md:pb-160">
      <h2 id="beneficios-titulo" className="sr-only">
        Benefícios
      </h2>
      <PalcoRolagem steps={BENEFICIOS} renderCard={cena} offsetTop={ALTURA_NAVEGACAO} label="Benefícios do Fitcheck" />
    </section>
  )
}

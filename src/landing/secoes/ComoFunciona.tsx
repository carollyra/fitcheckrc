import { porque } from '../../data/porque'
import { PalcoRolagem, type ContextoEtapaPalco, type EtapaPalco } from '../../ds/patterns/PalcoRolagem'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { CenaEntrevista, CenaTriagem, CenaValoriza, CenaVersoes } from './comoFuncionaCenas'

const ETAPAS: EtapaPalco[] = porque.etapas.map((etapa) => ({
  id: etapa.id,
  title: etapa.titulo,
  heading: etapa.chamada,
  description: etapa.texto,
}))

/** Altura da barra de navegação presa no topo: o palco centraliza o conteúdo abaixo dela. */
const ALTURA_NAVEGACAO = 64

function cenaDaEtapa(etapa: EtapaPalco, _indice: number, contexto: ContextoEtapaPalco) {
  switch (etapa.id) {
    case 'triagem':
      return <CenaTriagem t={contexto.progress} />
    case 'valoriza':
      return <CenaValoriza t={contexto.progress} />
    case 'versoes':
      return <CenaVersoes t={contexto.progress} estatico={contexto.static} irPara={contexto.goTo} />
    default:
      return <CenaEntrevista t={contexto.progress} />
  }
}

/** Como funciona: quatro etapas contadas pela rolagem, com o palco preso na tela. */
export function ComoFunciona() {
  const [linha1, linha2] = porque.titulo
  return (
    <SecaoPagina
      id="como-funciona"
      eyebrow="Como funciona"
      title={
        <>
          {linha1} <span className="ds-destaque">{linha2}</span>
        </>
      }
      width="cheia"
    >
      <PalcoRolagem steps={ETAPAS} renderCard={cenaDaEtapa} border="espectro" offsetTop={ALTURA_NAVEGACAO} label="Etapas de como funciona" />
    </SecaoPagina>
  )
}

import { BolhaFala } from '../../ds/components/BolhaFala'
import { Button } from '../../ds/components/Button'
import { Brilho } from '../../ds/formas/Brilho'
import { MapaConexoes, type MapaConexoesItem, type MapaConexoesPosition } from '../../ds/patterns/MapaConexoes'
import { SecaoPagina } from '../../ds/patterns/SecaoPagina'
import { dores, type Dor } from '../../data/dores'
import { irParaCampoDaVaga } from '../foco'

/** Onde cada fala fica no mapa: três de cada lado, desencontradas, com o Fitcheck no meio. */
const posicoes: Record<Dor['id'], MapaConexoesPosition> = {
  julia: { x: 3, y: 13, anchor: 'left' },
  camila: { x: 0, y: 51, anchor: 'left' },
  marina: { x: 5, y: 88, anchor: 'left' },
  rafael: { x: 99, y: 11, anchor: 'right' },
  lucas: { x: 100, y: 47, anchor: 'right' },
  pedro: { x: 96, y: 85, anchor: 'right' },
}

const itens: MapaConexoesItem[] = dores.itens.map((dor) => {
  const [nome, area] = dor.quem.split(' · ')
  return {
    id: dor.id,
    position: posicoes[dor.id],
    float: { duration: dor.ciclo, delay: dor.fase },
    content: ({ active }) => (
      <BolhaFala name={nome} detail={area} avatarSrc={`/avatares/${dor.id}.webp`} elevated={active} className="h-full">
        {dor.fala}
      </BolhaFala>
    ),
  }
})

const [parte1, parte2] = dores.titulo

/** Seção "Soa familiar?": as falas de quem procura emprego, todas ligadas à resposta do Fitcheck. */
export function Dores() {
  return (
    <SecaoPagina
      id="dores"
      eyebrow={dores.rotulo}
      title={
        <>
          <span className="block">{parte1}</span>
          <span className="ds-destaque block">{parte2}</span>
        </>
      }
    >
      <MapaConexoes
        aria-label="O que a gente ouve de quem procura emprego"
        items={itens}
        itemMaxWidth={296}
        centerMaxWidth={248}
        center={
          <BolhaFala name={dores.resposta.quem} variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
            {dores.resposta.fala}
          </BolhaFala>
        }
      />
      <div className="mt-40 flex justify-center lg:mt-24">
        <Button size="lg" onClick={irParaCampoDaVaga}>
          {dores.botao}
        </Button>
      </div>
    </SecaoPagina>
  )
}

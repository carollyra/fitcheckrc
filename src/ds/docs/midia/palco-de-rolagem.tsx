import { useRef } from 'react'
import { CenaCarteira, CenaDados, CenaEnvio, CenaNota, CenaVersoes } from '../../patterns/CenasBeneficios'
import { PalcoRolagem, type ContextoEtapaPalco, type EtapaPalco } from '../../patterns/PalcoRolagem'
import type { ComponenteDoc } from '../tipos'

const ETAPAS: EtapaPalco[] = [
  { id: 'gratis', title: 'Grátis, sem cartão', description: 'Guarde o cartão. 3 análises grátis por dia.' },
  { id: 'dados', title: 'Seus dados ficam com você', description: 'CPF, telefone e endereço saem do currículo antes da análise.' },
  { id: 'nota', title: 'Nota em segundos', description: 'A nota de aderência à vaga aparece em cerca de 10 segundos.' },
  { id: 'versoes', title: 'Uma versão por vaga', description: 'Cada vaga fica com o seu currículo, sem misturar versões.' },
  { id: 'envio', title: 'Pronto para enviar', description: 'Baixe o currículo ajustado em PDF e envie.' },
]

const CENAS = [CenaCarteira, CenaDados, CenaNota, CenaVersoes, CenaEnvio]

function cena(_etapa: EtapaPalco, indice: number, contexto: ContextoEtapaPalco) {
  const Cena = CENAS[indice]
  return <Cena t={contexto.progress} />
}

function Demo() {
  const caixa = useRef<HTMLDivElement>(null)
  return (
    <div ref={caixa} tabIndex={0} role="region" aria-label="Demonstração do palco de rolagem" className="ds-foco h-[680px] w-full overflow-y-auto rounded-ds-md">
      <PalcoRolagem steps={ETAPAS} renderCard={cena} scrollContainer={caixa} cardHeight={420} label="Benefícios do Fitcheck" />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'palco-de-rolagem',
  titulo: 'Palco de rolagem',
  descricao: 'Tela travada que conta uma história: a lista anda à esquerda e a cena de cada etapa acompanha a rolagem.',
  grupo: 'Mídia',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Demo,
    disposicao: 'livre',
    codigo: `
<PalcoRolagem
  steps={[
    { id: 'gratis', title: 'Grátis, sem cartão', description: 'Guarde o cartão. 3 análises grátis por dia.' },
    { id: 'dados', title: 'Seus dados ficam com você', description: 'CPF, telefone e endereço saem do currículo antes da análise.' },
  ]}
  renderCard={(etapa, indice, { progress }) => (indice === 0 ? <CenaCarteira t={progress} /> : <CenaDados t={progress} />)}
/>
`,
  },
  Vitrine: () => (
    <div className="flex w-[230px] flex-col gap-6">
      <span className="text-ds-legenda font-semibold text-ds-strong">Grátis, sem cartão</span>
      <span className="text-ds-legenda font-semibold text-ds-faint">Seus dados ficam com você</span>
      <span className="text-ds-legenda font-semibold text-ds-faint">Nota em segundos</span>
      <span className="mt-6 h-2 w-full overflow-hidden rounded-ds-full bg-ds-hairline">
        <span className="block h-full w-1/5 bg-ds-strong" />
      </span>
    </div>
  ),
  instalacao: {
    principal: `import { PalcoRolagem, CenaCarteira } from '@/ds'`,
    granular: `import { PalcoRolagem } from '@/ds/patterns/PalcoRolagem'\nimport { CenaCarteira } from '@/ds/patterns/CenasBeneficios'`,
  },
  uso: `
import { PalcoRolagem, CenaNota, type EtapaPalco } from '@/ds'

const etapas: EtapaPalco[] = [{ id: 'nota', title: 'Nota em segundos', description: 'A nota aparece em cerca de 10 segundos.' }]

export function Beneficios() {
  return <PalcoRolagem steps={etapas} renderCard={(_etapa, _indice, { progress }) => <CenaNota t={progress} />} />
}
`,
  quandoUsar: ['Para apresentar de três a seis benefícios ou etapas, um por vez.', 'Quando cada item merece uma cena própria.'],
  quandoNaoUsar: ['Para uma lista que precisa ser comparada de relance: use Grid.', 'Com mais de seis etapas: a rolagem fica longa demais.', 'Dentro de diálogos.'],
  exemplos: [
    {
      titulo: 'Dentro de um contêiner com rolagem',
      descricao: 'Com scrollContainer, o palco segue a rolagem de uma caixa em vez da janela. Role dentro da moldura.',
      disposicao: 'livre',
      codigo: `
const caixa = useRef<HTMLDivElement>(null)

<div ref={caixa} className="h-[680px] overflow-y-auto">
  <PalcoRolagem steps={etapas} renderCard={cena} scrollContainer={caixa} cardHeight={420} />
</div>
`,
      Preview: Demo,
    },
  ],
  secoes: [
    {
      titulo: 'Cenas de benefício',
      descricao: 'Cinco cenas prontas. Cada uma recebe t, o progresso da própria etapa de 0 a 1, e deriva tudo dele.',
      topicos: [
        {
          titulo: 'As cenas',
          tabela: {
            colunas: ['Cena', 'O que acontece'],
            linhas: [
              ['CenaCarteira', 'O cartão flutua, gira e volta para a carteira, que se fecha.'],
              ['CenaDados', 'CPF, telefone e endereço são cobertos por tarjas e a folha segue para a análise.'],
              ['CenaNota', 'O cronômetro gira até uns 10 segundos e vira o anel da nota, que enche até 86.'],
              ['CenaVersoes', 'Três cartões-currículo se abrem em leque; o do meio sobe.'],
              ['CenaEnvio', 'A folha sai do envelope com o selo do arquivo e o aviso de download.'],
            ],
          },
        },
        {
          titulo: 'Regra das cenas',
          texto: 'Nada anda por tempo. A cena avança ao descer, volta ao subir e para quando a rolagem para. Só transform e opacity.',
        },
      ],
    },
    {
      titulo: 'Comportamento',
      topicos: [
        { titulo: 'Desktop', texto: 'A lista fica à esquerda: o item em foco em strong, os outros em faint, com a cor interpolada pela rolagem. Clicar num item rola até a etapa dele.' },
        { titulo: 'Celular', texto: 'A lista vira o título da etapa atual acima do palco, com um indicador de pontos.' },
        { titulo: 'Suavização', texto: 'O progresso passa por uma mola antes de chegar às cenas, então a roda do mouse em degraus não faz nada pular.' },
      ],
    },
  ],
  acessibilidade: [
    { titulo: 'Lista de etapas', texto: 'Os títulos são botões numa lista ordenada com nome acessível; o atual leva aria-current="step".' },
    { titulo: 'Cenas decorativas', texto: 'As cenas levam aria-hidden. O que elas contam está no título e na legenda da etapa.' },
    { titulo: 'Movimento reduzido', texto: 'Sem palco preso: as etapas aparecem empilhadas, cada uma no estado final.' },
    {
      titulo: 'Teclado',
      tabela: { colunas: ['Tecla', 'Efeito'], linhas: [['Tab', 'Anda pelos títulos das etapas.'], ['Enter ou Espaço', 'Rola até a etapa do título em foco.']] },
    },
  ],
  api: [
    {
      nome: 'PalcoRolagem',
      props: [
        { nome: 'steps', tipo: 'EtapaPalco[]', obrigatoria: true, descricao: 'Etapas: id, title, heading e description.' },
        { nome: 'renderCard', tipo: '(step, index, context) => ReactNode', obrigatoria: true, descricao: 'Cena de cada etapa. context.progress é o progresso local, de 0 a 1.' },
        { nome: 'stepLength', tipo: 'number', padrao: '125', descricao: 'Rolagem de cada etapa, em % da altura da janela.' },
        { nome: 'cardHeight', tipo: 'number | string', descricao: 'Altura do card.' },
        { nome: 'border', tipo: "'hairline' | 'destaque'", padrao: "'hairline'", descricao: 'Contorno do card.' },
        { nome: 'scrollContainer', tipo: 'RefObject<HTMLElement>', descricao: 'Contêiner com rolagem própria.' },
        { nome: 'offsetTop', tipo: 'number', padrao: '0', descricao: 'Espaço reservado no topo para uma barra fixa, em px.' },
        { nome: 'label', tipo: 'string', padrao: "'Etapas'", descricao: 'Nome da lista para leitores de tela.' },
      ],
    },
    { nome: 'CenaCarteira, CenaDados, CenaNota, CenaVersoes, CenaEnvio', props: [{ nome: 't', tipo: 'MotionValue<number>', obrigatoria: true, descricao: 'Progresso da etapa, de 0 a 1.' }] },
  ],
}

import { CartaoMini } from '../../components/CartaoMini'
import { Aglomerado3D, type AglomeradoItem } from '../../patterns/Aglomerado3D'
import type { ComponenteDoc } from '../tipos'

const foto = (nome: string) => `/avatares/${nome}.webp`

const itens: AglomeradoItem[] = [
  { kind: 'vaga', color: 'vinho', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'nota', color: 'vinho-escuro', score: 92, caption: 'Product Designer · v3' },
  { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: foto('julia') },
  { kind: 'vaga', color: 'vinho-escuro', title: 'Analista de Dados · Jr', tags: ['SQL', 'Python', 'Dashboards'] },
  { kind: 'nota', color: 'branco', score: 86, caption: 'Analista de Dados · v2' },
  { kind: 'curriculo', name: 'Lucas Melo', role: 'Transição para Produto', photo: foto('lucas') },
  { kind: 'nota', color: 'vinho', score: 88, caption: 'Customer Success · v1' },
  { kind: 'curriculo', name: 'Marina Alves', role: 'Product Designer', photo: foto('marina') },
  { kind: 'vaga', color: 'branco', title: 'UX Writer · Júnior', tags: ['Conteúdo', 'Testes'] },
  { kind: 'nota', color: 'vinho-escuro', score: 74, caption: 'antes do ajuste' },
  { kind: 'vaga', color: 'vinho-escuro', title: 'Customer Success', tags: ['Atendimento', 'CRM', 'Retenção'] },
  { kind: 'curriculo', name: 'Pedro Lima', role: 'Dev Front-end', photo: foto('pedro') },
  { kind: 'vaga', color: 'vinho', title: 'Desenvolvedor · Pleno', tags: ['React', 'Testes', 'APIs'] },
  { kind: 'nota', color: 'branco', score: 90, caption: 'Desenvolvedor · v2' },
]

function Demo({ interativo = true }: { interativo?: boolean }) {
  return (
    <Aglomerado3D
      compact
      headingLevel="h3"
      interactive={interativo}
      items={itens}
      title={
        <>
          Cada vaga fala
          <br />
          uma língua.
        </>
      }
      description="A triagem procura palavras, resultados e contexto."
    />
  )
}

export const doc: ComponenteDoc = {
  slug: 'aglomerado-3d',
  titulo: 'Aglomerado 3D',
  descricao: 'Cards em três camadas de profundidade em volta de um título gigante, que chegam voando pela rolagem e reagem ao cursor.',
  grupo: 'Mídia',
  status: ['novo', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Demo />,
    disposicao: 'livre',
    codigo: `
<Aglomerado3D
  title={<>Cada vaga fala<br />uma língua.</>}
  description="A triagem procura palavras, resultados e contexto."
  items={[
    { kind: 'vaga', color: 'vinho', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
    { kind: 'nota', color: 'vinho-escuro', score: 92, caption: 'Product Designer · v3' },
    { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: '/avatares/julia.webp' },
  ]}
/>
`,
  },
  Vitrine: () => (
    <div className="relative h-[130px] w-[230px]">
      <CartaoMini kind="nota" color="vinho-escuro" score={92} caption="Product Designer · v3" className="absolute top-0 left-0 origin-top-left scale-[0.62] -rotate-3 opacity-70 blur-[2px]" />
      <CartaoMini kind="vaga" color="vinho" title="Product Designer · Pleno" tags={['Figma', 'Pesquisa']} className="absolute right-0 bottom-0 origin-bottom-right scale-[0.7] rotate-3" />
    </div>
  ),
  instalacao: {
    principal: `import { Aglomerado3D } from '@/ds'`,
    granular: `import { Aglomerado3D } from '@/ds/patterns/Aglomerado3D'`,
  },
  uso: `
import { Aglomerado3D, type AglomeradoItem } from '@/ds'

const itens: AglomeradoItem[] = [
  { kind: 'vaga', color: 'vinho', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'nota', color: 'vinho-escuro', score: 92, caption: 'Product Designer · v3' },
]

export function Lingua() {
  return <Aglomerado3D title="Cada vaga fala uma língua." items={itens} />
}
`,
  quandoUsar: ['Numa seção de impacto da landing, com uma frase curta no centro.', 'Para mostrar variedade: muitas vagas, muitos currículos, muitas notas.'],
  quandoNaoUsar: ['Quando os cards precisam ser lidos ou clicados: aqui eles são cenário.', 'Em telas do produto.', 'Com título longo: o centro comporta duas linhas curtas.'],
  exemplos: [
    {
      titulo: 'Sem reação ao cursor',
      descricao: 'A entrada pela rolagem continua; o bloco e os cards não seguem o mouse. É o que acontece no toque.',
      disposicao: 'livre',
      codigo: `<Aglomerado3D interactive={false} title="Cada vaga fala uma língua." items={itens} />`,
      Preview: () => <Demo interativo={false} />,
    },
  ],
  secoes: [
    {
      titulo: 'Profundidade',
      descricao: 'Os primeiros itens da lista vão para a frente; os últimos, para o fundo.',
      topicos: [
        {
          titulo: 'As três camadas',
          tabela: {
            colunas: ['Camada', 'Escala', 'Desfoque', 'Opacidade', 'Deslocamento com o cursor'],
            linhas: [
              ['Frente', '1', 'Nenhum', '1', '32px'],
              ['Meio', '0,92', '2px', '1', '18px'],
              ['Fundo', '0,8', '6px', '0,7', '8px'],
            ],
          },
        },
        {
          titulo: 'Cursor',
          lista: [
            'O bloco inteiro gira até 8 graus em X e Y, com perspectiva de 1400px.',
            'Cada card inclina até 14 graus na direção do cursor; quanto mais perto, mais inclina.',
            'A espessura e o reflexo de cada card acompanham a inclinação.',
          ],
        },
        {
          titulo: 'Rolagem',
          texto: 'Ao entrar na tela, os cards partem de fora, maiores e mais perto, e voam até o lugar. Ao sair, se afastam. O movimento segue a rolagem e volta pelo mesmo caminho.',
        },
      ],
    },
  ],
  diretrizes: [
    { titulo: 'Cores dos cards', texto: 'Uma família só: branco, rosé claro, vinho e vinho escuro, perto de 40%, 25%, 20% e 15%. Nunca dois escuros lado a lado.' },
    { titulo: 'Vizinhança', texto: 'Alterne as superfícies na lista para duas escuras iguais não ficarem lado a lado.' },
    { titulo: 'Quantidade', texto: 'Até 21 cards no desktop. No celular entram os 10 primeiros, sem reação ao cursor.' },
  ],
  acessibilidade: [
    { titulo: 'Cards decorativos', texto: 'O aglomerado leva aria-hidden: leitores de tela encontram só o título e o texto.' },
    { titulo: 'Movimento reduzido', texto: 'Os cards aparecem parados no lugar, sem voo, sem giro e sem paralaxe.' },
    { titulo: 'Toque', texto: 'Sem cursor fino não há reação ao ponteiro. A entrada pela rolagem continua.' },
  ],
  api: [
    {
      nome: 'Aglomerado3D',
      props: [
        { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título gigante no centro.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Parágrafo curto abaixo do título.' },
        { nome: 'items', tipo: 'AglomeradoItem[]', obrigatoria: true, descricao: 'Cards, da frente para o fundo.' },
        { nome: 'interactive', tipo: 'boolean', padrao: 'true', descricao: 'Liga a reação ao cursor.' },
        { nome: 'headingLevel', tipo: "'h2' | 'h3'", padrao: "'h2'", descricao: 'Nível do título.' },
        { nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Tira o respiro de seção.' },
      ],
    },
    {
      nome: 'AglomeradoItem',
      descricao: 'O mesmo conteúdo do CartaoMini.',
      props: [
        { nome: 'kind', tipo: "'vaga' | 'curriculo' | 'nota'", obrigatoria: true, descricao: 'Tipo do card.' },
        { nome: 'color', tipo: "'branco' | 'rose' | 'vinho' | 'vinho-escuro'", padrao: "'branco'", descricao: 'Tom do card. O currículo só usa branco ou rosé.' },
      ],
    },
  ],
}

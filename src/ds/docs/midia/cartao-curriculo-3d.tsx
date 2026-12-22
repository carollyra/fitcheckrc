import { CartaoCurriculo3D, type CartaoFinish } from '../../components/CartaoCurriculo3D'
import type { ComponenteDoc } from '../tipos'

const ACABAMENTOS: { finish: CartaoFinish; nome: string }[] = [
  { finish: 'papel', nome: 'papel' },
  { finish: 'vinho', nome: 'vinho' },
  { finish: 'tinta', nome: 'tinta' },
  { finish: 'marinho', nome: 'marinho' },
  { finish: 'musgo', nome: 'musgo' },
  { finish: 'mostarda', nome: 'mostarda' },
]

/** Conteúdo dos exemplos: a mesma pessoa e a mesma vaga em todos, para a comparação ser só do cartão. */
const conteudo = { name: 'Ana Souza', role: 'Product Designer', company: 'Nubank', jobTitle: 'Product Designer Pleno', score: 86 } as const

const LEQUE: { finish: CartaoFinish; giro: string; frente: boolean }[] = [
  { finish: 'vinho', giro: 'rotate(-9deg) translateY(6%)', frente: false },
  { finish: 'papel', giro: 'none', frente: true },
  { finish: 'tinta', giro: 'rotate(9deg) translateY(6%)', frente: false },
]

export const doc: ComponenteDoc = {
  slug: 'cartao-curriculo-3d',
  titulo: 'Cartão-currículo 3D',
  descricao: 'O currículo como um documento que inclina em perspectiva e mostra a nota, os trechos reescritos e as palavras da vaga.',
  grupo: 'Mídia',
  status: ['estavel', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <CartaoCurriculo3D {...conteudo} />,
    codigo: `
<CartaoCurriculo3D
  name="Ana Souza"
  role="Product Designer"
  company="Nubank"
  jobTitle="Product Designer Pleno"
  score={86}
/>
`,
  },
  Vitrine: () => (
    <div className="w-[100px]">
      <CartaoCurriculo3D {...conteudo} size="sm" finish="vinho" tilt={{ x: 0.5, y: -0.3 }} chip={null} />
    </div>
  ),
  instalacao: {
    principal: `import { CartaoCurriculo3D } from '@/ds'`,
    granular: `import { CartaoCurriculo3D } from '@/ds/components/CartaoCurriculo3D'`,
  },
  uso: `
import { CartaoCurriculo3D } from '@/ds'

export function Destaque() {
  return <CartaoCurriculo3D finish="papel" size="lg" name="Ana Souza" role="Product Designer" score={86} />
}
`,
  quandoUsar: [
    'Como peça principal de uma seção da landing: o currículo ajustado para uma vaga.',
    'Para mostrar a mesma pessoa em versões diferentes, uma cor por vaga.',
    'Em telas de apresentação, onde o currículo é uma ilustração e não precisa ser lido linha a linha.',
  ],
  quandoNaoUsar: [
    'Para o currículo de verdade, que a pessoa lê e edita: use a pré-visualização do currículo.',
    'Em listas e grades densas: use os cartões da landing (CartaoMini), que são planos e leves.',
    'Mais de três ou quatro por tela: cada cartão acompanha o ponteiro e a rolagem.',
  ],
  exemplos: [
    {
      titulo: 'Acabamentos',
      descricao: 'Seis acabamentos da paleta Inverno. As cores são fixas: o cartão é um documento e fica igual no tema claro e no escuro.',
      disposicao: 'livre',
      codigo: `
<CartaoCurriculo3D finish="papel" />
<CartaoCurriculo3D finish="vinho" />
<CartaoCurriculo3D finish="tinta" />
<CartaoCurriculo3D finish="marinho" />
<CartaoCurriculo3D finish="musgo" />
<CartaoCurriculo3D finish="mostarda" />
`,
      Preview: () => (
        <ul role="list" className="grid grid-cols-2 justify-items-center gap-x-16 gap-y-24 @tela-md:grid-cols-3">
          {ACABAMENTOS.map(({ finish, nome }) => (
            <li key={finish} className="flex w-full max-w-[200px] flex-col items-center gap-10">
              <CartaoCurriculo3D {...conteudo} size="sm" finish={finish} />
              <span className="text-ds-pequeno text-ds-subtle">{nome}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Larguras máximas de 200, 280 e 360px. O sm mostra menos: sem cidade, com duas linhas de experiência e três tags. O cartão encolhe junto se o contêiner for menor.',
      codigo: `
<CartaoCurriculo3D size="sm" />
<CartaoCurriculo3D size="md" />
<CartaoCurriculo3D size="lg" />
`,
      Preview: () => (
        <div className="flex w-full flex-wrap items-end justify-center gap-24">
          <CartaoCurriculo3D {...conteudo} size="sm" finish="marinho" />
          <CartaoCurriculo3D {...conteudo} size="md" finish="marinho" />
          <CartaoCurriculo3D {...conteudo} size="lg" finish="marinho" />
        </div>
      ),
    },
    {
      titulo: 'Inclinação pelo mouse',
      descricao: 'Passe o mouse: o cartão inclina até 15 graus, o reflexo e a sombra acompanham, a linha de leitura desce e o chip do ajuste aparece. No toque, a inclinação vem da rolagem da página.',
      codigo: `<CartaoCurriculo3D finish="musgo" />`,
      Preview: () => <CartaoCurriculo3D {...conteudo} finish="musgo" />,
    },
    {
      titulo: 'Sem movimento (reduzido)',
      descricao: 'É assim que o cartão fica para quem pede menos movimento no sistema: reto, sem linha de leitura e sem reflexo. O chip só aparece e some. A prop reducedMotion força esse estado.',
      codigo: `<CartaoCurriculo3D finish="tinta" reducedMotion />`,
      Preview: () => <CartaoCurriculo3D {...conteudo} finish="tinta" reducedMotion />,
    },
    {
      titulo: 'Em leque (três cartões)',
      descricao: 'Três versões do mesmo currículo, uma por vaga. O do meio é claro e fica na frente; os dois escuros dos lados têm cores diferentes.',
      codigo: `
<div className="flex items-center justify-center">
  <div className="w-1/3 max-w-[200px]" style={{ transform: 'rotate(-9deg) translateY(6%)' }}>
    <CartaoCurriculo3D size="sm" finish="vinho" company="iFood" />
  </div>
  <div className="relative z-10 -mx-[5%] w-1/3 max-w-[200px]">
    <CartaoCurriculo3D size="sm" finish="papel" company="Nubank" />
  </div>
  <div className="w-1/3 max-w-[200px]" style={{ transform: 'rotate(9deg) translateY(6%)' }}>
    <CartaoCurriculo3D size="sm" finish="tinta" company="Itaú" />
  </div>
</div>
`,
      Preview: () => (
        <div className="flex w-full max-w-[520px] items-center justify-center py-16">
          {LEQUE.map(({ finish, giro, frente }, indice) => (
            <div key={finish} className={frente ? 'relative z-10 -mx-[5%] w-1/3 max-w-[200px]' : 'w-1/3 max-w-[200px]'} style={{ transform: giro }}>
              <CartaoCurriculo3D {...conteudo} size="sm" finish={finish} company={['iFood', 'Nubank', 'Itaú'][indice]} />
            </div>
          ))}
        </div>
      ),
    },
  ],
  secoes: [
    {
      titulo: 'Acabamentos da paleta Inverno',
      topicos: [
        {
          titulo: 'Cor de cada acabamento',
          tabela: {
            colunas: ['Acabamento', 'Fundo', 'Texto', 'Anel da nota'],
            linhas: [
              ['papel', 'base (com borda fina)', 'strong', 'brand (vinho)'],
              ['vinho', 'brand', 'on-apoio', 'on-apoio'],
              ['tinta', 'tinta-quente', 'on-apoio', 'mostarda'],
              ['marinho', 'marinho', 'on-apoio', 'on-apoio'],
              ['musgo', 'musgo', 'on-apoio', 'on-apoio'],
              ['mostarda', 'mostarda', 'on-mostarda', 'on-mostarda'],
            ],
          },
        },
        {
          titulo: 'Trecho reescrito',
          texto: 'Nos acabamentos escuros o marca-texto é mostarda mais forte; no mostarda, que já é a cor do marca-texto, ele passa a ser claro.',
        },
      ],
    },
  ],
  diretrizes: [
    {
      titulo: 'Papel como padrão',
      texto: 'O papel é o currículo em si. Use os blocos de cor para diferenciar versões ou para dar peso a uma seção, um por vez.',
    },
    {
      titulo: 'Vizinhos',
      texto: 'Lado a lado, não repita o mesmo acabamento escuro. Intercale com papel ou troque a cor, como no leque.',
    },
    {
      titulo: 'Conteúdo verdadeiro',
      texto: 'O cartão é uma ilustração, mas o conteúdo precisa fazer sentido: nome, cargo, nota e palavras da vaga coerentes entre si.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Uma imagem com descrição',
      texto: 'O cartão inteiro tem role="img" e um nome montado com os dados: "Currículo de Ana Souza, Product Designer, na versão para Nubank. Aderência de 86 em 100." O texto miúdo de dentro fica fora da leitura.',
    },
    {
      titulo: 'Conteúdo próprio',
      texto: 'Com children, o cartão deixa de ser imagem e o conteúdo passado é lido normalmente. Cuide do contraste sobre o acabamento escolhido.',
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, o cartão não inclina, a linha de leitura não passa e o reflexo fica apagado. O chip troca o deslize por um fade.',
    },
    {
      titulo: 'Sem interação obrigatória',
      texto: 'A inclinação é só enfeite: não há nada no cartão que dependa de hover para ser entendido, e ele não entra no caminho do Tab.',
    },
  ],
  api: [
    {
      nome: 'CartaoCurriculo3D',
      props: [
        { nome: 'finish', tipo: "'papel' | 'vinho' | 'tinta' | 'marinho' | 'musgo' | 'mostarda'", padrao: "'papel'", descricao: 'Acabamento do cartão.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura máxima de 200, 280 ou 360px.' },
        { nome: 'name', tipo: 'string', descricao: 'Nome da pessoa.' },
        { nome: 'role', tipo: 'string', descricao: 'Cargo da pessoa.' },
        { nome: 'city', tipo: 'string', descricao: 'Cidade. Não aparece no tamanho sm.' },
        { nome: 'company', tipo: 'string', descricao: 'Empresa da vaga, no topo à direita.' },
        { nome: 'jobTitle', tipo: 'string', descricao: 'Cargo da vaga. Não aparece no tamanho sm.' },
        { nome: 'score', tipo: 'number', descricao: 'Nota de aderência, de 0 a 100.' },
        { nome: 'items', tipo: '(string | { text: string; highlight?: string })[]', descricao: 'Linhas de experiência. highlight é o pedaço reescrito.' },
        { nome: 'adjustments', tipo: 'number', descricao: 'Número no contador de ajustes. Por padrão, conta as linhas com trecho reescrito.' },
        { nome: 'tags', tipo: "(string | { label: string; status?: 'tem' | 'parcial' | 'adicionada' })[]", descricao: 'Palavras da vaga presentes no currículo.' },
        { nome: 'tagsTotal', tipo: 'number', descricao: 'Total de palavras da vaga, para o contador.' },
        { nome: 'chip', tipo: 'string | null', descricao: 'Texto do chip que aparece no hover. null esconde.' },
        { nome: 'docId', tipo: 'string', descricao: 'Identificador do documento, no topo à esquerda.' },
        { nome: 'version', tipo: 'string', descricao: 'Versão do documento, ao lado do identificador.' },
        { nome: 'updatedAt', tipo: 'string', descricao: 'Linha de status do rodapé.' },
        { nome: 'fileName', tipo: 'string', descricao: 'Nome do arquivo, no rodapé.' },
        { nome: 'tilt', tipo: '{ x: number; y: number }', descricao: 'Inclinação fixa, de -1 a 1 em cada eixo. Desliga o mouse e a rolagem.' },
        { nome: 'reducedMotion', tipo: 'boolean', padrao: 'false', descricao: 'Força o estado sem movimento.' },
        { nome: 'hovered', tipo: 'boolean', descricao: 'Força o estado de hover, para capturas.' },
        { nome: 'scan', tipo: 'number', descricao: 'Fixa a linha de leitura, de 0 (topo) a 1 (base), para capturas.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do palco.' },
        { nome: 'children', tipo: 'ReactNode', descricao: 'Substitui o documento por conteúdo próprio.' },
      ],
    },
  ],
}

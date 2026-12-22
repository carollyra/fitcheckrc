import { Button } from '../../components/Button'
import { HeroVideo } from '../../patterns/HeroVideo'
import type { ComponenteDoc } from '../tipos'

const fontes = [
  { src: '/hero-video.webm', type: 'video/webm' },
  { src: '/hero-video.mp4', type: 'video/mp4' },
]

function Parado({ altura = '420px' }: { altura?: string }) {
  return (
    <div className="w-full overflow-hidden rounded-ds-lg">
      <HeroVideo
        static
        staticHeight={altura}
        sources={fontes}
        poster="/hero-video-poster.webp"
        title={
          <>
            Seu currículo,
            <br />
            na medida da vaga.
          </>
        }
        description="Cole a vaga, envie seu currículo e veja o que pesa na triagem."
        action={
          <Button variant="light" size="lg">
            Analisar meu currículo grátis
          </Button>
        }
      />
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'hero-video',
  titulo: 'Hero em vídeo',
  descricao: 'Abertura em vídeo de tela cheia que encolhe até virar um card conforme a rolagem.',
  grupo: 'Mídia',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Parado />,
    disposicao: 'livre',
    codigo: `
<HeroVideo
  sources={[
    { src: '/hero-video.webm', type: 'video/webm' },
    { src: '/hero-video.mp4', type: 'video/mp4' },
  ]}
  poster="/hero-video-poster.webp"
  title={<>Seu currículo,<br />na medida da vaga.</>}
  description="Cole a vaga, envie seu currículo e veja o que pesa na triagem."
  action={<Button variant="light" size="lg">Analisar meu currículo grátis</Button>}
  caption="“Recebemos seu currículo e gostaríamos de conversar.”"
/>
`,
  },
  Vitrine: () => (
    <div className="relative flex h-[130px] w-[230px] items-end overflow-hidden rounded-ds-md bg-ds-tinta-quente p-12">
      <img src="/hero-video-poster.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-60" />
      <span className="relative text-ds-legenda font-semibold text-ds-sobre-midia">Seu currículo, na medida da vaga.</span>
    </div>
  ),
  instalacao: {
    principal: `import { HeroVideo } from '@/ds'`,
    granular: `import { HeroVideo } from '@/ds/patterns/HeroVideo'`,
  },
  uso: `
import { Button, HeroVideo } from '@/ds'

export function Hero() {
  return (
    <HeroVideo
      titleId="hero-titulo"
      sources={[{ src: '/hero-video.webm', type: 'video/webm' }]}
      poster="/hero-video-poster.webp"
      title="Seu currículo, na medida da vaga."
      action={<Button variant="light" size="lg">Analisar meu currículo grátis</Button>}
    />
  )
}
`,
  quandoUsar: ['Na abertura da página inicial, uma vez só.', 'Quando há um vídeo que conta a história sem precisar de som.'],
  quandoNaoUsar: ['Em páginas internas do produto.', 'Com vídeo que depende de áudio ou de legendas para fazer sentido.', 'Mais de uma vez na mesma página.'],
  exemplos: [
    {
      titulo: 'Versão parada',
      descricao: 'O que aparece com movimento reduzido: o poster no lugar do vídeo, com o texto por cima e sem palco preso.',
      disposicao: 'livre',
      codigo: `<HeroVideo static staticHeight="420px" poster="/hero-video-poster.webp" sources={fontes} title="Seu currículo, na medida da vaga." />`,
      Preview: () => <Parado />,
    },
    {
      titulo: 'Altura menor',
      descricao: 'Na versão parada a altura é livre.',
      disposicao: 'livre',
      codigo: `<HeroVideo static staticHeight="300px" poster="/hero-video-poster.webp" sources={fontes} title="Seu currículo, na medida da vaga." />`,
      Preview: () => <Parado altura="300px" />,
    },
  ],
  secoes: [
    {
      titulo: 'Comportamento na rolagem',
      descricao: 'O trilho tem 230vh e o palco fica preso na tela. Tudo deriva do progresso da rolagem, amortecido por mola.',
      topicos: [
        {
          titulo: 'O que muda',
          tabela: {
            colunas: ['Peça', 'Do início', 'Ao fim'],
            linhas: [
              ['Vídeo', 'Tela cheia, sem cantos', 'Card a 70% do tamanho, cantos de 36px'],
              ['Título, texto e botão', 'Visíveis', 'Sobem 80px e somem antes da metade'],
              ['Frase abaixo do card', 'Invisível', 'Aparece quando o card já está formado'],
            ],
          },
        },
        {
          titulo: 'Camada de leitura',
          texto: 'Sobre o vídeo há um véu preto a 15% e um degradê de 25% no topo a 55% da metade para baixo. O título em branco mantém contraste AA em qualquer quadro.',
        },
      ],
    },
  ],
  diretrizes: [
    { titulo: 'Botão', texto: 'Use o Button light no tamanho lg: é o único botão claro do sistema e foi feito para cima de mídia.' },
    { titulo: 'Vídeo', texto: 'Mudo, em laço, sem controles. Ofereça WebM primeiro e MP4 como reserva, e sempre um poster.' },
  ],
  acessibilidade: [
    { titulo: 'Vídeo decorativo', texto: 'O vídeo leva aria-hidden e não tem controles. A informação está toda no título e no texto.' },
    { titulo: 'Movimento reduzido', texto: 'O vídeo não é carregado: fica o poster parado, sem palco preso nem encolhimento.' },
    { titulo: 'Economia', texto: 'O vídeo só roda enquanto o palco está na tela; fora dela, pausa.' },
    { titulo: 'Título', texto: 'O título é o h1 da página. Passe titleId para ligar a seção a ele por aria-labelledby.' },
  ],
  api: [
    {
      nome: 'HeroVideo',
      props: [
        { nome: 'sources', tipo: '{ src: string; type: string }[]', obrigatoria: true, descricao: 'Fontes do vídeo, na ordem de preferência.' },
        { nome: 'poster', tipo: 'string', obrigatoria: true, descricao: 'Imagem de espera e da versão parada.' },
        { nome: 'title', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título em branco sobre o vídeo.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto abaixo do título.' },
        { nome: 'action', tipo: 'ReactNode', descricao: 'Chamada, normalmente um Button light lg.' },
        { nome: 'caption', tipo: 'ReactNode', descricao: 'Frase que aparece abaixo do card.' },
        { nome: 'titleId', tipo: 'string', descricao: 'Id do título.' },
        { nome: 'static', tipo: 'boolean', padrao: 'false', descricao: 'Força a versão parada.' },
        { nome: 'staticHeight', tipo: 'string', padrao: "'100svh'", descricao: 'Altura da versão parada.' },
      ],
    },
  ],
}

import { useState } from 'react'
import { Button } from '../../components/Button'
import { SkeletonLine } from '../../components/SkeletonLine'
import type { ComponenteDoc } from '../tipos'

function CardCarregando() {
  const [carregando, setCarregando] = useState(true)
  return (
    <div className="flex w-full max-w-[380px] flex-col items-start gap-12">
      <div aria-busy={carregando} aria-live="polite" className="flex w-full flex-col gap-16 rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
        {carregando ? (
          <>
            <span className="sr-only">Carregando a análise</span>
            <SkeletonLine size="sm" width={120} />
            <SkeletonLine size="lg" width="45%" />
            <SkeletonLine lines={3} widths={['100%', '92%', '64%']} />
          </>
        ) : (
          <>
            <p className="ds-rotulo">Nota de aderência</p>
            <p className="text-ds-titulo-card text-ds-strong">86/100</p>
            <p className="text-ds-legenda text-ds-default">
              Product Designer Pleno · Nubank. Seu currículo já tem Figma, Pesquisa e Métricas. Falta mostrar Acessibilidade.
            </p>
          </>
        )}
      </div>
      <Button variant="tertiary" size="sm" onClick={() => setCarregando(!carregando)}>
        {carregando ? 'Mostrar a análise' : 'Carregar de novo'}
      </Button>
    </div>
  )
}

const caixa = 'w-full max-w-[380px]'

export const doc: ComponenteDoc = {
  slug: 'skeleton-line',
  titulo: 'SkeletonLine',
  descricao: 'Linhas que seguram o lugar do texto enquanto ele carrega.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <div className={caixa}>
        <SkeletonLine lines={3} />
      </div>
    ),
    codigo: `<SkeletonLine lines={3} />`,
  },
  Vitrine: () => (
    <div className="w-full max-w-200">
      <SkeletonLine lines={3} />
    </div>
  ),
  instalacao: {
    principal: `import { SkeletonLine } from '@/ds'`,
    granular: `import { SkeletonLine } from '@/ds/components/SkeletonLine'`,
  },
  uso: `
import { SkeletonLine } from '@/ds'

export function ResumoDaAnalise({ carregando, resumo }: Props) {
  return (
    <div aria-busy={carregando}>
      {carregando ? <SkeletonLine lines={3} /> : <p>{resumo}</p>}
    </div>
  )
}
`,
  quandoUsar: [
    'No lugar de títulos e parágrafos que ainda estão carregando.',
    'Quando a tela que vem depois tem forma conhecida, para o layout não saltar.',
    'Em listas e cards, repetindo o desenho do conteúdo final.',
  ],
  quandoNaoUsar: [
    'Para fotos, avatares e blocos: use Skeleton, que tem círculo e bloco.',
    'Quando não se sabe o que vem: use Loader.',
    'Para esperas de menos de meio segundo: não mostre nada.',
  ],
  exemplos: [
    {
      titulo: 'Linha única',
      descricao: 'Uma barra na largura do contêiner, ou na largura passada em width.',
      codigo: `
<SkeletonLine />
<SkeletonLine width="40%" />
<SkeletonLine width={120} size="lg" />
`,
      Preview: () => (
        <div className={`${caixa} flex flex-col gap-16`}>
          <SkeletonLine />
          <SkeletonLine width="40%" />
          <SkeletonLine width={120} size="lg" />
        </div>
      ),
    },
    {
      titulo: 'Várias linhas com larguras',
      descricao: 'Sem widths, a última linha fica em 60%. Com widths, cada linha recebe a sua.',
      codigo: `
<SkeletonLine lines={3} />
<SkeletonLine lines={4} widths={['100%', '88%', '95%', '40%']} />
`,
      Preview: () => (
        <div className={`${caixa} flex flex-col gap-24`}>
          <SkeletonLine lines={3} />
          <SkeletonLine lines={4} widths={['100%', '88%', '95%', '40%']} />
        </div>
      ),
    },
    {
      titulo: 'Larguras aleatórias estáveis',
      descricao: 'random sorteia cada largura entre minWidth e maxWidth. O sorteio sai de uma semente, então não muda a cada renderização. A mesma seed repete o mesmo desenho.',
      codigo: `
<SkeletonLine lines={5} random seed="resumo" />
<SkeletonLine lines={5} random seed="resumo" />
<SkeletonLine lines={5} random seed="experiencia" minWidth={30} maxWidth={80} />
`,
      Preview: () => (
        <div className="grid w-full max-w-[640px] gap-24 @tela-sm:grid-cols-3">
          <SkeletonLine lines={5} random seed="resumo" />
          <SkeletonLine lines={5} random seed="resumo" />
          <SkeletonLine lines={5} random seed="experiencia" minWidth={30} maxWidth={80} />
        </div>
      ),
    },
    {
      titulo: 'Em card de análise carregando',
      descricao: 'As linhas repetem o desenho do card pronto: rótulo, nota e resumo. O card leva aria-busy enquanto carrega.',
      codigo: `
<div aria-busy={carregando} className="flex flex-col gap-16 rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
  {carregando ? (
    <>
      <span className="sr-only">Carregando a análise</span>
      <SkeletonLine size="sm" width={120} />
      <SkeletonLine size="lg" width="45%" />
      <SkeletonLine lines={3} widths={['100%', '92%', '64%']} />
    </>
  ) : (
    <ResultadoDaAnalise />
  )}
</div>
`,
      Preview: CardCarregando,
    },
    {
      titulo: 'Sem animação',
      descricao: 'Com a preferência por menos movimento, o brilho para sozinho. animated={false} desliga o brilho para todo mundo.',
      codigo: `<SkeletonLine lines={3} animated={false} />`,
      Preview: () => (
        <div className={caixa}>
          <SkeletonLine lines={3} animated={false} />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Desenhe o que vem',
      texto: 'Use a mesma quantidade de linhas e larguras parecidas com as do conteúdo real. Um esqueleto muito diferente do resultado causa o salto que ele deveria evitar.',
    },
    {
      titulo: 'Altura da linha',
      texto: 'sm (10px) para legendas e rótulos, md (12px) para texto corrido, lg (16px) para títulos.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Decorativo',
      texto: 'As linhas ficam fora da leitura (aria-hidden). Sozinhas, elas não avisam nada a quem usa leitor de tela.',
    },
    {
      titulo: 'Quem anuncia é o contêiner',
      texto: 'Marque a área com aria-busy="true" enquanto carrega e inclua um texto só para leitores de tela, como "Carregando a análise". Quando o conteúdo chegar, tire o aria-busy.',
    },
    {
      titulo: 'Movimento',
      texto: 'O brilho respeita a preferência por menos movimento: as linhas ficam paradas, na cor de fundo rebaixada.',
    },
  ],
  api: [
    {
      nome: 'SkeletonLine',
      props: [
        { nome: 'lines', tipo: 'number', padrao: '1', descricao: 'Quantidade de linhas.' },
        { nome: 'widths', tipo: 'Array<number | string>', descricao: 'Largura de cada linha, na ordem. Número é px.' },
        { nome: 'width', tipo: 'number | string', descricao: 'Largura da linha única, ou da última quando há várias.' },
        { nome: 'random', tipo: 'boolean', padrao: 'false', descricao: 'Sorteia as larguras de forma estável.' },
        { nome: 'seed', tipo: 'string | number', descricao: 'Semente do sorteio. A mesma semente repete o desenho.' },
        { nome: 'minWidth', tipo: 'number', padrao: '45', descricao: 'Menor largura sorteada, em %.' },
        { nome: 'maxWidth', tipo: 'number', padrao: '100', descricao: 'Maior largura sorteada, em %.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura da barra: 10, 12 ou 16px.' },
        { nome: 'animated', tipo: 'boolean', padrao: 'true', descricao: 'false desliga o brilho.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner das linhas.' },
      ],
    },
  ],
}

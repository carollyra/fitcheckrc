import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/Button'
import { Loader } from '../../components/Loader'
import type { ComponenteDoc } from '../tipos'

function EmBotao() {
  const [carregando, setCarregando] = useState(false)
  const espera = useRef(0)
  useEffect(() => () => window.clearTimeout(espera.current), [])
  const analisar = () => {
    setCarregando(true)
    espera.current = window.setTimeout(() => setCarregando(false), 2000)
  }
  return (
    <Button loading={carregando} onClick={analisar}>
      Analisar currículo
    </Button>
  )
}

function EmArea() {
  const [carregando, setCarregando] = useState(true)
  return (
    <div className="flex w-full max-w-[380px] flex-col items-start gap-12">
      <div aria-busy={carregando} className="relative w-full rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
        <div inert={carregando} className="flex flex-col gap-6">
          <p className="ds-rotulo">Nota de aderência</p>
          <p className="text-ds-titulo-card text-ds-strong">86/100</p>
          <p className="text-ds-legenda text-ds-default">Product Designer Pleno · Nubank</p>
        </div>
        {carregando && <Loader overlay size="lg" showLabel label="Analisando o currículo…" />}
      </div>
      <Button variant="tertiary" size="sm" onClick={() => setCarregando(!carregando)}>
        {carregando ? 'Mostrar o resultado' : 'Analisar de novo'}
      </Button>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'loader',
  titulo: 'Loader',
  descricao: 'Indicador de carregamento para esperas sem duração conhecida.',
  grupo: 'Componentes',
  status: ['novo', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <Loader showLabel label="Analisando o currículo…" />,
    codigo: `<Loader showLabel label="Analisando o currículo…" />`,
  },
  Vitrine: () => <Loader showLabel label="Analisando o currículo…" />,
  instalacao: {
    principal: `import { Loader } from '@/ds'`,
    granular: `import { Loader } from '@/ds/components/Loader'`,
  },
  uso: `
import { Loader } from '@/ds'

export function Analisando() {
  return <Loader showLabel label="Analisando o currículo…" />
}
`,
  quandoUsar: [
    'Enquanto a análise roda e ainda não há o que mostrar.',
    'Por cima de uma área que está sendo recarregada, com overlay.',
    'Dentro de botões e campos, pela prop loading de cada um.',
  ],
  quandoNaoUsar: [
    'Quando o formato do conteúdo é conhecido: use Skeleton ou SkeletonLine, que seguram o lugar.',
    'Quando dá para medir o avanço: use Progress.',
    'Para esperas de menos de meio segundo: não mostre nada.',
  ],
  exemplos: [
    {
      titulo: 'Tamanhos',
      descricao: 'Arco de 16, 24, 32 e 40px.',
      codigo: `
<Loader size="sm" />
<Loader size="md" />
<Loader size="lg" />
<Loader size="xl" />
`,
      Preview: () => (
        <>
          <Loader size="sm" />
          <Loader size="md" />
          <Loader size="lg" />
          <Loader size="xl" />
        </>
      ),
    },
    {
      titulo: 'Com rótulo',
      descricao: 'showLabel mostra o texto ao lado do arco. Sem ele, o rótulo continua existindo para leitores de tela.',
      codigo: `
<Loader showLabel label="Analisando o currículo…" />
<Loader size="sm" showLabel label="Salvando a versão…" />
`,
      Preview: () => (
        <>
          <Loader showLabel label="Analisando o currículo…" />
          <Loader size="sm" showLabel label="Salvando a versão…" />
        </>
      ),
    },
    {
      titulo: 'Em botão',
      descricao: 'O Button já traz o indicador na prop loading, sem mudar de largura. Clique para ver.',
      codigo: `<Button loading={carregando} onClick={analisar}>Analisar currículo</Button>`,
      Preview: EmBotao,
    },
    {
      titulo: 'Em tela cheia de área',
      descricao: 'overlay cobre o pai posicionado mais próximo. Marque a área com aria-busy e tire o conteúdo de baixo do caminho com inert.',
      codigo: `
<div aria-busy={carregando} className="relative rounded-ds-lg border border-ds-hairline bg-ds-base p-24">
  <div inert={carregando}>
    <p className="ds-rotulo">Nota de aderência</p>
    <p className="text-ds-titulo-card text-ds-strong">86/100</p>
    <p className="text-ds-legenda">Product Designer Pleno · Nubank</p>
  </div>
  {carregando && <Loader overlay size="lg" showLabel label="Analisando o currículo…" />}
</div>
`,
      Preview: EmArea,
    },
    {
      titulo: 'Cores',
      descricao: 'O arco herda a cor do texto (currentColor). Mude a cor no próprio Loader ou em qualquer elemento em volta.',
      codigo: `
<Loader className="text-ds-brand" />
<Loader className="text-ds-subtle" />
<Loader className="text-ds-sucesso-texto" />
<span className="rounded-ds-md bg-ds-tinta-quente p-12 text-ds-on-apoio">
  <Loader />
</span>
`,
      Preview: () => (
        <>
          <Loader className="text-ds-brand" />
          <Loader className="text-ds-subtle" />
          <Loader className="text-ds-sucesso-texto" />
          <span className="flex rounded-ds-md bg-ds-tinta-quente p-12 text-ds-on-apoio">
            <Loader />
          </span>
        </>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga o que está acontecendo',
      texto: 'Em esperas de mais de dois segundos, mostre o rótulo com o que o Fitcheck está fazendo: "Analisando o currículo…". Só o arco deixa a pessoa sem saber se travou.',
    },
    {
      titulo: 'Loader ou esqueleto',
      texto: 'Se a tela que vem depois tem forma conhecida, o esqueleto evita o salto de layout. O Loader fica para quando não há o que desenhar antes.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Região viva',
      texto: 'O Loader tem role="status": quando entra na tela, o leitor de tela lê o rótulo sem tirar o foco de onde está.',
    },
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Sem label, o nome é "Carregando". Troque por um texto que diga o que carrega. O arco em si é decorativo.',
    },
    {
      titulo: 'Área ocupada',
      texto: 'No overlay, o conteúdo coberto continua na página. Use aria-busy="true" no contêiner e inert no conteúdo, para ninguém chegar com o Tab em controles escondidos.',
    },
    {
      titulo: 'Movimento',
      texto: 'Com a preferência por menos movimento, o arco para de girar e passa a pulsar de leve, só com opacidade.',
    },
  ],
  api: [
    {
      nome: 'Loader',
      props: [
        { nome: 'size', tipo: "'sm' | 'md' | 'lg' | 'xl'", padrao: "'md'", descricao: 'Arco de 16, 24, 32 ou 40px.' },
        { nome: 'label', tipo: 'ReactNode', padrao: "'Carregando'", descricao: 'Texto do carregamento, lido por leitores de tela.' },
        { nome: 'showLabel', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o rótulo ao lado do arco, ou embaixo no overlay.' },
        { nome: 'overlay', tipo: 'boolean', padrao: 'false', descricao: 'Cobre o pai posicionado mais próximo com um véu.' },
        { nome: '...div', tipo: 'HTMLAttributes', descricao: 'Aceita os atributos nativos, como className.' },
      ],
    },
    {
      nome: 'Spinner',
      descricao: 'Só o arco, sem anúncio. Para dentro de controles que já avisam o carregamento por aria-busy.',
      props: [
        { nome: 'size', tipo: '14 | 16 | 20 | 24 | 32 | 40', padrao: '16', descricao: 'Lado do arco em px.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do svg, como a cor.' },
      ],
    },
  ],
}

import { useState, type ReactNode } from 'react'
import { SegmentedControl } from '../../components/SegmentedControl'
import { Brilho, type BrilhoVariant } from '../../formas/Brilho'
import { FormaPilula, type FormaPilulaVariant } from '../../formas/FormaPilula'
import { Marcador, type MarcadorShape } from '../../formas/Marcador'
import { FundoAura, type FundoAuraPosition } from '../../fundos/FundoAura'
import { FundoGrade, type FundoGradeMarks } from '../../fundos/FundoGrade'
import { FundoPontos } from '../../fundos/FundoPontos'
import { FundoRegua, type FundoReguaSide } from '../../fundos/FundoRegua'
import type { FundoFade, FundoIntensity } from '../../fundos/comum'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc, PropDoc } from '../tipos'

const INTENSIDADES = [
  { value: 'sutil', label: 'sutil' },
  { value: 'media', label: 'media' },
]
const FADES = [
  { value: 'none', label: 'none' },
  { value: 'bottom', label: 'bottom' },
  { value: 'radial', label: 'radial' },
]

const PROPS_COMUNS: PropDoc[] = [
  { nome: 'intensity', tipo: "'sutil' | 'media'", padrao: "'sutil'", descricao: 'Peso do desenho. Atrás de texto, fique no sutil.' },
  { nome: 'fade', tipo: "'none' | 'bottom' | 'radial'", padrao: "'none'", descricao: 'Máscara que dissolve o fundo para baixo ou do centro para as bordas.' },
  { nome: 'className', tipo: 'string', descricao: 'Classes extras na camada do fundo.' },
]

/** Conteúdo de verdade na frente do fundo, para dar noção de peso: rótulo, título com destaque e um card. */
function Cena({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate w-full overflow-hidden rounded-ds-sm border border-ds-hairline bg-ds-canvas" style={{ minHeight: 320 }}>
      {children}
      <div className="relative flex flex-col gap-24 p-24 md:flex-row md:items-center md:justify-between md:p-48">
        <div className="flex max-w-ds-prosa flex-col gap-12">
          <span className="ds-rotulo">Análise · CV-0427</span>
          <h3 className="text-ds-texto-grande font-semibold text-ds-strong md:text-ds-titulo-card">
            Seu currículo, <span className="ds-destaque">sob medida</span> para a vaga
          </h3>
          <p className="text-ds-legenda text-ds-subtle" style={{ maxWidth: 400 }}>
            O Fitcheck compara cada linha com o que a vaga pede e mostra onde ajustar.
          </p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-12 rounded-ds-md border border-ds-hairline bg-ds-base p-16 shadow-ds-2 md:w-240">
          <span className="ds-rotulo">Aderência</span>
          <span className="flex items-baseline gap-4">
            <span className="text-ds-titulo-card font-medium text-ds-strong">92</span>
            <span className="text-ds-legenda text-ds-subtle">/100</span>
          </span>
          <div className="ds-line" />
          <span className="text-ds-legenda text-ds-subtle">14 de 16 palavras da vaga presentes.</span>
        </div>
      </div>
    </div>
  )
}

/** Quadro pequeno para as grades de variantes. */
function Quadro({ children, alto = false }: { children: ReactNode; alto?: boolean }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-ds-xs border border-ds-hairline bg-ds-canvas ${alto ? 'h-200' : 'h-144'}`}>{children}</div>
  )
}

function Controles({ children }: { children: ReactNode }) {
  return <div className="mb-16 flex flex-wrap items-center gap-8">{children}</div>
}

function PaginaFundoGrade() {
  const [marcas, setMarcas] = useState<FundoGradeMarks>('cruzes')
  const [intensidade, setIntensidade] = useState<FundoIntensity>('sutil')
  const [fade, setFade] = useState<FundoFade>('bottom')

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { FundoGrade } from '@/ds/fundos/FundoGrade'

<section className="relative">
  <FundoGrade marks="cruzes" majorEvery={4} fade="bottom" />
  <div className="relative">…conteúdo…</div>
</section>
`}
      >
        <Controles>
          <SegmentedControl
            size="sm"
            aria-label="Marcas"
            value={marcas}
            onValueChange={(valor) => setMarcas(valor as FundoGradeMarks)}
            options={[
              { value: 'none', label: 'none' },
              { value: 'cruzes', label: 'cruzes' },
              { value: 'pontos', label: 'pontos' },
            ]}
          />
          <SegmentedControl size="sm" aria-label="Intensidade" value={intensidade} onValueChange={(valor) => setIntensidade(valor as FundoIntensity)} options={INTENSIDADES} />
          <SegmentedControl size="sm" aria-label="Fade" value={fade} onValueChange={(valor) => setFade(valor as FundoFade)} options={FADES} />
        </Controles>
        <Cena>
          <FundoGrade marks={marcas} majorEvery={4} intensity={intensidade} fade={fade} />
        </Cena>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A grade simples serve de base. Cruzes, pontos e linhas mestras entram quando a área é grande e vazia.">
        <Variantes colunas={3}>
          <Variante rotulo="padrão (32px)">
            <Quadro>
              <FundoGrade />
            </Quadro>
          </Variante>
          <Variante rotulo="size={16}">
            <Quadro>
              <FundoGrade size={16} />
            </Quadro>
          </Variante>
          <Variante rotulo="majorEvery={4}">
            <Quadro>
              <FundoGrade size={16} majorEvery={4} />
            </Quadro>
          </Variante>
          <Variante rotulo='marks="cruzes"'>
            <Quadro>
              <FundoGrade marks="cruzes" />
            </Quadro>
          </Variante>
          <Variante rotulo='marks="pontos"'>
            <Quadro>
              <FundoGrade marks="pontos" />
            </Quadro>
          </Variante>
          <Variante rotulo="cruzes nas mestras">
            <Quadro>
              <FundoGrade size={16} majorEvery={4} marks="cruzes" />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Intensidade e fade" descricao="O fade tira a grade de perto das bordas, onde ela brigaria com o conteúdo seguinte.">
        <Variantes colunas={4}>
          <Variante rotulo='intensity="sutil"'>
            <Quadro>
              <FundoGrade />
            </Quadro>
          </Variante>
          <Variante rotulo='intensity="media"'>
            <Quadro>
              <FundoGrade intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo='fade="bottom"'>
            <Quadro>
              <FundoGrade intensity="media" fade="bottom" />
            </Quadro>
          </Variante>
          <Variante rotulo='fade="radial"'>
            <Quadro>
              <FundoGrade intensity="media" fade="radial" />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: 'number', padrao: '32', descricao: 'Lado da célula, em px.' },
            { nome: 'marks', tipo: "'none' | 'cruzes' | 'pontos'", padrao: "'none'", descricao: 'Marca nos cruzamentos. Com majorEvery, só nos cruzamentos das linhas mestras.' },
            { nome: 'majorEvery', tipo: 'number', descricao: 'Desenha uma linha mestra, mais forte, a cada N células.' },
            ...PROPS_COMUNS,
          ]}
        />
      </Secao>
    </>
  )
}

const LADOS: FundoReguaSide[] = ['top', 'bottom', 'left', 'right']

function PaginaFundoRegua() {
  const [lado, setLado] = useState<FundoReguaSide>('top')
  const [numeros, setNumeros] = useState('sim')

  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { FundoRegua } from '@/ds/fundos/FundoRegua'

<section className="relative">
  <FundoRegua side="top" numbers />
  <div className="relative">…conteúdo…</div>
</section>
`}
      >
        <Controles>
          <SegmentedControl size="sm" aria-label="Lado" value={lado} onValueChange={(valor) => setLado(valor as FundoReguaSide)} options={LADOS.map((valor) => ({ value: valor, label: valor }))} />
          <SegmentedControl
            size="sm"
            aria-label="Números"
            value={numeros}
            onValueChange={setNumeros}
            options={[
              { value: 'sim', label: 'com números' },
              { value: 'nao', label: 'sem números' },
            ]}
          />
        </Controles>
        <Cena>
          <FundoRegua side={lado} numbers={numeros === 'sim'} intensity="media" />
        </Cena>
      </Exemplo>

      <Secao titulo="Variantes" descricao="A régua encosta em uma borda. Para duas bordas, use dois componentes.">
        <Variantes colunas={4}>
          {LADOS.map((valor) => (
            <Variante key={valor} rotulo={`side="${valor}"`}>
              <Quadro>
                <FundoRegua side={valor} numbers intensity="media" />
              </Quadro>
            </Variante>
          ))}
          <Variante rotulo="sem números">
            <Quadro>
              <FundoRegua intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo="step={4}">
            <Quadro>
              <FundoRegua step={4} numbers intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo="topo e esquerda">
            <Quadro>
              <FundoRegua side="top" intensity="media" />
              <FundoRegua side="left" intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo='intensity="sutil"'>
            <Quadro>
              <FundoRegua numbers />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Fade">
        <Variantes colunas={2}>
          <Variante rotulo='side="left" fade="bottom"'>
            <Quadro>
              <FundoRegua side="left" numbers intensity="media" fade="bottom" />
            </Quadro>
          </Variante>
          <Variante rotulo='side="top" fade="radial"'>
            <Quadro>
              <FundoRegua side="top" numbers intensity="media" fade="radial" />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'side', tipo: "'top' | 'bottom' | 'left' | 'right'", padrao: "'top'", descricao: 'Borda do contêiner em que a régua encosta.' },
            { nome: 'step', tipo: 'number', padrao: '8', descricao: 'Distância entre dois traços, em px. A cada 10 traços sai um longo.' },
            { nome: 'numbers', tipo: 'boolean', padrao: 'false', descricao: 'Escreve a medida em px ao lado de cada traço longo.' },
            ...PROPS_COMUNS,
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaFundoPontos() {
  const [intensidade, setIntensidade] = useState<FundoIntensity>('sutil')
  const [fade, setFade] = useState<FundoFade>('none')

  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="Passe o mouse sobre a área: os pontos perto do cursor acendem em vinho."
        codigo={`
import { FundoPontos } from '@/ds/fundos/FundoPontos'

<section className="relative">
  <FundoPontos spotlight />
  <div className="relative">…conteúdo…</div>
</section>
`}
      >
        <Controles>
          <SegmentedControl size="sm" aria-label="Intensidade" value={intensidade} onValueChange={(valor) => setIntensidade(valor as FundoIntensity)} options={INTENSIDADES} />
          <SegmentedControl size="sm" aria-label="Fade" value={fade} onValueChange={(valor) => setFade(valor as FundoFade)} options={FADES} />
        </Controles>
        <Cena>
          <FundoPontos spotlight intensity={intensidade} fade={fade} />
        </Cena>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="padrão (20px)">
            <Quadro>
              <FundoPontos />
            </Quadro>
          </Variante>
          <Variante rotulo="size={12}">
            <Quadro>
              <FundoPontos size={12} />
            </Quadro>
          </Variante>
          <Variante rotulo="size={32} dot={1.5}">
            <Quadro>
              <FundoPontos size={32} dot={1.5} />
            </Quadro>
          </Variante>
          <Variante rotulo='intensity="media"'>
            <Quadro>
              <FundoPontos intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo='fade="bottom"'>
            <Quadro>
              <FundoPontos intensity="media" fade="bottom" />
            </Quadro>
          </Variante>
          <Variante rotulo='fade="radial"'>
            <Quadro>
              <FundoPontos intensity="media" fade="radial" />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao
        titulo="Estados"
        descricao="O foco só existe com mouse. No toque e com movimento reduzido a malha fica parada, sem cor. spotlightAt fixa o foco, para capturas."
      >
        <Variantes colunas={3}>
          <Variante rotulo="repouso">
            <Quadro alto>
              <FundoPontos spotlight />
            </Quadro>
          </Variante>
          <Variante rotulo="foco aceso">
            <Quadro alto>
              <FundoPontos spotlight spotlightAt={{ x: 0.5, y: 0.5 }} spotlightRadius={90} />
            </Quadro>
          </Variante>
          <Variante rotulo="spotlightRadius={48}">
            <Quadro alto>
              <FundoPontos spotlight spotlightAt={{ x: 0.35, y: 0.4 }} spotlightRadius={48} />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: 'number', padrao: '20', descricao: 'Distância entre os pontos, em px.' },
            { nome: 'dot', tipo: 'number', padrao: '1', descricao: 'Raio de cada ponto, em px.' },
            { nome: 'spotlight', tipo: 'boolean', padrao: 'false', descricao: 'Acende em vinho os pontos perto do cursor. Quem escuta o cursor é o contêiner.' },
            { nome: 'spotlightRadius', tipo: 'number', padrao: '120', descricao: 'Raio do foco, em px.' },
            { nome: 'spotlightAt', tipo: '{ x: number; y: number }', descricao: 'Fixa o foco num ponto da área, de 0 a 1 em cada eixo.' },
            ...PROPS_COMUNS,
          ]}
        />
      </Secao>
    </>
  )
}

const POSICOES: FundoAuraPosition[] = ['top', 'center', 'bottom']

function PaginaFundoAura() {
  const [posicao, setPosicao] = useState<FundoAuraPosition>('center')
  const [intensidade, setIntensidade] = useState<FundoIntensity>('sutil')

  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="A aura é neutra, em tons quentes de linha, pequena e discreta de propósito. Se ela parecer uma mancha de cor, está forte demais."
        codigo={`
import { FundoAura } from '@/ds/fundos/FundoAura'

<section className="relative">
  <FundoAura position="center" />
  <div className="relative">…conteúdo…</div>
</section>
`}
      >
        <Controles>
          <SegmentedControl size="sm" aria-label="Posição" value={posicao} onValueChange={(valor) => setPosicao(valor as FundoAuraPosition)} options={POSICOES.map((valor) => ({ value: valor, label: valor }))} />
          <SegmentedControl size="sm" aria-label="Intensidade" value={intensidade} onValueChange={(valor) => setIntensidade(valor as FundoIntensity)} options={INTENSIDADES} />
        </Controles>
        <Cena>
          <FundoAura position={posicao} intensity={intensidade} />
        </Cena>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="count={3}">
            <Quadro alto>
              <FundoAura />
            </Quadro>
          </Variante>
          <Variante rotulo="count={2}">
            <Quadro alto>
              <FundoAura count={2} />
            </Quadro>
          </Variante>
          <Variante rotulo='intensity="media"'>
            <Quadro alto>
              <FundoAura intensity="media" />
            </Quadro>
          </Variante>
          <Variante rotulo='position="top"'>
            <Quadro alto>
              <FundoAura position="top" />
            </Quadro>
          </Variante>
          <Variante rotulo='position="bottom"'>
            <Quadro alto>
              <FundoAura position="bottom" />
            </Quadro>
          </Variante>
          <Variante rotulo="com grade e fade radial">
            <Quadro alto>
              <FundoGrade fade="radial" />
              <FundoAura fade="radial" />
            </Quadro>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Movimento">
        <p className="max-w-ds-prosa text-ds-legenda text-ds-subtle">
          Cada mancha faz um percurso curto em 19 a 30 segundos, só com transform. Com movimento reduzido, ficam paradas.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'count', tipo: '2 | 3', padrao: '3', descricao: 'Quantas manchas: duas ou três.' },
            { nome: 'position', tipo: "'top' | 'center' | 'bottom'", padrao: "'center'", descricao: 'Altura em que a aura fica no contêiner.' },
            ...PROPS_COMUNS,
          ]}
        />
      </Secao>
    </>
  )
}

const BRILHOS: BrilhoVariant[] = ['neutro', 'vinho', 'mostarda']

function PaginaBrilho() {
  const [pisca, setPisca] = useState('sim')

  return (
    <>
      <Exemplo
        codigo={`
import { Brilho } from '@/ds/formas/Brilho'

<Brilho size={24} variant="vinho" twinkle />
<Brilho size={12} twinkle delay={0.8} />
`}
      >
        <div className="flex flex-col items-center gap-24">
          <SegmentedControl
            size="sm"
            aria-label="Piscar"
            value={pisca}
            onValueChange={setPisca}
            options={[
              { value: 'sim', label: 'twinkle' },
              { value: 'nao', label: 'parado' },
            ]}
          />
          <div className="relative flex items-center gap-12">
            <span className="text-ds-texto-grande font-semibold text-ds-strong">3 trechos reescritos</span>
            <Brilho size={24} variant="vinho" twinkle={pisca === 'sim'} />
            <Brilho size={12} twinkle={pisca === 'sim'} delay={0.8} className="-ml-6 self-start" />
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Neutro para pontuar uma composição. Vinho ou mostarda só ao lado de algo que o Fitcheck fez; sobre um bloco escuro, prefira mostarda.">
        <Variantes colunas={4}>
          {BRILHOS.map((variante) => (
            <Variante key={variante} rotulo={variante}>
              <Brilho size={32} variant={variante} />
            </Variante>
          ))}
          <Variante rotulo="neutro forte">
            <Brilho size={32} className="text-ds-strong" />
          </Variante>
          <Variante rotulo="twinkle">
            <Brilho size={32} variant="mostarda" twinkle />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Brilho size={8} />
<Brilho size={12} />
<Brilho size={16} />
<Brilho size={24} />
<Brilho size={40} />
`}
        >
          {[8, 12, 16, 24, 40].map((tamanho) => (
            <Brilho key={tamanho} size={tamanho} />
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'size', tipo: 'number', padrao: '16', descricao: 'Lado, em px.' },
            { nome: 'variant', tipo: "'neutro' | 'vinho' | 'mostarda'", padrao: "'neutro'", descricao: 'No neutro a cor vem de currentColor (text-ds-subtle por padrão). Vinho e mostarda são sólidos.' },
            { nome: 'twinkle', tipo: 'boolean', padrao: 'false', descricao: 'Pisca devagar, encolhendo e voltando. Parado com movimento reduzido.' },
            { nome: 'delay', tipo: 'number', padrao: '0', descricao: 'Atraso do piscar, em segundos, para vários brilhos não piscarem juntos.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras, como a cor do neutro.' },
          ]}
        />
      </Secao>
    </>
  )
}

const PILULAS: FormaPilulaVariant[] = ['linha', 'tracejada', 'vinho']

function PaginaFormaPilula() {
  const [variante, setVariante] = useState<FormaPilulaVariant>('tracejada')

  return (
    <>
      <Exemplo
        codigo={`
import { FormaPilula } from '@/ds/formas/FormaPilula'

<FormaPilula width={220} height={64} variant="tracejada" rotate={-8} />
<FormaPilula width={160} height={48} filled />
`}
      >
        <div className="flex flex-col items-center gap-24">
          <SegmentedControl size="sm" aria-label="Variante" value={variante} onValueChange={(valor) => setVariante(valor as FormaPilulaVariant)} options={PILULAS.map((valor) => ({ value: valor, label: valor }))} />
          <div className="relative flex h-144 w-full items-center justify-center" style={{ maxWidth: 320 }}>
            <FormaPilula width={220} height={64} variant={variante} rotate={-8} className="absolute" />
            <FormaPilula width={160} height={48} filled rotate={4} className="absolute" />
            <span className="relative text-ds-legenda text-ds-subtle">design system</span>
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O contorno vinho marca algo adicionado pelo Fitcheck. Para decorar, fique nos neutros.">
        <Variantes colunas={4}>
          {PILULAS.map((valor) => (
            <Variante key={valor} rotulo={valor}>
              <FormaPilula variant={valor} />
            </Variante>
          ))}
          <Variante rotulo="filled">
            <FormaPilula filled />
          </Variante>
          <Variante rotulo="rotate={-12}">
            <FormaPilula variant="tracejada" rotate={-12} />
          </Variante>
          <Variante rotulo="em pé (40 × 96)" className="min-h-104">
            <FormaPilula width={40} height={96} />
          </Variante>
          <Variante rotulo="círculo (48 × 48)">
            <FormaPilula width={48} height={48} variant="tracejada" />
          </Variante>
          <Variante rotulo="cor por className">
            <FormaPilula className="text-ds-subtle" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'width', tipo: 'number', padrao: '120', descricao: 'Largura, em px.' },
            { nome: 'height', tipo: 'number', padrao: '40', descricao: 'Altura, em px. A menor medida define o raio.' },
            { nome: 'variant', tipo: "'linha' | 'tracejada' | 'vinho'", padrao: "'linha'", descricao: 'Contorno contínuo, tracejado ou em vinho sólido.' },
            { nome: 'filled', tipo: 'boolean', padrao: 'false', descricao: 'Preenche com a cor de superfície, para cobrir o que está atrás.' },
            { nome: 'rotate', tipo: 'number', padrao: '0', descricao: 'Giro, em graus.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras, como a cor do contorno neutro.' },
          ]}
        />
      </Secao>
    </>
  )
}

const MARCAS: MarcadorShape[] = ['cantos', 'mira', 'cota']

function PaginaMarcador() {
  const [forma, setForma] = useState<MarcadorShape>('cantos')

  return (
    <>
      <Exemplo
        codigo={`
import { Marcador } from '@/ds/formas/Marcador'

<div className="relative">
  <Marcador shape="cantos" />
  …peça medida…
</div>
<Marcador shape="cota" label="320 px" />
<Marcador shape="mira" />
`}
      >
        <div className="flex w-full flex-col items-center gap-32">
          <SegmentedControl size="sm" aria-label="Forma" value={forma} onValueChange={(valor) => setForma(valor as MarcadorShape)} options={MARCAS.map((valor) => ({ value: valor, label: valor }))} />
          <div className="flex w-full flex-col items-center gap-12" style={{ maxWidth: 320 }}>
            <div className="relative w-full rounded-ds-sm border border-ds-hairline bg-ds-base p-16">
              {forma === 'cantos' && <Marcador shape="cantos" offset={8} size={10} />}
              {forma === 'mira' && <Marcador shape="mira" className="absolute -top-12 -right-12" />}
              <span className="ds-rotulo">Resumo</span>
              <p className="mt-4 text-ds-legenda text-ds-subtle">Designer de produto com 6 anos em fintechs, com foco em onboarding e métricas de ativação.</p>
            </div>
            {forma === 'cota' && <Marcador shape="cota" label="320 px" />}
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo='shape="cantos"'>
            <div className="relative h-48 w-104 rounded-ds-xs bg-ds-recessed">
              <Marcador shape="cantos" />
            </div>
          </Variante>
          <Variante rotulo="cantos para dentro (offset={-6})">
            <div className="relative h-48 w-104 rounded-ds-xs bg-ds-recessed">
              <Marcador shape="cantos" offset={-6} />
            </div>
          </Variante>
          <Variante rotulo="cantos grandes (size={16})">
            <div className="relative h-48 w-104 rounded-ds-xs bg-ds-recessed">
              <Marcador shape="cantos" size={16} offset={8} />
            </div>
          </Variante>
          <Variante rotulo='shape="mira"'>
            <Marcador shape="mira" />
          </Variante>
          <Variante rotulo="mira size={40}">
            <Marcador shape="mira" size={40} />
          </Variante>
          <Variante rotulo="mira forte">
            <Marcador shape="mira" className="text-ds-strong" />
          </Variante>
          <Variante rotulo='shape="cota"'>
            <Marcador shape="cota" label="320 px" />
          </Variante>
          <Variante rotulo="cota sem valor">
            <Marcador shape="cota" />
          </Variante>
          <Variante rotulo='orientation="vertical"'>
            <div className="h-96">
              <Marcador shape="cota" orientation="vertical" label="96 px" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'shape', tipo: "'cantos' | 'mira' | 'cota'", padrao: "'cantos'", descricao: 'Marcas nos quatro cantos do contêiner (que precisa de relative), cruz de registro ou linha de medida com setas.' },
            { nome: 'size', tipo: 'number', padrao: '8 (cantos), 24 (mira)', descricao: 'Braço dos cantos ou lado da mira, em px.' },
            { nome: 'offset', tipo: 'number', padrao: '6', descricao: 'Nos cantos: distância para fora do contêiner. Negativo traz as marcas para dentro.' },
            { nome: 'label', tipo: 'ReactNode', descricao: 'Na cota: valor no meio da linha, como "320 px".' },
            { nome: 'orientation', tipo: "'horizontal' | 'vertical'", padrao: "'horizontal'", descricao: 'Na cota: direção da linha, que ocupa a largura ou a altura do contêiner.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras. A cor vem de currentColor.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'fundo-grade',
    titulo: 'FundoGrade',
    grupo: 'Ilustrações e mídia',
    secao: 'Fundos',
    descricao: 'Grade fina para ficar atrás do conteúdo, com marcas nos cruzamentos e linhas mestras opcionais.',
    Conteudo: PaginaFundoGrade,
  },
  {
    slug: 'fundo-regua',
    titulo: 'FundoRegua',
    grupo: 'Ilustrações e mídia',
    secao: 'Fundos',
    descricao: 'Marcações de régua em uma borda do contêiner, com traço longo a cada dez e medidas em px.',
    Conteudo: PaginaFundoRegua,
  },
  {
    slug: 'fundo-pontos',
    titulo: 'FundoPontos',
    grupo: 'Ilustrações e mídia',
    secao: 'Fundos',
    descricao: 'Malha de pontos que pode acender, em vinho, em volta do cursor.',
    Conteudo: PaginaFundoPontos,
  },
  {
    slug: 'fundo-aura',
    titulo: 'FundoAura',
    grupo: 'Ilustrações e mídia',
    secao: 'Fundos',
    descricao: 'Aura neutra bem sutil: poucas manchas desfocadas, em tons quentes de linha, que se movem devagar atrás de um ponto da tela.',
    Conteudo: PaginaFundoAura,
  },
  {
    slug: 'brilho',
    titulo: 'Brilho',
    grupo: 'Ilustrações e mídia',
    secao: 'Formas',
    descricao: 'Estrela fina de quatro pontas, neutra, vinho ou mostarda, que pode piscar devagar.',
    Conteudo: PaginaBrilho,
  },
  {
    slug: 'forma-pilula',
    titulo: 'FormaPilula',
    grupo: 'Ilustrações e mídia',
    secao: 'Formas',
    descricao: 'Cápsula decorativa de contorno fino, contínuo, tracejado ou vinho.',
    Conteudo: PaginaFormaPilula,
  },
  {
    slug: 'marcador',
    titulo: 'Marcador',
    grupo: 'Ilustrações e mídia',
    secao: 'Formas',
    descricao: 'Marcas de registro e de medida: cantos de recorte, cruz de mira e cota com setas.',
    Conteudo: PaginaMarcador,
  },
]

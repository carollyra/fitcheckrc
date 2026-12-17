import { useState } from 'react'
import { SegmentedControl } from '../../components/SegmentedControl'
import { AvatarMoldura, type AvatarMolduraSize, type AvatarMolduraStatus } from '../../midia/AvatarMoldura'
import { FotoFlutuante } from '../../midia/FotoFlutuante'
import { NuvemFotos } from '../../midia/NuvemFotos'
import { Placeholder, type MidiaItem, type PlaceholderPattern, type PlaceholderTone } from '../../midia/Placeholder'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc, PropDoc } from '../tipos'

const TONS: PlaceholderTone[] = ['claro', 'medio', 'escuro', 'grafite']
const TRAMAS: PlaceholderPattern[] = ['hachura', 'grade', 'none']

const PESSOAS: MidiaItem[] = [
  { initials: 'JA', meta: 'IMG-012 · 4:5', tone: 'medio', alt: 'Júlia Andrade' },
  { initials: 'RM', meta: 'IMG-013 · 4:5', tone: 'claro', alt: 'Rafael Moura' },
  { initials: 'CT', meta: 'IMG-014 · 4:5', tone: 'escuro', alt: 'Camila Teixeira' },
  { initials: 'LB', meta: 'IMG-015 · 4:5', tone: 'grafite', alt: 'Lucas Barros' },
  { initials: 'MS', meta: 'IMG-016 · 4:5', tone: 'medio', alt: 'Marina Sales' },
  { initials: 'PN', meta: 'IMG-017 · 4:5', tone: 'claro', alt: 'Pedro Nunes' },
]

const PROPS_DE_MIDIA: PropDoc[] = [
  { nome: 'src', tipo: 'string', descricao: 'Endereço da foto. Sem ele (ou se a imagem falhar), aparece o bloco neutro.' },
  { nome: 'alt', tipo: 'string', descricao: 'Texto alternativo da foto. No bloco neutro, vira o nome lido por leitores de tela.' },
  { nome: 'initials', tipo: 'string', descricao: 'Letras no centro do bloco neutro.' },
  { nome: 'meta', tipo: 'string', descricao: 'Metadado em mono no rodapé do bloco, como "IMG-012 · 4:5".' },
  { nome: 'tone', tipo: "'claro' | 'medio' | 'escuro' | 'grafite'", padrao: "'medio'", descricao: 'Cinza do bloco neutro.' },
]

function PaginaFotoFlutuante() {
  const [giro, setGiro] = useState('-3')

  return (
    <>
      <Exemplo
        descricao="Passe o mouse: a moldura acompanha o cursor com atraso e a foto desloca um pouco mais, por dentro."
        className="min-h-240 py-48"
        codigo={`
import { FotoFlutuante } from '@/ds/midia/FotoFlutuante'

<FotoFlutuante initials="JA" meta="IMG-012 · 4:5" caption="Júlia Andrade · Nubank" rotate={-3} />

// Quando a foto existir:
<FotoFlutuante src="/fotos/julia.jpg" alt="Júlia Andrade sorrindo" caption="Júlia Andrade · Nubank" />
`}
      >
        <div className="flex w-full flex-col items-center gap-32">
          <SegmentedControl
            size="sm"
            aria-label="Giro"
            value={giro}
            onValueChange={setGiro}
            options={[
              { value: '-6', label: '-6°' },
              { value: '-3', label: '-3°' },
              { value: '0', label: '0°' },
              { value: '4', label: '4°' },
            ]}
          />
          <FotoFlutuante initials="JA" meta="IMG-012 · 4:5" caption="Júlia Andrade · Nubank" rotate={Number(giro)} />
        </div>
      </Exemplo>

      <Secao titulo="Variantes">
        <Variantes colunas={3}>
          <Variante rotulo="padrão" className="py-16">
            <FotoFlutuante width={160} initials="JA" meta="IMG-012 · 4:5" />
          </Variante>
          <Variante rotulo="com legenda" className="py-16">
            <FotoFlutuante width={160} initials="RM" tone="claro" caption="Rafael · 3 entrevistas" rotate={3} />
          </Variante>
          <Variante rotulo='ratio="1 / 1" tone="escuro"' className="py-16">
            <FotoFlutuante width={160} ratio="1 / 1" initials="CT" tone="escuro" pattern="grade" rotate={-5} />
          </Variante>
          <Variante rotulo='ratio="16 / 10"' className="py-16">
            <FotoFlutuante width={200} ratio="16 / 10" initials="LB" tone="grafite" meta="IMG-015 · 16:10" rotate={2} />
          </Variante>
          <Variante rotulo="rotate={0}" className="py-16">
            <FotoFlutuante width={160} initials="MS" rotate={0} />
          </Variante>
          <Variante rotulo="sem iniciais" className="py-16">
            <FotoFlutuante width={160} meta="IMG-018 · 4:5" tone="claro" rotate={-2} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="No toque e com movimento reduzido a foto fica parada. offset fixa o deslocamento, para capturas.">
        <Variantes colunas={3}>
          <Variante rotulo="repouso" className="py-24">
            <FotoFlutuante width={160} initials="JA" meta="IMG-012 · 4:5" offset={{ x: 0, y: 0 }} />
          </Variante>
          <Variante rotulo="cursor acima, à esquerda" className="py-24">
            <FotoFlutuante width={160} initials="JA" meta="IMG-012 · 4:5" offset={{ x: -1, y: -1 }} />
          </Variante>
          <Variante rotulo="cursor abaixo, à direita" className="py-24">
            <FotoFlutuante width={160} initials="JA" meta="IMG-012 · 4:5" offset={{ x: 1, y: 1 }} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            ...PROPS_DE_MIDIA,
            { nome: 'pattern', tipo: "'hachura' | 'grade' | 'none'", padrao: "'hachura'", descricao: 'Trama do bloco neutro.' },
            { nome: 'rotate', tipo: 'number', padrao: '-3', descricao: 'Giro do card, em graus.' },
            { nome: 'width', tipo: 'number', padrao: '240', descricao: 'Largura, em px. O card encolhe junto se o contêiner for menor.' },
            { nome: 'ratio', tipo: 'string', padrao: "'4 / 5'", descricao: 'Proporção da foto.' },
            { nome: 'caption', tipo: 'ReactNode', descricao: 'Legenda em mono embaixo da foto.' },
            { nome: 'parallax', tipo: 'number', padrao: '10', descricao: 'Quanto a moldura anda com o mouse, em px. A foto anda o mesmo tanto a mais, por dentro.' },
            { nome: 'offset', tipo: '{ x: number; y: number }', descricao: 'Fixa o deslocamento, de -1 a 1 em cada eixo, e desliga o mouse.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na área que escuta o mouse.' },
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaNuvemFotos() {
  const [quantas, setQuantas] = useState('5')

  return (
    <>
      <Exemplo
        descricao="Passe o mouse ou leve o foco até a pilha: as fotos se espalham e voltam ao sair."
        className="min-h-240 py-40"
        codigo={`
import { NuvemFotos } from '@/ds/midia/NuvemFotos'

const pessoas = [
  { initials: 'JA', meta: 'IMG-012 · 4:5', alt: 'Júlia Andrade' },
  { initials: 'RM', meta: 'IMG-013 · 4:5', tone: 'claro', alt: 'Rafael Moura' },
  { src: '/fotos/camila.jpg', alt: 'Camila Teixeira' },
]

<NuvemFotos items={pessoas} aria-label="Pessoas aprovadas com o Fitcheck" />
`}
      >
        <div className="flex w-full flex-col items-center gap-24">
          <SegmentedControl
            size="sm"
            aria-label="Quantidade de fotos"
            value={quantas}
            onValueChange={setQuantas}
            options={['3', '4', '5', '6'].map((valor) => ({ value: valor, label: valor }))}
          />
          <NuvemFotos key={quantas} items={PESSOAS.slice(0, Number(quantas))} aria-label="Pessoas aprovadas com o Fitcheck" />
        </div>
      </Exemplo>

      <Secao titulo="Estados" descricao="No toque, a nuvem abre quando entra na tela. Com movimento reduzido, já nasce aberta. spread força um dos dois estados.">
        <Variantes colunas={2}>
          <Variante rotulo="fechada (spread={false})" className="py-16">
            <NuvemFotos items={PESSOAS.slice(0, 4)} size={104} spread={false} />
          </Variante>
          <Variante rotulo="aberta (spread)" className="py-16">
            <NuvemFotos items={PESSOAS.slice(0, 4)} size={104} spread />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Variantes">
        <Variantes colunas={2}>
          <Variante rotulo="3 fotos" className="py-16">
            <NuvemFotos items={PESSOAS.slice(0, 3)} size={104} spread />
          </Variante>
          <Variante rotulo="6 fotos" className="py-16">
            <NuvemFotos items={PESSOAS} size={88} spread />
          </Variante>
          <Variante rotulo='ratio="1 / 1"' className="py-16">
            <NuvemFotos items={PESSOAS.slice(0, 4)} size={104} ratio="1 / 1" spread />
          </Variante>
          <Variante rotulo='pattern="grade"' className="py-16">
            <NuvemFotos items={PESSOAS.slice(1, 5)} size={104} pattern="grade" spread />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          A nuvem é um grupo focável com nome (aria-label): Tab abre, sair do foco fecha. Cada foto usa o próprio alt. Como o espaço da nuvem aberta já está reservado, abrir não
          empurra o que está em volta.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: 'MidiaItem[]', obrigatoria: true, descricao: 'De 3 a 6 fotos, cada uma com src, alt, initials, meta e tone opcionais. O que passar de 6 é ignorado.' },
            { nome: 'size', tipo: 'number', padrao: '148', descricao: 'Largura de cada foto, em px. A nuvem encolhe junto se o contêiner for menor.' },
            { nome: 'ratio', tipo: 'string', padrao: "'4 / 5'", descricao: 'Proporção das fotos.' },
            { nome: 'pattern', tipo: "'hachura' | 'grade' | 'none'", padrao: "'hachura'", descricao: 'Trama dos blocos neutros.' },
            { nome: 'spread', tipo: 'boolean', descricao: 'Força a nuvem aberta ou fechada. Sem ela, abre no hover e no foco.' },
            { nome: 'aria-label', tipo: 'string', padrao: "'Fotos'", descricao: 'Nome do conjunto para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na caixa da nuvem.' },
          ]}
        />
      </Secao>
    </>
  )
}

const TAMANHOS: AvatarMolduraSize[] = ['sm', 'md', 'lg']
const STATUS: AvatarMolduraStatus[] = ['online', 'busy', 'away', 'offline']

function PaginaAvatarMoldura() {
  const [estado, setEstado] = useState('analise')

  return (
    <>
      <Exemplo
        codigo={`
import { AvatarMoldura } from '@/ds/midia/AvatarMoldura'

<AvatarMoldura name="Júlia Andrade" meta="CV-0427 · em análise" size="lg" analyzing marks />

// Quando a foto existir:
<AvatarMoldura name="Júlia Andrade" src="/fotos/julia.jpg" meta="CV-0427 · v3" status="online" />
`}
      >
        <div className="flex flex-col items-center gap-24">
          <SegmentedControl
            size="sm"
            aria-label="Estado"
            value={estado}
            onValueChange={setEstado}
            options={[
              { value: 'pronto', label: 'pronto' },
              { value: 'analise', label: 'em análise' },
            ]}
          />
          <AvatarMoldura
            name="Júlia Andrade"
            meta={estado === 'analise' ? 'CV-0427 · em análise' : 'CV-0427 · v3'}
            size="lg"
            marks
            analyzing={estado === 'analise'}
            status={estado === 'analise' ? undefined : 'online'}
          />
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="O anel em espectro é reservado para quando o Fitcheck está analisando o currículo daquela pessoa.">
        <Variantes colunas={4}>
          <Variante rotulo="padrão">
            <AvatarMoldura name="Júlia Andrade" hideName />
          </Variante>
          <Variante rotulo="analyzing">
            <AvatarMoldura name="Rafael Moura" hideName analyzing />
          </Variante>
          <Variante rotulo="marks">
            <AvatarMoldura name="Camila Teixeira" hideName marks />
          </Variante>
          <Variante rotulo="analyzing + marks">
            <AvatarMoldura name="Lucas Barros" hideName analyzing marks />
          </Variante>
          {TONS.map((tom) => (
            <Variante key={tom} rotulo={`tone="${tom}"`}>
              <AvatarMoldura name="Marina Sales" hideName tone={tom} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho) => (
            <Variante key={tamanho} rotulo={tamanho} className="min-h-104">
              <AvatarMoldura name="Júlia Andrade" meta="CV-0427 · v3" size={tamanho} marks />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={4}>
          {STATUS.map((status) => (
            <Variante key={status} rotulo={`status="${status}"`}>
              <AvatarMoldura name="Pedro Nunes" hideName status={status} />
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          O avatar é lido como uma imagem com o nome da pessoa, mais "em análise" e o status quando existem. O nome visível ao lado fica fora da leitura para não repetir.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Nome da pessoa: vira as iniciais, o texto alternativo e o texto ao lado.' },
            { nome: 'src', tipo: 'string', descricao: 'Endereço da foto. Sem ele, aparece o bloco neutro com as iniciais.' },
            { nome: 'alt', tipo: 'string', descricao: 'Texto alternativo da foto. Por padrão, o nome.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Lado de 40, 56 ou 88px.' },
            { nome: 'analyzing', tipo: 'boolean', padrao: 'false', descricao: 'Troca o anel fino pelo anel do espectro, girando devagar. Parado com movimento reduzido.' },
            { nome: 'marks', tipo: 'boolean', padrao: 'false', descricao: 'Marcas de registro nos quatro cantos.' },
            { nome: 'status', tipo: "'online' | 'busy' | 'away' | 'offline'", descricao: 'Ponto de status no canto inferior direito.' },
            { nome: 'meta', tipo: 'string', descricao: 'Metadado em mono embaixo do nome, como "CV-0427 · v3".' },
            { nome: 'hideName', tipo: 'boolean', padrao: 'false', descricao: 'Mostra só o avatar, sem o nome e o metadado ao lado.' },
            { nome: 'tone', tipo: "'claro' | 'medio' | 'escuro' | 'grafite'", padrao: "'medio'", descricao: 'Cinza do bloco neutro.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras.' },
          ]}
        />
      </Secao>
    </>
  )
}

function PaginaPlaceholder() {
  const [tom, setTom] = useState<PlaceholderTone>('medio')
  const [trama, setTrama] = useState<PlaceholderPattern>('hachura')

  return (
    <>
      <Exemplo
        codigo={`
import { Placeholder } from '@/ds/midia/Placeholder'

<Placeholder ratio="4 / 5" initials="JA" meta="IMG-012 · 4:5" className="rounded-ds-md" />

// Quando a foto existir, o mesmo lugar recebe a imagem:
<Placeholder ratio="4 / 5" src="/fotos/julia.jpg" alt="Júlia Andrade sorrindo" className="rounded-ds-md" />
`}
      >
        <div className="flex w-full flex-col items-center gap-24">
          <div className="flex flex-wrap justify-center gap-8">
            <SegmentedControl size="sm" aria-label="Tom" value={tom} onValueChange={(valor) => setTom(valor as PlaceholderTone)} options={TONS.map((valor) => ({ value: valor, label: valor }))} />
            <SegmentedControl size="sm" aria-label="Trama" value={trama} onValueChange={(valor) => setTrama(valor as PlaceholderPattern)} options={TRAMAS.map((valor) => ({ value: valor, label: valor }))} />
          </div>
          <div className="w-full" style={{ maxWidth: 240 }}>
            <Placeholder ratio="4 / 5" initials="JA" meta="IMG-012 · 4:5" tone={tom} pattern={trama} alt="Lugar da foto de Júlia Andrade" className="rounded-ds-md" />
          </div>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Quatro cinzas do tema, para alternar numa composição sem recorrer a cor.">
        <Variantes colunas={4}>
          {TONS.map((valor) => (
            <Variante key={valor} rotulo={`tone="${valor}"`}>
              <Placeholder ratio="4 / 5" initials="JA" meta="IMG-012 · 4:5" tone={valor} className="rounded-ds-sm" />
            </Variante>
          ))}
        </Variantes>
        <Variantes colunas={3}>
          {TRAMAS.map((valor) => (
            <Variante key={valor} rotulo={`pattern="${valor}"`}>
              <Placeholder ratio="16 / 10" initials="RM" tone="claro" pattern={valor} className="rounded-ds-sm" />
            </Variante>
          ))}
          <Variante rotulo="só metadado">
            <Placeholder ratio="16 / 10" meta="CAPA-003 · 16:10" className="rounded-ds-sm" />
          </Variante>
          <Variante rotulo='ratio="1 / 1"'>
            <div className="w-120">
              <Placeholder ratio="1 / 1" initials="CT" tone="escuro" className="rounded-ds-sm" />
            </div>
          </Variante>
          <Variante rotulo="ocupa o contêiner (sem ratio)">
            <div className="h-104 w-full">
              <Placeholder initials="LB" tone="grafite" meta="IMG-015" className="rounded-ds-sm" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="Com src, o bloco dá lugar à imagem. Se ela falhar ao carregar, o bloco neutro volta sozinho.">
        <Variantes colunas={2}>
          <Variante rotulo="sem src">
            <div className="w-144">
              <Placeholder ratio="4 / 5" initials="MS" meta="IMG-016 · 4:5" className="rounded-ds-sm" />
            </div>
          </Variante>
          <Variante rotulo="src que falhou">
            <div className="w-144">
              <Placeholder ratio="4 / 5" src="/fotos/nao-existe.jpg" alt="Marina Sales" initials="MS" meta="IMG-016 · 4:5" className="rounded-ds-sm" />
            </div>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            ...PROPS_DE_MIDIA,
            { nome: 'pattern', tipo: "'hachura' | 'grade' | 'none'", padrao: "'hachura'", descricao: 'Trama fina por cima do cinza.' },
            { nome: 'ratio', tipo: 'string', descricao: 'Proporção do bloco, como "4 / 5". Sem ela, o bloco ocupa o contêiner.' },
            { nome: 'bleed', tipo: 'number', padrao: '0', descricao: 'Quanto o bloco sobra para fora de um recorte, em px. O metadado recua esse tanto para não ser cortado.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras, como o raio.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'foto-flutuante',
    titulo: 'FotoFlutuante',
    grupo: 'Ilustrações e mídia',
    secao: 'Mídia',
    descricao: 'Foto em card levemente girado, que acompanha o mouse com parallax.',
    Conteudo: PaginaFotoFlutuante,
  },
  {
    slug: 'nuvem-fotos',
    titulo: 'NuvemFotos',
    grupo: 'Ilustrações e mídia',
    secao: 'Mídia',
    descricao: 'Pilha de 3 a 6 fotos que se espalha em leque no hover ou no foco.',
    Conteudo: PaginaNuvemFotos,
  },
  {
    slug: 'avatar-moldura',
    titulo: 'AvatarMoldura',
    grupo: 'Ilustrações e mídia',
    secao: 'Mídia',
    descricao: 'Avatar com moldura técnica: anel fino ou em espectro, marcas de registro e ponto de status.',
    Conteudo: PaginaAvatarMoldura,
  },
  {
    slug: 'placeholder',
    titulo: 'Placeholder',
    grupo: 'Ilustrações e mídia',
    secao: 'Mídia',
    descricao: 'Bloco neutro que guarda o lugar de uma foto, com iniciais e metadado em mono.',
    Conteudo: PaginaPlaceholder,
  },
]

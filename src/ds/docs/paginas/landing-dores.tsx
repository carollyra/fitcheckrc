import { useState } from 'react'
import { BolhaFala } from '../../components/BolhaFala'
import { SegmentedControl } from '../../components/SegmentedControl'
import { TagEtiqueta } from '../../components/TagEtiqueta'
import { Brilho } from '../../formas/Brilho'
import { MapaConexoes, type MapaConexoesItem } from '../../patterns/MapaConexoes'
import { Exemplo, Props, Regras, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

/* ---------- Bolha de fala ---------- */

function PaginaBolhaFala() {
  const [elevada, setElevada] = useState('nao')

  return (
    <>
      <Exemplo
        codigo={`
import { BolhaFala } from '@/ds/components/BolhaFala'

<BolhaFala name="Júlia" detail="UX Designer" avatarSrc="/avatares/julia.webp" elevated={elevada}>
  Mando currículo pra tudo e ninguém responde.
</BolhaFala>
`}
      >
        <div className="flex flex-col items-center gap-20">
          <SegmentedControl
            aria-label="Sombra"
            size="sm"
            value={elevada}
            onValueChange={setElevada}
            options={[
              { value: 'nao', label: 'Em repouso' },
              { value: 'sim', label: 'Elevada' },
            ]}
          />
          <BolhaFala name="Júlia" detail="UX Designer" avatarSrc="/avatares/julia.webp" elevated={elevada === 'sim'} className="max-w-ds-prosa">
            Mando currículo pra tudo e ninguém responde.
          </BolhaFala>
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="Neutra para pessoas. A inversa é só do Fitcheck: superfície escura com fio de espectro, porque ali é o produto que fala."
      >
        <Variantes colunas={2}>
          <Variante rotulo="neutra">
            <BolhaFala name="Rafael" detail="Desenvolvedor" avatarSrc="/avatares/rafael.webp">
              Disseram que eu não tinha a experiência. Mas eu tinha.
            </BolhaFala>
          </Variante>
          <Variante rotulo="inversa">
            <BolhaFala name="Fitcheck" variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
              Ajustei seu currículo para essa vaga.
            </BolhaFala>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Estados" descricao="A bolha não é um controle: os estados vêm de quem a usa, como o mapa de conexões.">
        <Variantes colunas={3}>
          <Variante rotulo="repouso">
            <BolhaFala name="Camila" detail="Marketing" avatarSrc="/avatares/camila.webp">
              Nunca sei o que colocar no resumo.
            </BolhaFala>
          </Variante>
          <Variante rotulo="elevated">
            <BolhaFala name="Camila" detail="Marketing" avatarSrc="/avatares/camila.webp" elevated>
              Nunca sei o que colocar no resumo.
            </BolhaFala>
          </Variante>
          <Variante rotulo="sem foto (iniciais)">
            <BolhaFala name="Camila Reis" detail="Marketing">
              Nunca sei o que colocar no resumo.
            </BolhaFala>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          O avatar leva o nome como texto alternativo e a marca do produto fica escondida de leitores de tela, já que o nome vem logo ao lado. A
          foto só é pedida quando a bolha chega perto da tela; até lá aparecem as iniciais.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'name', tipo: 'string', obrigatoria: true, descricao: 'Quem fala. Vira também o texto alternativo e as iniciais do avatar.' },
            { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'A fala.' },
            { nome: 'detail', tipo: 'ReactNode', descricao: 'Complemento em mono depois do nome: área, cargo, horário.' },
            { nome: 'avatarSrc', tipo: 'string', descricao: 'Foto de quem fala, carregada só quando a bolha chega perto da tela.' },
            { nome: 'mark', tipo: 'ReactNode', descricao: 'Marca no lugar do avatar, para quando quem fala é o produto.' },
            { nome: 'variant', tipo: "'neutra' | 'inversa'", padrao: "'neutra'", descricao: 'A inversa é reservada à fala do Fitcheck.' },
            { nome: 'elevated', tipo: 'boolean', padrao: 'false', descricao: 'Levanta a bolha com uma sombra maior, só com troca de opacidade.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras na caixa, por exemplo largura máxima.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Mapa de conexões ---------- */

const FALAS: MapaConexoesItem[] = [
  { id: 'julia', nome: 'Júlia', area: 'UX Designer', fala: 'Mando currículo pra tudo e ninguém responde.', position: { x: 0, y: 14, anchor: 'left' as const } },
  { id: 'rafael', nome: 'Rafael', area: 'Desenvolvedor', fala: 'Disseram que eu não tinha a experiência.', position: { x: 100, y: 12, anchor: 'right' as const } },
  { id: 'camila', nome: 'Camila', area: 'Marketing', fala: 'Nunca sei o que colocar no resumo.', position: { x: 2, y: 86, anchor: 'left' as const } },
  { id: 'pedro', nome: 'Pedro', area: 'Engenheiro', fala: 'Cada vaga pede uma coisa.', position: { x: 98, y: 88, anchor: 'right' as const } },
].map(({ id, nome, area, fala, position }) => ({
  id,
  position,
  content: ({ active }) => (
    <BolhaFala name={nome} detail={area} avatarSrc={`/avatares/${id}.webp`} elevated={active} className="h-full">
      {fala}
    </BolhaFala>
  ),
}))

const PALAVRAS: MapaConexoesItem[] = [
  { id: 'figma', rotulo: 'Figma', position: { x: 12, y: 18 } },
  { id: 'pesquisa', rotulo: 'Pesquisa com usuários', position: { x: 86, y: 14 } },
  { id: 'metricas', rotulo: 'Métricas de produto', position: { x: 14, y: 84 } },
  { id: 'sistema', rotulo: 'Design system', position: { x: 88, y: 82 } },
  { id: 'testes', rotulo: 'Testes A/B', position: { x: 50, y: 6 } },
].map(({ id, rotulo, position }) => ({ id, position, content: <TagEtiqueta>{rotulo}</TagEtiqueta> }))

function PaginaMapaConexoes() {
  const [quantas, setQuantas] = useState('4')

  return (
    <>
      <Exemplo
        disposicao="livre"
        descricao="Passe o cursor sobre uma fala: os pontos da linha acendem um a um até o centro, que então amplia e segura enquanto o cursor estiver ali."
        codigo={`
import { BolhaFala } from '@/ds/components/BolhaFala'
import { Brilho } from '@/ds/formas/Brilho'
import { MapaConexoes, type MapaConexoesItem } from '@/ds/patterns/MapaConexoes'

const itens: MapaConexoesItem[] = [
  {
    id: 'julia',
    position: { x: 0, y: 14, anchor: 'left' },
    content: ({ active }) => (
      <BolhaFala name="Júlia" detail="UX Designer" avatarSrc="/avatares/julia.webp" elevated={active}>
        Mando currículo pra tudo e ninguém responde.
      </BolhaFala>
    ),
  },
  // ...
]

<MapaConexoes
  aria-label="O que a gente ouve de quem procura emprego"
  items={itens}
  height={360}
  itemMaxWidth={264}
  centerMaxWidth={248}
  center={
    <BolhaFala name="Fitcheck" variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
      Ajustei seu currículo para essa vaga.
    </BolhaFala>
  }
/>
`}
      >
        <div className="flex flex-col gap-24">
          <SegmentedControl
            aria-label="Quantidade de falas"
            size="sm"
            value={quantas}
            onValueChange={setQuantas}
            options={[
              { value: '2', label: '2 falas' },
              { value: '4', label: '4 falas' },
            ]}
            className="self-start"
          />
          <MapaConexoes
            key={quantas}
            aria-label="O que a gente ouve de quem procura emprego"
            items={FALAS.slice(0, Number(quantas))}
            height={360}
            itemMaxWidth={264}
            centerMaxWidth={248}
            center={
              <BolhaFala name="Fitcheck" variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
                Ajustei seu currículo para essa vaga.
              </BolhaFala>
            }
          />
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="O mapa não conhece o conteúdo: itens e centro são qualquer peça do design system. As linhas são calculadas a partir das caixas na tela, então acompanham o tamanho de cada item."
      >
        <Exemplo
          titulo="Com etiquetas"
          disposicao="livre"
          fundo="suave"
          codigo={`
<MapaConexoes
  aria-label="Palavras-chave lidas na vaga"
  height={280}
  items={palavras.map((palavra) => ({
    id: palavra.id,
    position: palavra.position,
    content: <TagEtiqueta>{palavra.rotulo}</TagEtiqueta>,
  }))}
  center={
    <BolhaFala name="Fitcheck" variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
      Li a vaga inteira.
    </BolhaFala>
  }
/>
`}
        >
          <MapaConexoes
            aria-label="Palavras-chave lidas na vaga"
            height={280}
            items={PALAVRAS}
            center={
              <BolhaFala name="Fitcheck" variant="inversa" mark={<Brilho size={20} variant="espectro" />}>
                Li a vaga inteira.
              </BolhaFala>
            }
          />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Tudo o que muda no hover, só com mouse. No toque nada acontece.">
        <Regras
          pode={[
            'Repouso: linhas pontilhadas neutras, itens flutuando de leve, cada um no seu ritmo.',
            'Hover em um item: ele amplia um pouco, os outros vão a 70% de opacidade e os pontos da linha dele acendem em espectro, do item até o centro.',
            'Pontos no centro: o nó central amplia (1.04) com brilho difuso em espectro e segura até o cursor sair. Ao sair, item e centro voltam juntos.',
            'Movimento reduzido: sem flutuação, sem ampliação e sem pontos correndo; só a troca de opacidade.',
          ]}
          naoPode={[
            'Usar o mapa para navegação ou ação: os itens não são clicáveis.',
            'Passar de 6 ou 7 itens, ou colocar um item na mesma faixa do centro sem espaço para a linha.',
            'Pintar os itens com o espectro: ele fica nos pontos acesos e no nó central, que é onde o Fitcheck age.',
          ]}
        />
      </Secao>

      <Secao titulo="Responsivo e acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-muted">
          A partir de 1024px de janela o palco abre com as posições e as linhas. Abaixo disso os itens viram uma grade de duas colunas (768px) ou
          uma coluna, as linhas somem e o nó central fecha a lista. A marcação é uma lista comum, com o nó central como último item, e as linhas
          ficam fora da leitura de tela.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'items', tipo: 'MapaConexoesItem[]', obrigatoria: true, descricao: 'Itens em volta do centro, na ordem de leitura.' },
            {
              nome: 'center',
              tipo: 'ReactNode | ((estado: { active: boolean }) => ReactNode)',
              obrigatoria: true,
              descricao: 'Nó central, para onde todas as linhas correm. Como função, recebe se ele está respondendo a um item.',
            },
            { nome: 'centerPosition', tipo: '{ x: number; y: number }', padrao: '{ x: 50, y: 50 }', descricao: 'Meio do nó central no palco, de 0 a 100.' },
            { nome: 'height', tipo: 'number', padrao: '460', descricao: 'Altura do palco, em px, quando o mapa está aberto.' },
            { nome: 'itemMaxWidth', tipo: 'number', padrao: '288', descricao: 'Largura máxima de cada item no mapa, em px.' },
            { nome: 'centerMaxWidth', tipo: 'number', padrao: 'itemMaxWidth', descricao: 'Largura máxima do nó central no mapa, em px.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome acessível da lista.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no palco.' },
          ]}
        />
        <Props
          titulo="MapaConexoesItem"
          linhas={[
            { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador estável do item.' },
            {
              nome: 'content',
              tipo: 'ReactNode | ((estado: { active: boolean; dimmed: boolean }) => ReactNode)',
              obrigatoria: true,
              descricao: 'O que aparece no item. Como função, recebe se ele está sob o cursor ou esmaecido.',
            },
            {
              nome: 'position',
              tipo: "{ x: number; y: number; anchor?: 'left' | 'center' | 'right' }",
              obrigatoria: true,
              descricao: 'Posição no palco, de 0 a 100. `y` é o meio do item; `anchor` diz qual lado dele encosta em `x`.',
            },
            { nome: 'float', tipo: '{ duration: number; delay: number }', descricao: 'Duração e atraso, em segundos, da flutuação deste item.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'mapa-conexoes',
    titulo: 'Mapa de conexões',
    grupo: 'Patterns',
    secao: 'Landing',
    descricao: 'Itens em volta de um nó central, ligados por linhas pontilhadas que acendem ponto a ponto no hover.',
    Conteudo: PaginaMapaConexoes,
  },
  {
    slug: 'bolha-fala',
    titulo: 'Bolha de fala',
    grupo: 'Componentes',
    secao: 'Exibição',
    descricao: 'Fala curta de uma pessoa, com avatar, nome e área em mono.',
    Conteudo: PaginaBolhaFala,
  },
]

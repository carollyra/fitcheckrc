import { useState } from 'react'
import { Button } from '../../components/Button'
import { CartaoCurriculo3D, type CartaoFinish } from '../../components/CartaoCurriculo3D'
import { ScoreRing } from '../../components/ScoreRing'
import { CarrosselPerspectiva } from '../../patterns/CarrosselPerspectiva'
import { Exemplo, Props, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

type Versao = { empresa: string; cargo: string; nota: number; acabamento: CartaoFinish }

const VERSOES: Versao[] = [
  { empresa: 'Mercado Livre', cargo: 'Product designer', nota: 84, acabamento: 'musgo' },
  { empresa: 'Nubank', cargo: 'Product Designer', nota: 86, acabamento: 'papel' },
  { empresa: 'iFood', cargo: 'UX Designer', nota: 82, acabamento: 'vinho' },
  { empresa: 'Itaú', cargo: 'Designer de Produto', nota: 88, acabamento: 'marinho' },
  { empresa: 'Stone', cargo: 'UX designer pleno', nota: 93, acabamento: 'mostarda' },
]

const ETAPAS = ['Cole a vaga', 'Envie o currículo', 'Veja a nota', 'Ajuste pelo chat', 'Baixe a versão']

const RETO = { x: 0, y: 0 }

function PaginaCarrosselPerspectiva() {
  const [atual, setAtual] = useState(2)

  return (
    <>
      <Exemplo
        disposicao="livre"
        className="px-0 md:px-0"
        descricao="Arraste com o mouse, deslize no toque, use as setas da tela ou, com o foco no carrossel, as do teclado. O item do centro fica reto e mostra a legenda."
        codigo={`
import { CarrosselPerspectiva } from '@/ds/patterns/CarrosselPerspectiva'
import { CartaoCurriculo3D } from '@/ds/components/CartaoCurriculo3D'
import { ScoreRing } from '@/ds/components/ScoreRing'

const [atual, setAtual] = useState(2)

<CarrosselPerspectiva
  aria-label="Versões do currículo, uma por vaga"
  items={versoes}
  index={atual}
  onIndexChange={setAtual}
  getKey={(versao) => versao.empresa}
  getItemLabel={(versao) => \`\${versao.empresa}, \${versao.cargo}\`}
  renderItem={(versao) => (
    <CartaoCurriculo3D size="lg" finish={versao.acabamento} tilt={{ x: 0, y: 0 }} company={versao.empresa} score={versao.nota} />
  )}
  renderCaption={(versao) => (
    <div className="flex items-center gap-12">
      <ScoreRing value={versao.nota} size="sm" />
      <p className="ds-rotulo">{versao.empresa} · {versao.cargo}</p>
    </div>
  )}
/>
`}
      >
        <div className="flex flex-col items-center gap-16">
          <CarrosselPerspectiva
            aria-label="Versões do currículo, uma por vaga"
            items={VERSOES}
            index={atual}
            onIndexChange={setAtual}
            getKey={(versao) => versao.empresa}
            getItemLabel={(versao) => `${versao.empresa}, ${versao.cargo}`}
            renderItem={(versao) => (
              <CartaoCurriculo3D
                size="lg"
                finish={versao.acabamento}
                tilt={RETO}
                company={versao.empresa}
                jobTitle={versao.cargo}
                score={versao.nota}
                chip={null}
              />
            )}
            renderCaption={(versao) => (
              <div className="flex items-center gap-12">
                <ScoreRing value={versao.nota} size="sm" />
                <p className="ds-rotulo text-ds-fg">
                  {versao.empresa} · {versao.cargo}
                </p>
              </div>
            )}
          />
          <div className="flex flex-wrap items-center justify-center gap-8 px-24">
            <p aria-live="polite" className="text-ds-legenda text-ds-fg-muted">
              onIndexChange({atual})
            </p>
            <Button variant="tertiary" size="sm" onClick={() => setAtual(0)}>
              Ir ao primeiro
            </Button>
          </div>
        </div>
      </Exemplo>

      <Secao
        titulo="Variantes"
        descricao="O carrossel é genérico: recebe os itens e desenha cada um com renderItem. Largura, vão e giro são ajustáveis, e os controles podem sair quando a página já tem os seus."
      >
        <Exemplo
          titulo="Itens quaisquer, giro curto"
          disposicao="livre"
          className="px-0 md:px-0"
          codigo={`
<CarrosselPerspectiva
  aria-label="Etapas da análise"
  items={etapas}
  itemWidth={220}
  gap={16}
  rotation={18}
  renderItem={(etapa, { index, active }) => (
    <div className="flex h-144 w-full flex-col justify-between rounded-ds-lg border border-ds-border bg-ds-surface p-20">
      <p className="ds-rotulo">{String(index + 1).padStart(2, '0')}</p>
      <p className={active ? 'text-ds-corpo font-semibold text-ds-fg' : 'text-ds-corpo font-semibold text-ds-fg-muted'}>{etapa}</p>
    </div>
  )}
/>
`}
        >
          <CarrosselPerspectiva
            aria-label="Etapas da análise"
            items={ETAPAS}
            itemWidth={220}
            gap={16}
            rotation={18}
            renderItem={(etapa, { index, active }) => (
              <div className="flex h-144 w-full flex-col justify-between rounded-ds-lg border border-ds-border bg-ds-surface p-20">
                <p className="ds-rotulo">{String(index + 1).padStart(2, '0')}</p>
                <p className={active ? 'text-ds-corpo font-semibold text-ds-fg' : 'text-ds-corpo font-semibold text-ds-fg-muted'}>{etapa}</p>
              </div>
            )}
          />
        </Exemplo>
        <Exemplo
          titulo="Sem controles"
          disposicao="livre"
          className="px-0 md:px-0"
          codigo={`<CarrosselPerspectiva aria-label="Etapas da análise" items={etapas} controls={false} itemWidth={220} renderItem={desenhar} />`}
        >
          <CarrosselPerspectiva
            aria-label="Etapas da análise, sem controles"
            items={ETAPAS}
            controls={false}
            itemWidth={220}
            gap={16}
            defaultIndex={1}
            renderItem={(etapa, { index }) => (
              <div className="flex h-144 w-full flex-col justify-between rounded-ds-lg border border-ds-border bg-ds-surface p-20">
                <p className="ds-rotulo">{String(index + 1).padStart(2, '0')}</p>
                <p className="text-ds-corpo font-semibold text-ds-fg">{etapa}</p>
              </div>
            )}
          />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <ul className="flex max-w-ds-prosa list-disc flex-col gap-8 pl-20 text-ds-legenda text-ds-fg-secondary">
          <li>Central: reto, em tamanho e opacidade cheios, com a legenda visível e aria-current.</li>
          <li>Lateral: gira até o valor de rotation voltado para o centro, encolhe 10% e apaga um pouco. Clicar nele o traz ao centro.</li>
          <li>Arrastando: o cursor vira mão fechada, o encaixe é suspenso e, ao soltar, o impulso escolhe o item em que a mola encaixa.</li>
          <li>Nas pontas: a seta daquele lado fica desabilitada. Não há volta do último para o primeiro.</li>
          <li>Foco: anel de foco no trilho inteiro, que recebe as setas, Home e End.</li>
          <li>Menos movimento: sem giro nem escala, e a troca acontece sem animação.</li>
        </ul>
      </Secao>

      <Secao titulo="Comportamento">
        <p className="max-w-ds-prosa text-ds-legenda text-ds-fg-secondary">
          A rolagem é nativa, com scroll-snap no centro: toque e trackpad funcionam sem código. Giro, escala e opacidade saem da posição de
          rolagem e são escritos direto no estilo de cada item, só com transform e opacity, sem renderizar de novo. O will-change entra durante o
          movimento e sai quando o carrossel para. Em telas estreitas o item ocupa no máximo 72% da largura, para os vizinhos aparecerem nas
          bordas. Dentro de um item com inclinação própria, como o CartaoCurriculo3D, desligue-a com tilt para não brigar com o giro.
        </p>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-legenda text-ds-fg-secondary">
          O carrossel é um grupo com nome (aria-label obrigatório) e cada item anuncia a posição e o nome dado por getItemLabel. O trilho é
          focável e responde às setas esquerda e direita, Home e End. As setas da tela são botões com rótulo, e a troca de item é anunciada
          numa região aria-live. O indicador "02 / 05" é visual, por isso fica fora da leitura de tela.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="CarrosselPerspectiva<T>"
          linhas={[
            { nome: 'items', tipo: 'T[]', obrigatoria: true, descricao: 'Os itens do carrossel.' },
            {
              nome: 'renderItem',
              tipo: '(item: T, estado: { index: number; active: boolean }) => ReactNode',
              obrigatoria: true,
              descricao: 'Desenha cada item. active é verdadeiro no item do centro.',
            },
            { nome: 'aria-label', tipo: 'string', obrigatoria: true, descricao: 'Nome do carrossel para leitores de tela.' },
            { nome: 'renderCaption', tipo: '(item: T, estado) => ReactNode', descricao: 'Legenda abaixo do item. Só a do item central fica visível.' },
            { nome: 'getKey', tipo: '(item: T, index: number) => string | number', padrao: 'índice', descricao: 'Chave estável de cada item.' },
            { nome: 'getItemLabel', tipo: '(item: T, index: number) => string', descricao: 'Nome de cada item para leitores de tela.' },
            { nome: 'itemWidth', tipo: 'number', padrao: '320', descricao: 'Largura de cada item, em px. Em telas estreitas, no máximo 72% do carrossel.' },
            { nome: 'gap', tipo: 'number', padrao: '32', descricao: 'Espaço entre os itens, em px. Em telas estreitas, no máximo 4% do carrossel.' },
            { nome: 'rotation', tipo: 'number', padrao: '34', descricao: 'Giro máximo dos itens laterais, em graus.' },
            { nome: 'index', tipo: 'number', descricao: 'Item central, no modo controlado.' },
            { nome: 'defaultIndex', tipo: 'number', padrao: '0', descricao: 'Item central inicial, no modo não controlado.' },
            { nome: 'onIndexChange', tipo: '(index: number) => void', descricao: 'Chamado quando outro item chega ao centro.' },
            { nome: 'controls', tipo: 'boolean', padrao: 'true', descricao: 'Mostra as setas e o indicador de posição.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'carrossel-perspectiva',
    titulo: 'CarrosselPerspectiva',
    grupo: 'Patterns',
    descricao: 'Carrossel arrastável em que os itens giram em perspectiva ao se afastar do centro.',
    Conteudo: PaginaCarrosselPerspectiva,
  },
]

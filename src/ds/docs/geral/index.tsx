import { Link } from 'react-router'
import { VERSAO } from '../../versao'
import { Codigo, Lista, Prosa, Regras, Secao, Subtitulo, Tabela } from '../blocos'
import { paginas as todas } from '../registro'
import type { PaginaDoc } from '../tipos'
import { PaginaCores, PaginaElevacao, PaginaEspacamento, PaginaMovimento, PaginaRaios, PaginaTipografia } from './fundamentos'

const moldura = 'overflow-hidden rounded-ds-md border border-ds-hairline'

/* ---------- Início ---------- */

function Vitrine({ grupo }: { grupo: PaginaDoc['grupo'] }) {
  const lista = todas.filter((pagina) => pagina.grupo === grupo && pagina.Vitrine)
  if (lista.length === 0) return null
  return (
    <Secao titulo={grupo}>
      <ul role="list" data-doc-preview className="grid grid-cols-1 gap-px overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-canvas @tela-sm:grid-cols-2 @tela-lg:grid-cols-3">
        {lista.map((pagina) => {
          const Demo = pagina.Vitrine!
          return (
            <li key={pagina.slug} className="relative flex h-[232px] min-w-0 flex-col bg-ds-canvas outline outline-1 outline-ds-hairline">
              <Link
                to={`/design-system/${pagina.slug}`}
                className="ds-foco absolute top-10 left-12 z-(--ds-z-raised) rounded-ds-xs text-ds-pequeno text-ds-subtle transition-colors duration-200 hover:text-ds-strong"
              >
                {pagina.titulo}
              </Link>
              <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden px-20 pt-36 pb-20">
                <Demo />
              </div>
            </li>
          )
        })}
      </ul>
    </Secao>
  )
}

function PaginaInicio() {
  return (
    <>
      <Prosa>
        <p>
          O design system do Fitcheck reúne os tokens, os componentes e os blocos que montam o produto e a landing. A direção se chama
          Inverno: fundo branco, linhas finas, texto em tinta quente, vinho como cor de marca e uma só família tipográfica, a Inter.
        </p>
        <p>Cada célula abaixo é o componente de verdade, funcionando. O nome leva à página dele.</p>
      </Prosa>
      <Vitrine grupo="Componentes" />
      <Vitrine grupo="Blocos" />
      <Vitrine grupo="Mídia" />
    </>
  )
}

/* ---------- Instalação ---------- */

function PaginaInstalacao() {
  return (
    <>
      <Secao titulo="Onde o código mora" descricao="O design system vive dentro do repositório do Fitcheck, em src/ds. Não há pacote para instalar: importe pelo alias @/.">
        <Tabela
          colunas={['Pasta', 'O que tem']}
          linhas={[
            ['src/ds/tokens', 'Variáveis CSS, tema do Tailwind e os mesmos valores em TypeScript.'],
            ['src/ds/components', 'Componentes: os primitivos reutilizáveis.'],
            ['src/ds/patterns', 'Blocos: composições com regra de negócio do Fitcheck.'],
            ['src/ds/midia', 'Peças de mídia e os cartões da landing.'],
            ['src/ds/docs', 'Esta documentação.'],
          ]}
        />
      </Secao>

      <Secao titulo="Importar os estilos" descricao="Os tokens entram uma vez, no CSS de entrada do app, depois do Tailwind.">
        <Codigo className={moldura} codigo={`@import 'tailwindcss';\n@import './ds/tokens/tokens.css';`} />
      </Secao>

      <Secao titulo="Importar componentes">
        <div className="flex flex-col gap-10">
          <Subtitulo>Pacote principal</Subtitulo>
          <Prosa>
            <p>Um ponto de entrada só, bom para telas que usam várias peças.</p>
          </Prosa>
          <Codigo className={moldura} codigo={`import { Button, Input, Banner } from '@/ds'`} />
        </div>
        <div className="flex flex-col gap-10">
          <Subtitulo>Granular</Subtitulo>
          <Prosa>
            <p>Um arquivo por componente, para quem quer deixar explícito o que a tela carrega.</p>
          </Prosa>
          <Codigo className={moldura} codigo={`import { Button } from '@/ds/components/Button'`} />
        </div>
      </Secao>

      <Secao titulo="Isolar a raiz" descricao="A classe ds liga a tipografia e as cores de base. O atributo data-mode escolhe o modo e pode ficar em qualquer elemento pai.">
        <Codigo
          className={moldura}
          codigo={`
<div className="ds" data-mode="light">
  <App />
</div>
`}
        />
      </Secao>

      <Secao titulo="Exemplo de uso">
        <Codigo
          className={moldura}
          codigo={`
import { Button } from '@/ds'

export function Entrada() {
  return (
    <main className="ds bg-ds-canvas text-ds-default">
      <p className="ds-rotulo">Análise do currículo</p>
      <h1 className="text-ds-secao text-ds-strong">
        Seu currículo,
        <span className="ds-destaque block">na medida da vaga.</span>
      </h1>
      <Button>Analisar currículo</Button>
    </main>
  )
}
`}
        />
      </Secao>

      <Secao titulo="Utilitários">
        <Tabela
          colunas={['Classe', 'Para quê']}
          linhas={[
            ['ds', 'Raiz: família Inter, tamanho óptico automático, números tabulares, cor de texto e fundo.'],
            ['ds-foco', 'Anel de foco visível só pelo teclado.'],
            ['ds-rotulo', 'Rótulo pequeno em caixa alta.'],
            ['ds-destaque', 'Segunda linha de um título, em inactive.'],
            ['ds-vidro', 'Barra translúcida com desfoque.'],
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Componentes x Blocos ---------- */

function PaginaComponentesBlocos() {
  return (
    <>
      <Secao titulo="Componentes" descricao="Primitivos reutilizáveis. Não sabem nada do Fitcheck: recebem tudo por props e servem em qualquer tela.">
        <Lista
          itens={[
            'Exemplos: Button, Input, Dialog, Table, Toast.',
            'A API é estável: uma mudança que quebra entra no changelog.',
            'Importe e use como estão. Se precisar mudar o comportamento, a mudança é no design system.',
          ]}
        />
      </Secao>

      <Secao titulo="Blocos" descricao="Composições de componentes com uma regra de negócio do Fitcheck dentro: sabem o que é um currículo, uma vaga e uma nota.">
        <Lista
          itens={[
            'Exemplos: Lista de currículos, Excluir currículo, Card de análise, Card de plano.',
            'Usam só componentes e tokens do design system, sem estilo solto.',
            'Podem ser copiados e adaptados por tela. O bloco é um ponto de partida, o componente é um contrato.',
          ]}
        />
      </Secao>

      <Secao titulo="Como decidir">
        <Tabela
          colunas={['Pergunta', 'Componente', 'Bloco']}
          linhas={[
            ['Serve fora do Fitcheck?', 'Sim', 'Não'],
            ['Tem texto ou regra do produto?', 'Não', 'Sim'],
            ['Quem muda?', 'O design system', 'A tela que usa'],
            ['Onde fica?', 'src/ds/components', 'src/ds/patterns'],
          ]}
        />
      </Secao>

      <Secao titulo="Regras">
        <Regras
          pode={['Montar um bloco só com componentes do design system.', 'Promover a componente o que se repete em três blocos.', 'Adaptar um bloco à tela que o usa.']}
          naoPode={['Colocar texto do produto dentro de um componente.', 'Criar estilo solto num bloco para fugir de um componente.', 'Duplicar um componente para mudar um detalhe.']}
        />
      </Secao>
    </>
  )
}

/* ---------- Espaçamento e raios ---------- */

function PaginaEspacamentoRaios() {
  return (
    <>
      <PaginaEspacamento />
      <PaginaRaios />
      <PaginaElevacao />
    </>
  )
}

/* ---------- Acessibilidade ---------- */

function PaginaAcessibilidade() {
  return (
    <>
      <Prosa>
        <p>
          Todo componente segue as mesmas regras e traz, na própria página, uma seção de acessibilidade com o que é específico dele. A meta
          é o nível AA das WCAG 2.2.
        </p>
      </Prosa>

      <Secao titulo="Contraste" descricao="Texto normal com 4,5:1 ou mais; texto grande e peças de interface com 3:1 ou mais, nos dois modos.">
        <Tabela
          colunas={['Par', 'Uso', 'Contraste no claro']}
          linhas={[
            ['strong sobre canvas', 'Títulos', '15,9:1'],
            ['default sobre canvas', 'Texto corrido', '12,9:1'],
            ['subtle sobre canvas', 'Texto secundário', '4,8:1'],
            ['on-brand sobre brand', 'Botão primário', '12,7:1'],
            ['link sobre canvas', 'Links', '11,0:1'],
          ]}
        />
        <Prosa>
          <p>
            O token <code>inactive</code> (2,7:1 sobre o canvas) fica só em texto grande decorativo, como a segunda linha de um título, cuja
            informação já está na primeira. <code>placeholder</code> nunca carrega informação que não esteja também no rótulo.
          </p>
        </Prosa>
      </Secao>

      <Secao titulo="Foco visível" descricao="O anel de foco tem 2px, cor focus e 2px de afastamento. Aparece só na navegação por teclado (focus-visible).">
        <Lista
          itens={[
            'Nenhum componente remove o contorno sem pôr outro no lugar.',
            'Diálogos, folhas e a paleta de comandos prendem o foco enquanto abertos e o devolvem a quem abriu.',
            'A ordem do foco segue a ordem visual.',
          ]}
        />
      </Secao>

      <Secao titulo="Teclado" descricao="Tudo o que se faz com o mouse se faz com o teclado.">
        <Tabela
          colunas={['Tecla', 'Efeito']}
          linhas={[
            ['Tab e Shift+Tab', 'Anda entre controles.'],
            ['Enter e Espaço', 'Ativa botões, caixas e opções.'],
            ['Setas', 'Andam dentro de um grupo: abas, rádios, menus, listas, calendário.'],
            ['Home e End', 'Primeiro e último item de um grupo.'],
            ['Esc', 'Fecha a sobreposição de cima e devolve o foco.'],
            ['⌘K ou Ctrl+K', 'Abre a paleta de comandos.'],
          ]}
        />
      </Secao>

      <Secao titulo="Leitores de tela">
        <Lista
          itens={[
            'Todo controle tem nome acessível: rótulo visível, aria-label ou aria-labelledby.',
            'Erros de campo ficam ligados ao campo por aria-describedby e marcam aria-invalid.',
            'Mudanças que acontecem longe do foco (toast, cópia, carregamento) são anunciadas por uma região viva.',
            'Ícone decorativo leva aria-hidden; ícone que é a única pista leva texto alternativo.',
            'Status nunca é passado só pela cor: sempre há ícone ou texto.',
          ]}
        />
      </Secao>

      <Secao titulo="Movimento reduzido" descricao="Com prefers-reduced-motion, nada se move sozinho.">
        <Lista
          itens={[
            'Laços, parallax e animações guiadas pela rolagem param; o estado final aparece direto.',
            'Entradas e saídas viram um fade curto, sem deslocamento nem escala.',
            'Vídeo de fundo vira a imagem do poster.',
          ]}
        />
      </Secao>

      <Secao titulo="Como testar">
        <Lista
          itens={[
            'Percorra a tela só com o teclado, do início ao fim.',
            'Ligue o leitor de tela e confira nome, papel e estado de cada controle.',
            'Amplie a página para 200% e confira que nada some nem se sobrepõe.',
            'Ligue a preferência por menos movimento no sistema e recarregue.',
            'Confira os dois modos, claro e escuro.',
          ]}
        />
      </Secao>
    </>
  )
}

/* ---------- Changelog ---------- */

const VERSOES: { versao: string; data: string; titulo: string; itens: string[] }[] = [
  {
    versao: VERSAO,
    data: '21 de dezembro de 2026',
    titulo: 'Inverno',
    itens: [
      'Paleta Inverno: fundo branco, tinta quente e vinho como cor de marca.',
      'Cards e objetos da landing numa família só: branco, rosé claro, vinho e vinho escuro.',
      'Cores nomeadas pelo papel (canvas, base, elevated, strong, subtle, hairline…), com o modo trocado por data-mode.',
      'Tipografia só em Inter, com tamanho óptico automático e uma escala de dez estilos.',
      'Documentação refeita: um esqueleto único por componente, paleta de comandos e cópia da página em markdown.',
      'Saem o espectro, os gradientes em texto e a fonte mono.',
    ],
  },
  {
    versao: '2.0.0',
    data: '16 de dezembro de 2026',
    titulo: 'Tech',
    itens: ['Neutros frios, índigo e espectro.', 'Cartão-currículo 3D como documento técnico.', 'Seção de ilustrações e mídia.'],
  },
  {
    versao: '1.0.0',
    data: '16 de dezembro de 2026',
    titulo: 'Sob medida',
    itens: ['Primeiros fundamentos, componentes e patterns.', 'Documentação em /design-system.'],
  },
]

function PaginaChangelog() {
  return (
    <>
      {VERSOES.map((entrada) => (
        <Secao key={entrada.versao} titulo={`${entrada.versao} · ${entrada.titulo}`} descricao={entrada.data}>
          <Lista itens={entrada.itens} />
        </Secao>
      ))}
    </>
  )
}

export const paginas: PaginaDoc[] = [
  { slug: 'inicio', titulo: 'Início', grupo: 'Geral', descricao: 'Tudo o que monta o Fitcheck, funcionando numa página só.', Conteudo: PaginaInicio },
  { slug: 'instalacao', titulo: 'Instalação', grupo: 'Geral', descricao: 'Onde o design system mora e como importar estilos e componentes.', Conteudo: PaginaInstalacao },
  {
    slug: 'componentes-x-blocos',
    titulo: 'Componentes x Blocos',
    grupo: 'Geral',
    descricao: 'Componentes são primitivos reutilizáveis; blocos são composições com regra de negócio do Fitcheck.',
    Conteudo: PaginaComponentesBlocos,
  },
  { slug: 'cores', titulo: 'Cores', grupo: 'Geral', descricao: 'A paleta Inverno em tokens nomeados pelo papel, nos modos claro e escuro.', Conteudo: PaginaCores },
  { slug: 'tipografia', titulo: 'Tipografia', grupo: 'Geral', descricao: 'Só Inter, numa escala única de dez estilos, no padrão Apple.', Conteudo: PaginaTipografia },
  {
    slug: 'espacamento-e-raios',
    titulo: 'Espaçamento e raios',
    grupo: 'Geral',
    descricao: 'A escala em base 4, os raios de canto, as sombras e a ordem das camadas.',
    Conteudo: PaginaEspacamentoRaios,
  },
  { slug: 'movimento', titulo: 'Movimento', grupo: 'Geral', descricao: 'Durações, curvas, as duas molas e as regras de movimento reduzido.', Conteudo: PaginaMovimento },
  { slug: 'acessibilidade', titulo: 'Acessibilidade', grupo: 'Geral', descricao: 'As regras que valem para todo componente: contraste, foco, teclado, leitores de tela e movimento.', Conteudo: PaginaAcessibilidade },
  { slug: 'changelog', titulo: 'Changelog', grupo: 'Geral', descricao: 'O que mudou em cada versão do design system.', Conteudo: PaginaChangelog },
]

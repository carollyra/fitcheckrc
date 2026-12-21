import { useState, type ComponentType, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { AnelEnchendo } from '../../ilustracoes/AnelEnchendo'
import { Carregando } from '../../ilustracoes/Carregando'
import type { IlustracaoProps, IlustracaoSize } from '../../ilustracoes/comum'
import { DiffReescrevendo } from '../../ilustracoes/DiffReescrevendo'
import { FeixeLendoVaga } from '../../ilustracoes/FeixeLendoVaga'
import { TagAdicionada } from '../../ilustracoes/TagAdicionada'
import { VazioSemCurriculo } from '../../ilustracoes/VazioSemCurriculo'
import { VazioSemVaga } from '../../ilustracoes/VazioSemVaga'
import { VersoesEmpilhando } from '../../ilustracoes/VersoesEmpilhando'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc, PropDoc } from '../tipos'

const TAMANHOS: IlustracaoSize[] = ['sm', 'md', 'lg']

const PROPS_COMUNS: PropDoc[] = [
  { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Largura de 160, 240 ou 360px. A proporção é sempre 4:3.' },
  { nome: 'title', tipo: 'string', descricao: 'Descrição para leitores de tela: vira role="img" com <title>. Sem ela, a ilustração é decorativa (aria-hidden).' },
  { nome: 'animated', tipo: 'boolean', padrao: 'true', descricao: 'Com false o desenho fica parado: no repouso ou, junto com active, no quadro final.' },
  { nome: 'active', tipo: 'boolean', padrao: 'false', descricao: 'Força o estado de hover. Serve para ligar a cena ao hover ou ao foco de um elemento de fora.' },
  { nome: 'loop', tipo: 'boolean', padrao: 'false', descricao: 'Roda sozinha, em loop com pausa, enquanto estiver visível. Sem ela, roda uma vez ao entrar na tela e de novo a cada hover.' },
  { nome: 'className', tipo: 'string', descricao: 'Classes no SVG. Com w-full a ilustração ocupa a largura do contêiner.' },
]

type Ficha = {
  /** Nome do componente e do arquivo em src/ds/ilustracoes. */
  nome: string
  Desenho: ComponentType<IlustracaoProps>
  /** O que acontece no hover, em uma frase. */
  cena: string
  /** Descrição usada no exemplo com `title`. */
  titulo: string
  /** Variantes das props específicas: o rótulo é o trecho de código. */
  extras?: Array<{ rotulo: string; desenho: ReactNode }>
  /** Como fica o quadro com movimento reduzido. */
  reduzido: string
  props?: PropDoc[]
}

function PaginaIlustracao({ nome, Desenho, cena, titulo, extras = [], reduzido, props = [] }: Ficha) {
  const [ativa, setAtiva] = useState(false)

  return (
    <>
      <Exemplo
        className="flex-col"
        codigo={`
import { ${nome} } from '@/ds/ilustracoes/${nome}'

<${nome} size="lg" />
<${nome} size="lg" active={ativa} />
`}
      >
        <Desenho size="lg" active={ativa} />
        <div className="flex flex-wrap items-center justify-center gap-12">
          <span className="ds-rotulo">Passe o mouse</span>
          <Button size="sm" variant="tertiary" aria-pressed={ativa} onClick={() => setAtiva((atual) => !atual)}>
            {ativa ? 'Soltar active' : 'Forçar active'}
          </Button>
        </div>
      </Exemplo>

      <Secao titulo="Tamanhos" descricao="Três larguras fixas, ou a largura do contêiner com className.">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho) => (
            <Variante key={tamanho} rotulo={`size="${tamanho}"`}>
              <Desenho size={tamanho} />
            </Variante>
          ))}
        </Variantes>
        <Exemplo disposicao="livre" codigo={`<${nome} className="w-full" />`}>
          <div className="mx-auto w-full" style={{ maxWidth: 560 }}>
            <Desenho className="w-full" />
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Variantes" descricao={`Em repouso o desenho é neutro, em traço fino de tinta, com um único detalhe em vinho. No hover, ${cena}`}>
        <Variantes colunas={3}>
          <Variante rotulo="repouso">
            <Desenho animated={false} />
          </Variante>
          <Variante rotulo="active">
            <Desenho active />
          </Variante>
          <Variante rotulo="loop">
            <Desenho loop />
          </Variante>
          <Variante rotulo="animated={false} active">
            <Desenho animated={false} active />
          </Variante>
          <Variante rotulo={`title="…"`}>
            <Desenho title={titulo} />
          </Variante>
          {extras.map((extra) => (
            <Variante key={extra.rotulo} rotulo={extra.rotulo}>
              {extra.desenho}
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Movimento reduzido" descricao={`Com prefers-reduced-motion nada se move e o hover não faz nada: ${reduzido}`}>
        <Exemplo codigo={`<${nome} animated={false} active />`}>
          <Desenho animated={false} active />
        </Exemplo>
      </Secao>

      <Secao titulo="Props">
        <Props linhas={[...props, ...PROPS_COMUNS]} />
      </Secao>
    </>
  )
}

const FEIXE: Ficha = {
  nome: 'FeixeLendoVaga',
  Desenho: FeixeLendoVaga,
  cena: 'a linha de leitura desce pela vaga, cada palavra-chave é marcada em mostarda quando ela passa e vira uma tag ao lado, e o contador sobe.',
  titulo: 'O Fitcheck lendo a vaga e separando as palavras-chave',
  extras: [
    { rotulo: 'keywords, total', desenho: <FeixeLendoVaga keywords={['Figma', 'UX', 'testes']} total={8} active /> },
  ],
  reduzido: 'a ilustração mostra a linha de leitura no fim da folha, as quatro tags e o contador em 4/6.',
  props: [
    { nome: 'keywords', tipo: 'string[]', padrao: "['React', 'SQL', 'Scrum', 'inglês']", descricao: 'Até quatro palavras-chave, na ordem em que a linha de leitura as encontra. Palavras curtas, de até 9 letras.' },
    { nome: 'total', tipo: 'number', padrao: '6', descricao: 'Total de palavras-chave da vaga, mostrado no contador.' },
  ],
}

const ANEL: Ficha = {
  nome: 'AnelEnchendo',
  Desenho: AnelEnchendo,
  cena: 'o arco enche em vinho sólido a partir do zero e o número conta junto até a nota.',
  titulo: 'Nota de aderência: 92 de 100',
  extras: [{ rotulo: 'value={64}', desenho: <AnelEnchendo value={64} active /> }],
  reduzido: 'o anel já aparece cheio em vinho, com a nota final.',
  props: [{ nome: 'value', tipo: 'number', padrao: '92', descricao: 'Nota de 0 a 100 em que o anel para.' }],
}

const TAG: Ficha = {
  nome: 'TagAdicionada',
  Desenho: TagAdicionada,
  cena: 'a tag que faltava entra com mola, com a borda vinho sólida, o contador passa de 5/6 para 6/6 e a régua fecha.',
  titulo: 'Uma palavra-chave adicionada ao currículo pelo Fitcheck',
  extras: [{ rotulo: 'label="Docker"', desenho: <TagAdicionada label="Docker" active /> }],
  reduzido: 'a tag nova já está na fileira, com o contador em 6/6.',
  props: [{ nome: 'label', tipo: 'string', padrao: "'Kanban'", descricao: 'Texto da tag que entra. Cabem até 7 letras.' }],
}

const DIFF: Ficha = {
  nome: 'DiffReescrevendo',
  Desenho: DiffReescrevendo,
  cena: 'as três palavras antigas são riscadas e saem, as cinco novas entram uma a uma sobre o marca-texto mostarda, com o cursor acompanhando.',
  titulo: 'Uma linha do currículo sendo reescrita',
  extras: [{ rotulo: 'label="resumo · L3"', desenho: <DiffReescrevendo label="resumo · L3" active /> }],
  reduzido: 'a linha já aparece reescrita, com o trecho novo marcado em mostarda e o +5 em vinho.',
  props: [{ nome: 'label', tipo: 'string', padrao: "'exp_02 · L12'", descricao: 'Identificação da linha, no canto do cartão.' }],
}

const VERSOES: Ficha = {
  nome: 'VersoesEmpilhando',
  Desenho: VersoesEmpilhando,
  cena: 'as folhas caem uma a uma sobre a primeira e a de cima recebe a borda vinho.',
  titulo: 'Três versões do currículo, uma para cada vaga',
  extras: [
    { rotulo: 'labels (2)', desenho: <VersoesEmpilhando labels={['v1 · Stone', 'v2 · Natura']} active /> },
    { rotulo: 'labels (3)', desenho: <VersoesEmpilhando labels={['v4 · Globo', 'v5 · Vivo', 'v6 · Embraer']} active /> },
  ],
  reduzido: 'o leque aparece completo, com a borda vinho na versão mais recente.',
  props: [
    { nome: 'labels', tipo: 'string[]', padrao: "['v1 · Nubank', 'v2 · iFood', 'v3 · Itaú']", descricao: 'Uma etiqueta por folha, da de baixo para a de cima. Até três folhas e cerca de 12 caracteres por etiqueta.' },
  ],
}

/** Bloco de estado vazio: o hover do bloco inteiro, e não só do desenho, liga a cena. */
function BlocoVazio({ desenho, titulo, texto, acao }: { desenho: (ativa: boolean) => ReactNode; titulo: string; texto: string; acao?: string }) {
  const [sobre, setSobre] = useState(false)
  return (
    <div
      onPointerEnter={() => setSobre(true)}
      onPointerLeave={() => setSobre(false)}
      onFocus={() => setSobre(true)}
      onBlur={() => setSobre(false)}
      className="flex h-full flex-col items-center gap-12 rounded-ds-md border border-ds-hairline bg-ds-base px-20 py-28 text-center"
    >
      {desenho(sobre)}
      <h3 className="text-ds-corpo font-semibold text-ds-strong">{titulo}</h3>
      <p className="text-ds-legenda text-ds-subtle">{texto}</p>
      {acao && (
        <Button size="sm" variant="tertiary" className="mt-auto">
          {acao}
        </Button>
      )}
    </div>
  )
}

const ESTADOS: Array<{ nome: string; Desenho: ComponentType<IlustracaoProps>; titulo: string }> = [
  { nome: 'VazioSemCurriculo', Desenho: VazioSemCurriculo, titulo: 'Nenhum currículo enviado' },
  { nome: 'VazioSemVaga', Desenho: VazioSemVaga, titulo: 'Nenhuma vaga informada' },
]

function PaginaEstadosVazios() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        codigo={`
import { useState } from 'react'
import { Button } from '@/ds/components/Button'
import { VazioSemCurriculo } from '@/ds/ilustracoes/VazioSemCurriculo'

function SemCurriculo() {
  const [sobre, setSobre] = useState(false)
  return (
    <div onPointerEnter={() => setSobre(true)} onPointerLeave={() => setSobre(false)}>
      <VazioSemCurriculo active={sobre} />
      <h3>Seu currículo ainda não está aqui</h3>
      <p>Envie o arquivo e o Fitcheck mede a aderência a cada vaga.</p>
      <Button size="sm" variant="tertiary">Enviar currículo</Button>
    </div>
  )
}
`}
      >
        <div className="grid gap-16 md:grid-cols-3">
          <BlocoVazio
            desenho={(ativa) => <VazioSemCurriculo active={ativa} />}
            titulo="Seu currículo ainda não está aqui"
            texto="Envie o arquivo e o Fitcheck mede a aderência a cada vaga."
            acao="Enviar currículo"
          />
          <BlocoVazio
            desenho={(ativa) => <VazioSemVaga active={ativa} />}
            titulo="Falta a vaga"
            texto="Cole o link ou a descrição para a análise separar as palavras-chave."
            acao="Colar vaga"
          />
          <BlocoVazio desenho={() => <Carregando />} titulo="Lendo a vaga" texto="A análise leva alguns segundos. Você pode continuar editando." />
        </div>
      </Exemplo>

      <Secao titulo="Sem currículo" descricao="Moldura tracejada de um documento que ainda não chegou, com marcas de registro. No hover a seta sobe em vinho e as primeiras linhas se desenham.">
        <Variantes colunas={3}>
          <Variante rotulo="repouso">
            <VazioSemCurriculo animated={false} />
          </Variante>
          <Variante rotulo="active">
            <VazioSemCurriculo active />
          </Variante>
          <Variante rotulo="loop">
            <VazioSemCurriculo loop />
          </Variante>
          <Variante rotulo="animated={false} active">
            <VazioSemCurriculo animated={false} active />
          </Variante>
          <Variante rotulo={`caption="pdf até 5 MB"`}>
            <VazioSemCurriculo caption="pdf até 5 MB" />
          </Variante>
          <Variante rotulo="caption={null}">
            <VazioSemCurriculo caption={null} title="Nenhum currículo enviado" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Sem vaga" descricao="O campo do link vazio, com o cursor em vinho, e as tags que ainda não existem. No hover o cursor digita e um contorno vinho percorre as tags fantasma.">
        <Variantes colunas={3}>
          <Variante rotulo="repouso">
            <VazioSemVaga animated={false} />
          </Variante>
          <Variante rotulo="active">
            <VazioSemVaga active />
          </Variante>
          <Variante rotulo="loop">
            <VazioSemVaga loop />
          </Variante>
          <Variante rotulo="animated={false} active">
            <VazioSemVaga animated={false} active />
          </Variante>
          <Variante rotulo={`placeholder="vaga de…"`}>
            <VazioSemVaga placeholder="vaga de produto" active />
          </Variante>
          <Variante rotulo={`title="…"`}>
            <VazioSemVaga title="Nenhuma vaga informada" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao
        titulo="Carregando"
        descricao='Indicador grande, para quando a tela inteira espera a análise. Roda em loop por padrão, tem role="status" e anuncia o texto de label. Para esperas curtas dentro de um controle, use o Spinner.'
      >
        <Exemplo
          codigo={`
import { Carregando } from '@/ds/ilustracoes/Carregando'

<Carregando />
<Carregando label="Lendo a vaga" showLabel />
`}
        >
          <Carregando />
          <Carregando label="Lendo a vaga" showLabel />
        </Exemplo>
        <Variantes colunas={3}>
          <Variante rotulo="padrão (loop)">
            <Carregando />
          </Variante>
          <Variante rotulo="loop={false}">
            <Carregando loop={false} />
          </Variante>
          <Variante rotulo="animated={false}">
            <Carregando animated={false} />
          </Variante>
          <Variante rotulo="animated={false} active">
            <Carregando animated={false} active />
          </Variante>
          <Variante rotulo="showLabel">
            <Carregando showLabel label="Medindo aderência" />
          </Variante>
          <Variante rotulo={`size="sm"`}>
            <Carregando size="sm" />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Variantes colunas={3}>
          {TAMANHOS.map((tamanho) => (
            <Variante key={tamanho} rotulo={`size="${tamanho}"`} className="flex-col gap-12">
              {ESTADOS.map(({ nome, Desenho }) => (
                <Desenho key={nome} size={tamanho} />
              ))}
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao
        titulo="Movimento reduzido"
        descricao="Com prefers-reduced-motion nada se move: o documento aparece com a seta em vinho e as linhas desenhadas, o campo com o texto digitado, e o Carregando com a linha de leitura parada no meio da folha. O texto acessível continua sendo anunciado."
      >
        <Exemplo
          codigo={`
<VazioSemCurriculo animated={false} active />
<VazioSemVaga animated={false} active />
<Carregando animated={false} active />
`}
        >
          <VazioSemCurriculo animated={false} active />
          <VazioSemVaga animated={false} active />
          <Carregando animated={false} active />
        </Exemplo>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="VazioSemCurriculo"
          linhas={[{ nome: 'caption', tipo: 'string | null', padrao: "'pdf · docx'", descricao: 'Formatos aceitos, embaixo da moldura. Com null, some.' }, ...PROPS_COMUNS]}
        />
        <Props
          titulo="VazioSemVaga"
          linhas={[{ nome: 'placeholder', tipo: 'string', padrao: "'https://'", descricao: 'O que o cursor digita no campo durante a cena. Até 20 caracteres.' }, ...PROPS_COMUNS]}
        />
        <Props
          titulo="Carregando"
          linhas={[
            { nome: 'label', tipo: 'string', padrao: "'Carregando'", descricao: 'Texto anunciado por leitores de tela.' },
            { nome: 'showLabel', tipo: 'boolean', padrao: 'false', descricao: 'Mostra o texto embaixo do desenho.' },
            { nome: 'loop', tipo: 'boolean', padrao: 'true', descricao: 'Varre sem parar enquanto visível. Com false, varre uma vez ao entrar na tela e a cada hover.' },
            ...PROPS_COMUNS.filter((prop) => prop.nome !== 'title' && prop.nome !== 'loop'),
          ]}
        />
      </Secao>
    </>
  )
}

const pagina = (slug: string, titulo: string, descricao: string, ficha: Ficha): PaginaDoc => ({
  slug,
  titulo,
  grupo: 'Ilustrações e mídia',
  secao: 'Ilustrações',
  descricao,
  Conteudo: () => <PaginaIlustracao {...ficha} />,
})

export const paginas: PaginaDoc[] = [
  pagina('ilustracao-feixe', 'FeixeLendoVaga', 'A linha de leitura desce pela vaga e separa as palavras-chave em tags.', FEIXE),
  pagina('ilustracao-anel', 'AnelEnchendo', 'O anel de nota enche em vinho sólido enquanto o número conta até a aderência.', ANEL),
  pagina('ilustracao-tag', 'TagAdicionada', 'Uma palavra-chave que faltava entra na fileira e fecha o contador.', TAG),
  pagina('ilustracao-diff', 'DiffReescrevendo', 'Uma linha do currículo é reescrita: sai o trecho antigo, entra o novo.', DIFF),
  pagina('ilustracao-versoes', 'VersoesEmpilhando', 'Versões do currículo se empilham em leque, uma para cada vaga.', VERSOES),
  {
    slug: 'estados-vazios',
    titulo: 'Estados vazios',
    grupo: 'Ilustrações e mídia',
    secao: 'Ilustrações',
    descricao: 'Sem currículo, sem vaga e carregando, no mesmo traço das outras ilustrações.',
    Conteudo: PaginaEstadosVazios,
  },
]

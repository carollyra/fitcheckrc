import { Edit2, Eye, More, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Badge, type BadgeVariant } from '../../components/Badge'
import { Button } from '../../components/Button'
import { Checkbox } from '../../components/Checkbox'
import { Dropdown } from '../../components/Dropdown'
import { Table } from '../../components/Table'
import type { ComponenteDoc } from '../tipos'

type Situacao = 'Ajustado' | 'Analisado' | 'Rascunho'
type Curriculo = { id: string; vaga: string; nota: number; data: string; status: Situacao }

const curriculos: Curriculo[] = [
  { id: 'nubank', vaga: 'Product Designer Pleno · Nubank', nota: 86, data: '18 dez 2026', status: 'Ajustado' },
  { id: 'ifood', vaga: 'UX Designer Sênior · iFood', nota: 72, data: '15 dez 2026', status: 'Analisado' },
  { id: 'stone', vaga: 'Designer de Produto · Stone', nota: 48, data: '11 dez 2026', status: 'Rascunho' },
  { id: 'meli', vaga: 'UX Researcher · Mercado Livre', nota: 91, data: '4 dez 2026', status: 'Ajustado' },
]

const tomDoStatus: Record<Situacao, BadgeVariant> = { Ajustado: 'success', Analisado: 'info', Rascunho: 'neutral' }
const tomDaNota = (nota: number): BadgeVariant => (nota < 50 ? 'danger' : nota < 75 ? 'warning' : 'success')

function Linhas({ compacto = false }: { compacto?: boolean }) {
  return (
    <Table.Root aria-label="Currículos analisados">
      <Table.Header compact={compacto}>
        <Table.Row>
          <Table.Head>Vaga</Table.Head>
          <Table.Head align="end">Nota</Table.Head>
          <Table.Head>Data</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {curriculos.map((item) => (
          <Table.Row key={item.id}>
            <Table.Cell rowHeader>{item.vaga}</Table.Cell>
            <Table.Cell align="end">{item.nota}/100</Table.Cell>
            <Table.Cell>{item.data}</Table.Cell>
            <Table.Cell>{item.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}

function ComCheckboxes() {
  const [marcados, setMarcados] = useState<string[]>(['nubank'])
  const todos = marcados.length === curriculos.length
  const alternar = (id: string, marcar: boolean) => setMarcados((atuais) => (marcar ? [...atuais, id] : atuais.filter((outro) => outro !== id)))

  return (
    <div className="flex flex-col gap-12">
      <Table.Root aria-label="Currículos para selecionar">
        <Table.Header>
          <Table.Row>
            <Table.Head width={52}>
              <Checkbox
                aria-label="Selecionar todos os currículos"
                checked={todos}
                indeterminate={marcados.length > 0 && !todos}
                onCheckedChange={(marcar) => setMarcados(marcar ? curriculos.map((item) => item.id) : [])}
                className="align-middle"
              />
            </Table.Head>
            <Table.Head>Vaga</Table.Head>
            <Table.Head align="end">Nota</Table.Head>
            <Table.Head>Data</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {curriculos.map((item) => {
            const marcado = marcados.includes(item.id)
            return (
              <Table.Row key={item.id} selected={marcado}>
                <Table.Cell>
                  <Checkbox
                    aria-label={`Selecionar ${item.vaga}`}
                    checked={marcado}
                    onCheckedChange={(marcar) => alternar(item.id, marcar)}
                    className="align-middle"
                  />
                </Table.Cell>
                <Table.Cell rowHeader>{item.vaga}</Table.Cell>
                <Table.Cell align="end">{item.nota}/100</Table.Cell>
                <Table.Cell>{item.data}</Table.Cell>
              </Table.Row>
            )
          })}
        </Table.Body>
      </Table.Root>
      <p aria-live="polite" className="text-ds-legenda text-ds-subtle">
        {marcados.length === 0 ? 'Nenhum currículo selecionado' : `${marcados.length} de ${curriculos.length} selecionados`}
      </p>
    </div>
  )
}

function LinhaSelecionada() {
  const [escolhida, setEscolhida] = useState('ifood')
  return (
    <Table.Root aria-label="Escolha um currículo">
      <Table.Header>
        <Table.Row>
          <Table.Head>Vaga</Table.Head>
          <Table.Head align="end">Nota</Table.Head>
          <Table.Head align="end">Ação</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {curriculos.map((item) => (
          <Table.Row key={item.id} selected={item.id === escolhida}>
            <Table.Cell rowHeader>{item.vaga}</Table.Cell>
            <Table.Cell align="end">{item.nota}/100</Table.Cell>
            <Table.Cell align="end">
              <Button
                size="sm"
                variant={item.id === escolhida ? 'secondary' : 'tertiary'}
                aria-pressed={item.id === escolhida}
                aria-label={`Comparar com ${item.vaga}`}
                onClick={() => setEscolhida(item.id)}
              >
                {item.id === escolhida ? 'Em comparação' : 'Comparar'}
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}

/** Menu de ações da linha: botão de três pontos que abre um Dropdown com Ver, Editar e Excluir. */
function MenuAcoes({ alvo, aoEscolher }: { alvo: string; aoEscolher: (acao: string) => void }) {
  return (
    <Dropdown.Root placement="bottom-end">
      <Dropdown.Trigger>
        <Button size="sm" variant="ghost" iconOnly={More} aria-label={`Ações de ${alvo}`} />
      </Dropdown.Trigger>
      <Dropdown.Content aria-label={`Ações de ${alvo}`}>
        <Dropdown.Item icon={Eye} onSelect={() => aoEscolher('Ver')}>
          Ver
        </Dropdown.Item>
        <Dropdown.Item icon={Edit2} onSelect={() => aoEscolher('Editar')}>
          Editar
        </Dropdown.Item>
        <Dropdown.Separator />
        <Dropdown.Item icon={Trash} variant="destructive" onSelect={() => aoEscolher('Excluir')}>
          Excluir
        </Dropdown.Item>
      </Dropdown.Content>
    </Dropdown.Root>
  )
}

function Completo() {
  const [linhas, setLinhas] = useState(curriculos)
  const [marcados, setMarcados] = useState<string[]>([])
  const [aviso, setAviso] = useState('')
  const todos = linhas.length > 0 && marcados.length === linhas.length

  const agir = (item: Curriculo, acao: string) => {
    if (acao === 'Excluir') {
      setLinhas((atuais) => atuais.filter((outro) => outro.id !== item.id))
      setMarcados((atuais) => atuais.filter((outro) => outro !== item.id))
      setAviso(`${item.vaga} excluído`)
    } else {
      setAviso(`${acao}: ${item.vaga}`)
    }
  }

  return (
    <div className="flex flex-col gap-12">
      <Table.Root aria-label="Histórico de currículos" className="min-w-[640px]">
        <Table.Header>
          <Table.Row>
            <Table.Head width={52}>
              <Checkbox
                aria-label="Selecionar todos os currículos"
                checked={todos}
                indeterminate={marcados.length > 0 && !todos}
                onCheckedChange={(marcar) => setMarcados(marcar ? linhas.map((item) => item.id) : [])}
                className="align-middle"
              />
            </Table.Head>
            <Table.Head>Vaga</Table.Head>
            <Table.Head>Nota</Table.Head>
            <Table.Head>Data</Table.Head>
            <Table.Head>Status</Table.Head>
            <Table.Head width={64} align="end">
              <span className="sr-only">Ações</span>
            </Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {linhas.length === 0 && (
            <Table.Row>
              <Table.Cell colSpan={6} align="center" className="py-32 text-ds-subtle">
                Nenhum currículo no histórico.
              </Table.Cell>
            </Table.Row>
          )}
          {linhas.map((item) => {
            const marcado = marcados.includes(item.id)
            return (
              <Table.Row key={item.id} selected={marcado}>
                <Table.Cell>
                  <Checkbox
                    aria-label={`Selecionar ${item.vaga}`}
                    checked={marcado}
                    onCheckedChange={(marcar) => setMarcados((atuais) => (marcar ? [...atuais, item.id] : atuais.filter((outro) => outro !== item.id)))}
                    className="align-middle"
                  />
                </Table.Cell>
                <Table.Cell rowHeader>{item.vaga}</Table.Cell>
                <Table.Cell>
                  <Badge variant={tomDaNota(item.nota)}>{item.nota}/100</Badge>
                </Table.Cell>
                <Table.Cell className="whitespace-nowrap">{item.data}</Table.Cell>
                <Table.Cell>
                  <Badge variant={tomDoStatus[item.status]} appearance="outline" dot>
                    {item.status}
                  </Badge>
                </Table.Cell>
                <Table.Cell align="end" className="py-4">
                  <MenuAcoes alvo={item.vaga} aoEscolher={(acao) => agir(item, acao)} />
                </Table.Cell>
              </Table.Row>
            )
          })}
        </Table.Body>
      </Table.Root>
      <p aria-live="polite" className="min-h-20 text-ds-legenda text-ds-subtle">
        {aviso}
      </p>
    </div>
  )
}

const codigoBasico = `
<Table.Root aria-label="Currículos analisados">
  <Table.Header>
    <Table.Row>
      <Table.Head>Vaga</Table.Head>
      <Table.Head align="end">Nota</Table.Head>
      <Table.Head>Data</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {curriculos.map((item) => (
      <Table.Row key={item.id}>
        <Table.Cell rowHeader>{item.vaga}</Table.Cell>
        <Table.Cell align="end">{item.nota}/100</Table.Cell>
        <Table.Cell>{item.data}</Table.Cell>
        <Table.Cell>{item.status}</Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
`

export const doc: ComponenteDoc = {
  slug: 'table',
  titulo: 'Table',
  descricao: 'Mostra registros em linhas e colunas, para comparar e agir sobre vários de uma vez.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: { Preview: () => <Linhas />, codigo: codigoBasico, disposicao: 'livre' },
  Vitrine: () => (
    <div className="w-full max-w-[280px]">
      <Table.Root aria-label="Currículos">
        <Table.Header compact>
          <Table.Row>
            <Table.Head>Vaga</Table.Head>
            <Table.Head align="end">Nota</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {[
            ['Nubank', 86],
            ['iFood', 72],
          ].map(([vaga, nota]) => (
            <Table.Row key={vaga}>
              <Table.Cell rowHeader className="py-8">
                {vaga}
              </Table.Cell>
              <Table.Cell align="end" className="py-8">
                {nota}/100
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </div>
  ),
  instalacao: {
    principal: `import { Table } from '@/ds'`,
    granular: `import { Table } from '@/ds/components/Table'`,
  },
  uso: `
import { Table } from '@/ds'

export function Historico({ curriculos }) {
  return (
    <Table.Root aria-label="Histórico de currículos">
      <Table.Header>
        <Table.Row>
          <Table.Head>Vaga</Table.Head>
          <Table.Head align="end">Nota</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {curriculos.map((item) => (
          <Table.Row key={item.id}>
            <Table.Cell rowHeader>{item.vaga}</Table.Cell>
            <Table.Cell align="end">{item.nota}/100</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}
`,
  quandoUsar: [
    'Para listar registros com os mesmos campos: currículos, análises, versões.',
    'Quando a pessoa precisa comparar valores entre linhas, como a nota de cada vaga.',
    'Para agir em lote, com seleção por checkbox, ou em uma linha, com menu de ações.',
  ],
  quandoNaoUsar: [
    'Para posicionar elementos na tela: use Grid.',
    'Para poucos itens com um ou dois campos: uma lista ou cartões leem melhor.',
    'Para conteúdo longo por registro, como o texto do currículo: abra em outra tela.',
  ],
  exemplos: [
    {
      titulo: 'Básica',
      descricao: 'A primeira célula de cada linha usa rowHeader: ela dá nome à linha para o leitor de tela.',
      disposicao: 'livre',
      codigo: codigoBasico,
      Preview: () => <Linhas />,
    },
    {
      titulo: 'Com checkboxes e selecionar todos',
      descricao: 'O checkbox do cabeçalho fica no estado indeterminado quando só parte das linhas está marcada.',
      disposicao: 'livre',
      codigo: `
const [marcados, setMarcados] = useState(['nubank'])
const todos = marcados.length === curriculos.length

<Table.Root aria-label="Currículos para selecionar">
  <Table.Header>
    <Table.Row>
      <Table.Head width={52}>
        <Checkbox
          aria-label="Selecionar todos os currículos"
          checked={todos}
          indeterminate={marcados.length > 0 && !todos}
          onCheckedChange={(marcar) => setMarcados(marcar ? curriculos.map((item) => item.id) : [])}
        />
      </Table.Head>
      <Table.Head>Vaga</Table.Head>
      <Table.Head align="end">Nota</Table.Head>
      <Table.Head>Data</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {curriculos.map((item) => (
      <Table.Row key={item.id} selected={marcados.includes(item.id)}>
        <Table.Cell>
          <Checkbox
            aria-label={\`Selecionar \${item.vaga}\`}
            checked={marcados.includes(item.id)}
            onCheckedChange={(marcar) => alternar(item.id, marcar)}
          />
        </Table.Cell>
        <Table.Cell rowHeader>{item.vaga}</Table.Cell>
        <Table.Cell align="end">{item.nota}/100</Table.Cell>
        <Table.Cell>{item.data}</Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
`,
      Preview: ComCheckboxes,
    },
    {
      titulo: 'Cabeçalho compacto',
      descricao: 'Com compact, o cabeçalho fica com 32px de altura e o texto em rótulo. Para tabelas densas ou dentro de cartões.',
      disposicao: 'livre',
      codigo: `
<Table.Root aria-label="Currículos analisados">
  <Table.Header compact>
    <Table.Row>
      <Table.Head>Vaga</Table.Head>
      <Table.Head align="end">Nota</Table.Head>
      <Table.Head>Data</Table.Head>
      <Table.Head>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>…</Table.Body>
</Table.Root>
`,
      Preview: () => <Linhas compacto />,
    },
    {
      titulo: 'Linha selecionada',
      descricao: 'selected pinta a linha com o tom da marca e marca aria-selected. Aqui a escolha é de uma linha só.',
      disposicao: 'livre',
      codigo: `
const [escolhida, setEscolhida] = useState('ifood')

<Table.Row selected={item.id === escolhida}>
  <Table.Cell rowHeader>{item.vaga}</Table.Cell>
  <Table.Cell align="end">{item.nota}/100</Table.Cell>
  <Table.Cell align="end">
    <Button size="sm" variant="tertiary" aria-pressed={item.id === escolhida} onClick={() => setEscolhida(item.id)}>
      Comparar
    </Button>
  </Table.Cell>
</Table.Row>
`,
      Preview: LinhaSelecionada,
    },
    {
      titulo: 'Layout fixo com larguras',
      descricao: 'Com layout="fixed", cada coluna respeita a largura dada no cabeçalho. truncate corta o texto que não couber.',
      disposicao: 'livre',
      codigo: `
<Table.Root layout="fixed" aria-label="Currículos com colunas de largura fixa">
  <Table.Header>
    <Table.Row>
      <Table.Head>Vaga</Table.Head>
      <Table.Head width={96} align="end">Nota</Table.Head>
      <Table.Head width={128}>Data</Table.Head>
      <Table.Head width={112}>Status</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {curriculos.map((item) => (
      <Table.Row key={item.id}>
        <Table.Cell rowHeader truncate>{item.vaga}</Table.Cell>
        <Table.Cell align="end">{item.nota}/100</Table.Cell>
        <Table.Cell truncate>{item.data}</Table.Cell>
        <Table.Cell truncate>{item.status}</Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
`,
      Preview: () => (
        <div className="mx-auto max-w-[560px]">
          <Table.Root layout="fixed" aria-label="Currículos com colunas de largura fixa">
            <Table.Header>
              <Table.Row>
                <Table.Head>Vaga</Table.Head>
                <Table.Head width={96} align="end">
                  Nota
                </Table.Head>
                <Table.Head width={128}>Data</Table.Head>
                <Table.Head width={112}>Status</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {curriculos.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell rowHeader truncate title={item.vaga}>
                    {item.vaga}
                  </Table.Cell>
                  <Table.Cell align="end">{item.nota}/100</Table.Cell>
                  <Table.Cell truncate>{item.data}</Table.Cell>
                  <Table.Cell truncate>{item.status}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </div>
      ),
    },
    {
      titulo: 'Coluna fixa (sticky)',
      descricao: 'A coluna Vaga fica presa à esquerda enquanto as outras rolam. Role a tabela na horizontal ou use as setas com o foco na moldura.',
      disposicao: 'livre',
      codigo: `
<Table.Root aria-label="Currículos com a coluna Vaga fixa" className="min-w-[760px]">
  <Table.Header>
    <Table.Row>
      <Table.Head sticky="start">Vaga</Table.Head>
      <Table.Head align="end">Nota</Table.Head>
      <Table.Head>Data</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Palavras-chave</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {curriculos.map((item) => (
      <Table.Row key={item.id}>
        <Table.Cell rowHeader sticky="start">{item.vaga}</Table.Cell>
        <Table.Cell align="end">{item.nota}/100</Table.Cell>
        <Table.Cell>{item.data}</Table.Cell>
        <Table.Cell>{item.status}</Table.Cell>
        <Table.Cell>Figma, Pesquisa, Métricas, Acessibilidade</Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
`,
      Preview: () => (
        <div className="mx-auto max-w-[520px]">
          <Table.Root aria-label="Currículos com a coluna Vaga fixa" className="min-w-[760px]">
            <Table.Header>
              <Table.Row>
                <Table.Head sticky="start">Vaga</Table.Head>
                <Table.Head align="end">Nota</Table.Head>
                <Table.Head>Data</Table.Head>
                <Table.Head>Status</Table.Head>
                <Table.Head>Palavras-chave</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {curriculos.map((item) => (
                <Table.Row key={item.id}>
                  <Table.Cell rowHeader sticky="start" className="whitespace-nowrap">
                    {item.vaga.split(' · ')[1]}
                  </Table.Cell>
                  <Table.Cell align="end">{item.nota}/100</Table.Cell>
                  <Table.Cell className="whitespace-nowrap">{item.data}</Table.Cell>
                  <Table.Cell>{item.status}</Table.Cell>
                  <Table.Cell className="whitespace-nowrap">Figma, Pesquisa, Métricas, Acessibilidade</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
        </div>
      ),
    },
    {
      titulo: 'Exemplo completo com badges e menu de ações',
      descricao: 'Seleção em lote, nota e status em Badge e um menu por linha com Ver, Editar e Excluir.',
      disposicao: 'livre',
      codigo: `
<Table.Root aria-label="Histórico de currículos">
  <Table.Header>
    <Table.Row>
      <Table.Head width={52}>
        <Checkbox aria-label="Selecionar todos os currículos" checked={todos} indeterminate={parte} onCheckedChange={marcarTodos} />
      </Table.Head>
      <Table.Head>Vaga</Table.Head>
      <Table.Head>Nota</Table.Head>
      <Table.Head>Data</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head width={64} align="end"><span className="sr-only">Ações</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {linhas.map((item) => (
      <Table.Row key={item.id} selected={marcados.includes(item.id)}>
        <Table.Cell>
          <Checkbox aria-label={\`Selecionar \${item.vaga}\`} checked={marcados.includes(item.id)} onCheckedChange={(marcar) => alternar(item.id, marcar)} />
        </Table.Cell>
        <Table.Cell rowHeader>{item.vaga}</Table.Cell>
        <Table.Cell><Badge variant="success">{item.nota}/100</Badge></Table.Cell>
        <Table.Cell>{item.data}</Table.Cell>
        <Table.Cell><Badge variant="success" appearance="outline" dot>{item.status}</Badge></Table.Cell>
        <Table.Cell align="end">
          <Dropdown.Root placement="bottom-end">
            <Dropdown.Trigger>
              <Button size="sm" variant="ghost" iconOnly={More} aria-label={\`Ações de \${item.vaga}\`} />
            </Dropdown.Trigger>
            <Dropdown.Content aria-label={\`Ações de \${item.vaga}\`}>
              <Dropdown.Item icon={Eye} onSelect={() => ver(item)}>Ver</Dropdown.Item>
              <Dropdown.Item icon={Edit2} onSelect={() => editar(item)}>Editar</Dropdown.Item>
              <Dropdown.Separator />
              <Dropdown.Item icon={Trash} variant="destructive" onSelect={() => excluir(item)}>Excluir</Dropdown.Item>
            </Dropdown.Content>
          </Dropdown.Root>
        </Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
</Table.Root>
`,
      Preview: Completo,
    },
  ],
  diretrizes: [
    {
      titulo: 'Alinhamento',
      texto: 'Texto à esquerda, números à direita. Os algarismos já são tabulares, então as notas ficam alinhadas casa a casa.',
    },
    {
      titulo: 'Ações por linha',
      texto: 'Até duas ações, mostre os botões. A partir de três, agrupe em um menu no fim da linha, com a ação destrutiva por último.',
    },
    {
      titulo: 'Tabela larga',
      texto: 'Prefira esconder colunas secundárias em telas estreitas. Quando todas importam, deixe a moldura rolar e fixe a coluna que identifica a linha.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Table.Root exige aria-label. Ele nomeia a tabela e, quando há rolagem horizontal, também a região que rola.',
    },
    {
      titulo: 'Cabeçalhos de coluna e de linha',
      texto: 'Table.Head renderiza th com scope="col". Use rowHeader na célula que identifica a linha para ela virar th com scope="row": o leitor de tela anuncia a vaga antes de cada valor.',
    },
    {
      titulo: 'Seleção',
      texto: 'A linha marcada leva aria-selected. Cada checkbox precisa de aria-label com o nome da linha; o do cabeçalho anuncia o estado misto quando indeterminate.',
    },
    {
      titulo: 'Coluna de ações',
      texto: 'O cabeçalho da coluna de ações tem um texto só para leitores de tela. O botão do menu diz de qual linha são as ações.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelos controles das linhas. Com rolagem horizontal, a moldura também recebe foco.'],
          ['Seta esquerda / direita', 'Com o foco na moldura, rola a tabela na horizontal.'],
          ['Espaço', 'Marca ou desmarca o checkbox em foco.'],
          ['Enter / Espaço / Seta para baixo', 'No botão de ações, abre o menu e foca o primeiro item.'],
          ['Seta para cima / baixo, Home, End', 'Anda entre os itens do menu.'],
          ['Esc', 'Fecha o menu e devolve o foco ao botão.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Table.Root',
      descricao: 'Moldura com borda e rolagem horizontal, mais a <table>.',
      props: [
        { nome: 'aria-label', tipo: 'string', obrigatoria: true, descricao: 'Nome da tabela e da região de rolagem.' },
        { nome: 'layout', tipo: "'auto' | 'fixed'", padrao: "'auto'", descricao: 'fixed respeita as larguras dadas em Table.Head.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da <table>, como uma largura mínima.' },
        { nome: 'frameClassName', tipo: 'string', descricao: 'Classes da moldura que rola.' },
      ],
    },
    {
      nome: 'Table.Header',
      props: [{ nome: 'compact', tipo: 'boolean', padrao: 'false', descricao: 'Cabeçalho de 32px com texto em rótulo.' }],
    },
    { nome: 'Table.Body', props: [] },
    {
      nome: 'Table.Row',
      props: [{ nome: 'selected', tipo: 'boolean', descricao: 'Pinta a linha e marca aria-selected.' }],
    },
    {
      nome: 'Table.Head',
      descricao: 'Célula de cabeçalho: th com scope="col".',
      props: [
        { nome: 'width', tipo: 'number | string', descricao: 'Largura da coluna.' },
        { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'start'", descricao: 'Alinhamento do conteúdo.' },
        { nome: 'sticky', tipo: "'start' | 'end'", descricao: 'Prende a coluna na borda durante a rolagem horizontal.' },
      ],
    },
    {
      nome: 'Table.Cell',
      props: [
        { nome: 'rowHeader', tipo: 'boolean', padrao: 'false', descricao: 'Renderiza th com scope="row" e texto em destaque.' },
        { nome: 'align', tipo: "'start' | 'center' | 'end'", padrao: "'start'", descricao: 'Alinhamento do conteúdo.' },
        { nome: 'truncate', tipo: 'boolean', padrao: 'false', descricao: 'Corta o texto em uma linha com reticências.' },
        { nome: 'sticky', tipo: "'start' | 'end'", descricao: 'Prende a célula na borda. Use o mesmo valor do cabeçalho da coluna.' },
      ],
    },
  ],
}

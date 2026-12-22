import { Exemplo, Lista, Props, Prosa, Secao, Subtitulo, Tabela, Codigo } from './blocos'
import type { ComponenteDoc, PaginaDoc, TopicoDoc } from './tipos'

function Topico({ topico, prefixo }: { topico: TopicoDoc; prefixo: string }) {
  const paragrafos = topico.texto === undefined ? [] : Array.isArray(topico.texto) ? topico.texto : [topico.texto]
  return (
    <div className="flex flex-col gap-10">
      <Subtitulo prefixo={prefixo}>{topico.titulo}</Subtitulo>
      {paragrafos.length > 0 && (
        <Prosa>
          {paragrafos.map((paragrafo) => (
            <p key={paragrafo}>{paragrafo}</p>
          ))}
        </Prosa>
      )}
      {topico.lista && <Lista itens={topico.lista} />}
      {topico.tabela && <Tabela colunas={topico.tabela.colunas} linhas={topico.tabela.linhas} />}
      {topico.codigo && <Codigo codigo={topico.codigo} className="overflow-hidden rounded-ds-md border border-ds-hairline" />}
    </div>
  )
}

/** O esqueleto de toda página de componente, bloco ou mídia. A ordem das seções é sempre a mesma. */
function Esqueleto({ doc }: { doc: ComponenteDoc }) {
  return (
    <>
      <Exemplo codigo={doc.principal.codigo} disposicao={doc.principal.disposicao}>
        <doc.principal.Preview />
      </Exemplo>

      <Secao titulo="Instalação">
        <div className="flex flex-col gap-10">
          <Subtitulo prefixo="instalacao">Pacote principal</Subtitulo>
          <Codigo codigo={doc.instalacao.principal} className="overflow-hidden rounded-ds-md border border-ds-hairline" />
        </div>
        <div className="flex flex-col gap-10">
          <Subtitulo prefixo="instalacao">Granular</Subtitulo>
          <Codigo codigo={doc.instalacao.granular} className="overflow-hidden rounded-ds-md border border-ds-hairline" />
        </div>
      </Secao>

      <Secao titulo="Uso">
        <Codigo codigo={doc.uso} className="overflow-hidden rounded-ds-md border border-ds-hairline" />
      </Secao>

      <Secao titulo="Quando usar">
        <div className="grid gap-24 @tela-md:grid-cols-2">
          <div className="flex flex-col gap-10">
            <Subtitulo prefixo="quando">Use quando</Subtitulo>
            <Lista itens={doc.quandoUsar} />
          </div>
          <div className="flex flex-col gap-10">
            <Subtitulo prefixo="quando">Não use quando</Subtitulo>
            <Lista itens={doc.quandoNaoUsar} />
          </div>
        </div>
      </Secao>

      <Secao titulo="Exemplos">
        {doc.exemplos.map((exemplo) => (
          <Exemplo key={exemplo.titulo} titulo={exemplo.titulo} descricao={exemplo.descricao} codigo={exemplo.codigo} disposicao={exemplo.disposicao}>
            <exemplo.Preview />
          </Exemplo>
        ))}
      </Secao>

      {doc.secoes?.map((secao) => (
        <Secao key={secao.titulo} titulo={secao.titulo} descricao={secao.descricao}>
          {secao.topicos.map((topico) => (
            <Topico key={topico.titulo} topico={topico} prefixo={secao.titulo} />
          ))}
        </Secao>
      ))}

      {doc.diretrizes && doc.diretrizes.length > 0 && (
        <Secao titulo="Diretrizes de design">
          {doc.diretrizes.map((topico) => (
            <Topico key={topico.titulo} topico={topico} prefixo="diretrizes" />
          ))}
        </Secao>
      )}

      <Secao titulo="Acessibilidade">
        {doc.acessibilidade.map((topico) => (
          <Topico key={topico.titulo} topico={topico} prefixo="acessibilidade" />
        ))}
      </Secao>

      <Secao titulo="Referência da API">
        {doc.api.map((parte) => (
          <Props key={parte.nome} titulo={parte.nome} descricao={parte.descricao} linhas={parte.props} />
        ))}
      </Secao>
    </>
  )
}

/** Transforma a documentação de um componente em uma página da documentação. */
export function paginaDoComponente(doc: ComponenteDoc): PaginaDoc {
  const Conteudo = () => <Esqueleto doc={doc} />
  const Principal = doc.principal.Preview
  return {
    slug: doc.slug,
    titulo: doc.titulo,
    grupo: doc.grupo,
    descricao: doc.descricao,
    status: doc.status ?? ['estavel', 'teclado', 'leitor-de-tela'],
    Vitrine: doc.Vitrine ?? Principal,
    Conteudo,
  }
}

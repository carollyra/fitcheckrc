import { useState } from 'react'
import { ClipboardText } from '../../components/ClipboardText'
import type { ComponenteDoc } from '../tipos'

const LINK = 'https://fitcheck.com.br/v/curriculo-nubank-product-designer-pleno-v3'
const CHAVE = 'fc_live_8Kq2mZ7pXw4nT9aVbR3cY6dH'

function UltimaCopia() {
  const [copiado, setCopiado] = useState<string | null>(null)
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-10">
      <ClipboardText label="Link da versão" text="fitcheck.com.br/v/nubank-v3" copyText="https://fitcheck.com.br/v/nubank-v3" onCopy={setCopiado} />
      <p className="text-ds-pequeno text-ds-subtle" aria-live="polite">
        {copiado ? `Foi para a área de transferência: ${copiado}` : 'Copie para ver o texto que vai para a área de transferência.'}
      </p>
    </div>
  )
}

function Mascarado() {
  const [revelado, setRevelado] = useState(false)
  return (
    <div className="flex flex-col items-center gap-10">
      <ClipboardText label="CPF" text="123.456.789-09" maskedText="•••.•••.•••-09" masked revealed={revelado} onRevealedChange={setRevelado} />
      <p className="text-ds-pequeno text-ds-subtle">{revelado ? 'Valor à mostra.' : 'Valor oculto. Copiar leva o número completo.'}</p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'clipboard-text',
  titulo: 'ClipboardText',
  descricao: 'Mostra um valor numa caixa, com um botão que o copia para a área de transferência.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => <ClipboardText label="Código da análise" text="FC-2026-0427" mono />,
    codigo: `<ClipboardText label="Código da análise" text="FC-2026-0427" mono />`,
  },
  Vitrine: () => <ClipboardText label="Código da análise" text="FC-2026-0427" mono />,
  instalacao: {
    principal: `import { ClipboardText } from '@/ds'`,
    granular: `import { ClipboardText } from '@/ds/components/ClipboardText'`,
  },
  uso: `
import { ClipboardText } from '@/ds'

export function CodigoDaAnalise() {
  return <ClipboardText label="Código da análise" text="FC-2026-0427" mono />
}
`,
  quandoUsar: [
    'Para um valor que a pessoa vai colar em outro lugar: código da análise, link público do currículo, chave.',
    'Para um dado sensível que fica oculto até a pessoa pedir para ver, como o CPF.',
    'Quando o valor merece uma linha só dele, fora do texto corrido.',
  ],
  quandoNaoUsar: [
    'Para um trecho copiável no meio de uma frase: use InlineCopyText.',
    'Para um trecho de código com várias linhas: use Code com copyable.',
    'Para um valor que a pessoa precisa editar: use Input.',
  ],
  exemplos: [
    {
      titulo: 'Curto',
      descricao: 'A caixa tem a largura do valor. Os três tamanhos seguem as alturas do Button: 36, 43 e 52px.',
      codigo: `
<ClipboardText size="sm" label="Código da análise" text="FC-2026-0427" />
<ClipboardText size="md" label="Código da análise" text="FC-2026-0427" />
<ClipboardText size="lg" label="Código da análise" text="FC-2026-0427" />
`,
      Preview: () => (
        <>
          <ClipboardText size="sm" label="Código da análise" text="FC-2026-0427" />
          <ClipboardText size="md" label="Código da análise" text="FC-2026-0427" />
          <ClipboardText size="lg" label="Código da análise" text="FC-2026-0427" />
        </>
      ),
    },
    {
      titulo: 'Chave',
      descricao: 'Com mono, as letras têm largura fixa e fica mais fácil conferir caractere por caractere.',
      codigo: `<ClipboardText label="Chave de acesso" text="fc_live_8Kq2mZ7pXw4nT9aVbR3cY6dH" mono />`,
      Preview: () => <ClipboardText label="Chave de acesso" text={CHAVE} mono />,
    },
    {
      titulo: 'Valor mascarado com botão de revelar',
      descricao: 'O valor aparece em pontos até a pessoa apertar o botão do olho. Copiar leva o valor real, mesmo oculto. O CPF do exemplo é fictício.',
      codigo: `
const [revelado, setRevelado] = useState(false)

<ClipboardText
  label="CPF"
  text="123.456.789-09"
  maskedText="•••.•••.•••-09"
  masked
  revealed={revelado}
  onRevealedChange={setRevelado}
/>
`,
      Preview: Mascarado,
    },
    {
      titulo: 'Texto alternativo para copiar',
      descricao: 'A caixa mostra a forma curta e copyText leva a completa, com o protocolo.',
      codigo: `
<ClipboardText
  label="Link da versão"
  text="fitcheck.com.br/v/nubank-v3"
  copyText="https://fitcheck.com.br/v/nubank-v3"
  onCopy={setCopiado}
/>
`,
      Preview: UltimaCopia,
    },
    {
      titulo: 'Texto longo',
      descricao: 'Por padrão o valor é cortado no fim. Com overflow="middle" o corte vai para o meio e o final continua à vista; com "wrap" o valor quebra em linhas.',
      codigo: `
<ClipboardText label="Link público, cortado no fim" text={link} />
<ClipboardText label="Link público, cortado no meio" text={link} overflow="middle" />
<ClipboardText label="Link público, em várias linhas" text={link} overflow="wrap" />
`,
      Preview: () => (
        <div className="flex w-full max-w-[340px] flex-col items-start gap-12">
          <ClipboardText label="Link público, cortado no fim" text={LINK} />
          <ClipboardText label="Link público, cortado no meio" text={LINK} overflow="middle" />
          <ClipboardText label="Link público, em várias linhas" text={LINK} overflow="wrap" />
        </div>
      ),
    },
    {
      titulo: 'Com tooltip',
      descricao: 'A dica diz "Copiar" no hover e no foco, e vira "Copiado" depois do clique.',
      codigo: `<ClipboardText label="Código da análise" text="FC-2026-0427" tooltip />`,
      Preview: () => <ClipboardText label="Código da análise" text="FC-2026-0427" tooltip />,
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga o que é o valor',
      texto: 'Um código solto não se explica. Ponha um rótulo visível antes da caixa ou, no mínimo, passe label para o leitor de tela.',
    },
    {
      titulo: 'Onde cortar',
      texto: 'Em links e chaves, o final costuma ser a parte que diferencia um valor do outro: prefira o corte no meio. Use a quebra em linhas só quando a pessoa precisa ler o valor inteiro.',
    },
    {
      titulo: 'Dado sensível',
      texto: 'Mascarar esconde o valor de quem olha a tela, não de quem copia. Só mostre o botão de copiar para quem já pode ver o dado.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Rótulo',
      texto: 'Com label, a caixa vira um grupo com esse nome e os botões são anunciados como "Copiar: Código da análise" e "Mostrar valor: CPF". Sem label, os botões dizem só "Copiar" e "Mostrar valor".',
    },
    {
      titulo: 'Confirmação da cópia',
      texto: 'O ícone vira um visto por 1,6 segundo e uma região viva (role="status") anuncia "Copiado". Se o navegador recusar a cópia, a mesma região anuncia "Não foi possível copiar".',
    },
    {
      titulo: 'Valor oculto',
      texto: 'Enquanto o valor está mascarado, o leitor de tela ouve "Valor oculto" no lugar dos pontos. O botão de revelar é um botão de alternância, com aria-pressed.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao botão de revelar (quando existe) e depois ao de copiar.'],
          ['Enter ou Espaço', 'Copia o valor, ou mostra e oculta o valor mascarado.'],
          ['Esc', 'Fecha a dica, quando tooltip está ligado.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A troca do ícone tem uma mola curta. Com a preferência por menos movimento, a troca é só um fade.',
    },
  ],
  api: [
    {
      nome: 'ClipboardText',
      props: [
        { nome: 'text', tipo: 'string', obrigatoria: true, descricao: 'Valor mostrado na caixa e copiado.' },
        { nome: 'copyText', tipo: 'string', descricao: 'Texto copiado no lugar de text.' },
        { nome: 'label', tipo: 'string', descricao: 'Nome do valor para o leitor de tela. Entra no nome do grupo e dos botões.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura mínima de 36, 43 ou 52px.' },
        { nome: 'mono', tipo: 'boolean', padrao: 'false', descricao: 'Letras de largura fixa, para chaves e códigos.' },
        { nome: 'masked', tipo: 'boolean', padrao: 'false', descricao: 'Oculta o valor e mostra o botão de revelar.' },
        { nome: 'maskedText', tipo: 'string', descricao: 'Forma mascarada própria. Sem ela, só os dois últimos caracteres aparecem.' },
        { nome: 'revealed', tipo: 'boolean', descricao: 'Estado controlado do valor mascarado.' },
        { nome: 'defaultRevealed', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, sem controle externo.' },
        { nome: 'onRevealedChange', tipo: '(revealed: boolean) => void', descricao: 'Chamado quando a pessoa mostra ou oculta o valor.' },
        { nome: 'overflow', tipo: "'end' | 'middle' | 'wrap'", padrao: "'end'", descricao: 'Corta no fim, corta no meio ou quebra em linhas.' },
        { nome: 'tooltip', tipo: 'boolean', padrao: 'false', descricao: 'Mostra a dica nos botões.' },
        { nome: 'copyLabel', tipo: 'string', padrao: "'Copiar'", descricao: 'Nome do botão e texto da dica.' },
        { nome: 'copiedLabel', tipo: 'string', padrao: "'Copiado'", descricao: 'Texto anunciado e mostrado na dica depois da cópia.' },
        { nome: 'onCopy', tipo: '(text: string) => void', descricao: 'Chamado depois da cópia, com o texto copiado.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes da caixa, para definir largura.' },
      ],
    },
  ],
}

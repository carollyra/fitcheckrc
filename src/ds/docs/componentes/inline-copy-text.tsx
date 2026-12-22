import { InlineCopyText } from '../../components/InlineCopyText'
import type { ComponenteDoc } from '../tipos'

const frase = 'max-w-[440px] text-ds-legenda text-ds-default'

export const doc: ComponenteDoc = {
  slug: 'inline-copy-text',
  titulo: 'InlineCopyText',
  descricao: 'Trecho de uma frase que a pessoa copia com um clique.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: () => (
      <p className={frase}>
        Se precisar de ajuda, informe o código <InlineCopyText text="FC-2026-0427" icon /> ao suporte.
      </p>
    ),
    codigo: `
<p>
  Se precisar de ajuda, informe o código <InlineCopyText text="FC-2026-0427" icon /> ao suporte.
</p>
`,
  },
  Vitrine: () => (
    <p className="text-ds-legenda text-ds-default">
      Código <InlineCopyText text="FC-2026-0427" icon />
    </p>
  ),
  instalacao: {
    principal: `import { InlineCopyText } from '@/ds'`,
    granular: `import { InlineCopyText } from '@/ds/components/InlineCopyText'`,
  },
  uso: `
import { InlineCopyText } from '@/ds'

export function Ajuda() {
  return (
    <p>
      Informe o código <InlineCopyText text="FC-2026-0427" /> ao suporte.
    </p>
  )
}
`,
  quandoUsar: [
    'Para um valor curto que aparece no meio de um texto: código da análise, nome de arquivo, e-mail de contato.',
    'Quando copiar é um atalho, e não a ação principal da tela.',
  ],
  quandoNaoUsar: [
    'Para um valor com linha própria, corte no meio ou botão de revelar: use ClipboardText.',
    'Para um trecho de código: use Code.',
    'Para levar a pessoa a outro lugar: use Link. Este componente só copia.',
  ],
  exemplos: [
    {
      titulo: 'Em frase',
      descricao: 'O trecho ganha um fundo leve e o cursor de copiar. Depois do clique, um aviso curto aparece acima dele.',
      codigo: `
<p>
  A versão para a vaga de Product Designer Pleno · Nubank foi salva como{' '}
  <InlineCopyText text="curriculo-nubank.pdf" />.
</p>
`,
      Preview: () => (
        <p className={frase}>
          A versão para a vaga de Product Designer Pleno · Nubank foi salva como <InlineCopyText text="curriculo-nubank.pdf" />.
        </p>
      ),
    },
    {
      titulo: 'Com ícone',
      descricao: 'O ícone deixa claro que o trecho copia. Ele vira um visto por um instante depois da cópia.',
      codigo: `
<p>
  Código da análise: <InlineCopyText text="FC-2026-0427" icon />
</p>
`,
      Preview: () => (
        <p className={frase}>
          Código da análise: <InlineCopyText text="FC-2026-0427" icon />
        </p>
      ),
    },
    {
      titulo: 'Mascarado',
      descricao: 'Mostra pontos no lugar do valor e copia o valor real. O CPF do exemplo é fictício.',
      codigo: `
<p>
  CPF informado no cadastro:{' '}
  <InlineCopyText label="CPF" text="123.456.789-09" maskedText="•••.•••.•••-09" masked icon />
</p>
`,
      Preview: () => (
        <p className={frase}>
          CPF informado no cadastro: <InlineCopyText label="CPF" text="123.456.789-09" maskedText="•••.•••.•••-09" masked icon />
        </p>
      ),
    },
    {
      titulo: 'Desabilitado',
      descricao: 'Não copia, mas continua no caminho do Tab para o leitor de tela anunciar que está indisponível.',
      codigo: `
<p>
  O link público fica disponível depois da primeira análise:{' '}
  <InlineCopyText text="fitcheck.com.br/v/nubank-v3" icon disabled />
</p>
`,
      Preview: () => (
        <p className={frase}>
          O link público fica disponível depois da primeira análise: <InlineCopyText text="fitcheck.com.br/v/nubank-v3" icon disabled />
        </p>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Valores curtos',
      texto: 'O trecho quebra de linha se precisar, mas foi pensado para até umas 30 letras. Valor maior vai para o ClipboardText.',
    },
    {
      titulo: 'Um por frase',
      texto: 'Dois trechos copiáveis colados confundem o que cada clique leva. Se a frase tem dois valores, separe em duas linhas.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome acessível',
      texto: 'O trecho é um botão. Sem label, o nome é o próprio valor seguido de "copiar". Com label="CPF", o nome vira "Copiar CPF", o que evita ler um valor oculto ou longo demais.',
    },
    {
      titulo: 'Confirmação da cópia',
      texto: 'O aviso visual "Copiado" some sozinho em 1,6 segundo. A mesma mensagem vai para uma região viva (role="status"), então quem não vê o aviso também é informado.',
    },
    {
      titulo: 'Desabilitado',
      texto: 'Usa aria-disabled em vez de disabled: o botão segue alcançável pelo teclado e o clique não faz nada.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao trecho.'],
          ['Enter ou Espaço', 'Copia o valor.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O aviso sobe 4px ao aparecer. Com a preferência por menos movimento, só aparece e some.',
    },
  ],
  api: [
    {
      nome: 'InlineCopyText',
      props: [
        { nome: 'text', tipo: 'string', obrigatoria: true, descricao: 'Trecho mostrado e copiado.' },
        { nome: 'copyText', tipo: 'string', descricao: 'Texto copiado no lugar de text.' },
        { nome: 'label', tipo: 'string', descricao: 'Nome do valor. O botão passa a se chamar "Copiar" mais esse nome.' },
        { nome: 'icon', tipo: 'boolean', padrao: 'false', descricao: 'Ícone de copiar depois do trecho.' },
        { nome: 'masked', tipo: 'boolean', padrao: 'false', descricao: 'Mostra pontos no lugar do valor.' },
        { nome: 'maskedText', tipo: 'string', descricao: 'Forma mascarada própria.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a cópia e marca aria-disabled.' },
        { nome: 'copiedLabel', tipo: 'string', padrao: "'Copiado'", descricao: 'Texto do aviso e do anúncio.' },
        { nome: 'onCopy', tipo: '(text: string) => void', descricao: 'Chamado depois da cópia, com o texto copiado.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do botão.' },
      ],
    },
  ],
}

import { Crown } from 'iconsax-react'
import { Badge } from '../../components/Badge'
import { Input } from '../../components/Input'
import { Label } from '../../components/Label'
import { Switch } from '../../components/Switch'
import type { ComponenteDoc } from '../tipos'

const campo = 'flex w-full max-w-[320px] flex-col gap-6'

export const doc: ComponenteDoc = {
  slug: 'label',
  titulo: 'Label',
  descricao: 'Rótulo de um controle de formulário, com indicador de opcional e dica.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela'],
  principal: {
    Preview: () => (
      <div className={campo}>
        <Label htmlFor="label-principal" optional tooltip="Usamos o cargo para escolher as palavras-chave que importam na análise.">
          Cargo desejado
        </Label>
        <Input id="label-principal" placeholder="Product Designer Pleno" />
      </div>
    ),
    codigo: `
<Label htmlFor="cargo" optional tooltip="Usamos o cargo para escolher as palavras-chave que importam na análise.">
  Cargo desejado
</Label>
<Input id="cargo" placeholder="Product Designer Pleno" />
`,
  },
  Vitrine: () => (
    <Label optional tooltip="Usamos o cargo para escolher as palavras-chave." as="span">
      Cargo desejado
    </Label>
  ),
  instalacao: {
    principal: `import { Label } from '@/ds'`,
    granular: `import { Label } from '@/ds/components/Label'`,
  },
  uso: `
import { Input, Label } from '@/ds'

export function CampoDaVaga() {
  return (
    <div className="flex flex-col gap-6">
      <Label htmlFor="vaga">Link da vaga</Label>
      <Input id="vaga" type="url" />
    </div>
  )
}
`,
  quandoUsar: [
    'Para nomear um controle montado à mão, fora dos campos prontos.',
    'Para nomear um grupo de controles, com as="span" e aria-labelledby.',
    'Quando o rótulo precisa de indicador de opcional ou de uma dica.',
  ],
  quandoNaoUsar: [
    'Com Input, Textarea e Select: eles já trazem o rótulo na prop label.',
    'Para títulos e textos que não nomeiam um controle: use Text.',
    'Para instruções longas: escreva embaixo do campo, como dica.',
  ],
  exemplos: [
    {
      titulo: 'Básica',
      descricao: 'htmlFor liga o rótulo ao controle: clicar no texto leva o foco ao campo.',
      codigo: `
<Label htmlFor="vaga">Link da vaga</Label>
<Input id="vaga" type="url" placeholder="https://" />
`,
      Preview: () => (
        <div className={campo}>
          <Label htmlFor="label-basica">Link da vaga</Label>
          <Input id="label-basica" type="url" placeholder="https://" />
        </div>
      ),
    },
    {
      titulo: 'Opcional',
      descricao: 'optional escreve "opcional" depois do rótulo, em tom de apoio. A palavra faz parte do nome do campo.',
      codigo: `
<Label htmlFor="linkedin" optional>Perfil no LinkedIn</Label>
<Input id="linkedin" type="url" />
`,
      Preview: () => (
        <div className={campo}>
          <Label htmlFor="label-opcional" optional>
            Perfil no LinkedIn
          </Label>
          <Input id="label-opcional" type="url" />
        </div>
      ),
    },
    {
      titulo: 'Com tooltip',
      descricao: 'tooltip põe um botão de informação ao lado do rótulo. A dica abre no hover e no foco e fecha com Esc.',
      codigo: `
<Label htmlFor="descricao" tooltip="Cole o texto completo do anúncio. Quanto mais detalhes, mais precisa a nota.">
  Descrição da vaga
</Label>
<Input id="descricao" />
`,
      Preview: () => (
        <div className={campo}>
          <Label htmlFor="label-dica" tooltip="Cole o texto completo do anúncio. Quanto mais detalhes, mais precisa a nota.">
            Descrição da vaga
          </Label>
          <Input id="label-dica" />
        </div>
      ),
    },
    {
      titulo: 'Conteúdo ReactNode',
      descricao: 'O rótulo aceita qualquer conteúdo, como um selo ao lado do texto. Tudo o que estiver dentro entra no nome do campo.',
      codigo: `
<Label htmlFor="pdf">
  <span className="inline-flex items-center gap-8">
    Baixar em PDF
    <Badge size="sm" variant="brand" icon={Crown}>Pro</Badge>
  </span>
</Label>
<Switch id="pdf" />
`,
      Preview: () => (
        <div className="flex items-center gap-12">
          <Switch id="label-conteudo" />
          <Label htmlFor="label-conteudo">
            <span className="inline-flex items-center gap-8">
              Baixar em PDF
              <Badge size="sm" variant="brand" icon={Crown}>
                Pro
              </Badge>
            </span>
          </Label>
        </div>
      ),
    },
    {
      titulo: 'Label isolada',
      descricao: 'O rótulo pode ficar longe do controle na página. Basta o htmlFor apontar para o id dele.',
      codigo: `
<div className="grid grid-cols-[120px_1fr] items-center gap-12">
  <Label htmlFor="nome">Nome</Label>
  <Input id="nome" autoComplete="name" />
  <Label htmlFor="email">E-mail</Label>
  <Input id="email" type="email" autoComplete="email" />
</div>
`,
      Preview: () => (
        <div className="grid w-full max-w-[400px] grid-cols-[88px_1fr] items-center gap-12">
          <Label htmlFor="label-nome">Nome</Label>
          <Input id="label-nome" autoComplete="name" />
          <Label htmlFor="label-email">E-mail</Label>
          <Input id="label-email" type="email" autoComplete="email" />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Marque o opcional, não o obrigatório',
      texto: [
        'No Fitcheck, os formulários pedem só o necessário, então quase todo campo é obrigatório. Marcar a exceção gera menos ruído do que encher a tela de asteriscos, e a palavra "opcional" não precisa de legenda para ser entendida.',
        'Use optional em todo campo que pode ficar vazio. Se um formulário tiver mais campos opcionais do que obrigatórios, vale rever se eles precisam existir.',
      ],
    },
    {
      titulo: 'Quando usar tooltip',
      lista: [
        'Para explicar por que o dado é pedido ou como ele é usado.',
        'Para um detalhe que ajuda, mas não é necessário para preencher.',
        'Não use para o formato esperado ou para regras do campo: isso vai na dica embaixo dele, sempre visível.',
        'Não use para mensagens de erro.',
      ],
    },
    {
      titulo: 'Texto do rótulo',
      texto: 'Um substantivo curto, sem dois-pontos e sem ponto final: "Link da vaga". O rótulo fica sempre visível: o placeholder não o substitui.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Associação com o controle',
      texto: 'Passe htmlFor com o id do controle. Assim o rótulo vira o nome acessível do campo e o clique no texto leva o foco a ele.',
    },
    {
      titulo: 'Rótulo de grupo',
      texto: 'Para um grupo de controles, use as="span" com um id e aponte para ele com aria-labelledby no contêiner do grupo.',
      codigo: `
<Label as="span" id="formato-rotulo">Formato do arquivo</Label>
<div role="radiogroup" aria-labelledby="formato-rotulo">…</div>
`,
    },
    {
      titulo: 'Botão de informação',
      texto: 'O botão da dica fica fora do elemento label, para o texto dele não entrar no nome do campo. Ele se chama "Mais informações" (trocável em tooltipLabel) e a dica é ligada a ele por aria-describedby.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao botão de informação e abre a dica.'],
          ['Esc', 'Fecha a dica.'],
        ],
      },
    },
  ],
  api: [
    {
      nome: 'Label',
      props: [
        { nome: 'htmlFor', tipo: 'string', descricao: 'Id do controle que o rótulo nomeia.' },
        { nome: 'id', tipo: 'string', descricao: 'Id do rótulo, para aria-labelledby.' },
        { nome: 'optional', tipo: 'boolean | string', padrao: 'false', descricao: 'Mostra "opcional" depois do rótulo. Com texto, troca a palavra.' },
        { nome: 'tooltip', tipo: 'ReactNode', descricao: 'Dica aberta por um botão de informação ao lado.' },
        { nome: 'tooltipLabel', tipo: 'string', padrao: "'Mais informações'", descricao: 'Nome acessível do botão de informação.' },
        { nome: 'tooltipPlacement', tipo: "'top' | 'bottom' | 'left' | 'right'", padrao: "'top'", descricao: 'Lado em que a dica abre.' },
        { nome: 'size', tipo: "'sm' | 'md'", padrao: "'md'", descricao: 'Texto de 12 ou 14px.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Apaga o rótulo junto com o controle desabilitado.' },
        { nome: 'as', tipo: "'label' | 'span'", padrao: "'label'", descricao: 'span para rótulos de grupo.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Conteúdo do rótulo.' },
      ],
    },
  ],
}

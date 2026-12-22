import { useState } from 'react'
import { Badge } from '../../components/Badge'
import { Switch } from '../../components/Switch'
import type { ComponenteDoc } from '../tipos'

const coluna = 'w-full max-w-[420px]'

function Notificacoes() {
  const [avisos, setAvisos] = useState({ pronta: true, resumo: false, dicas: true })
  const mudar = (chave: keyof typeof avisos) => (ligado: boolean) => setAvisos((atual) => ({ ...atual, [chave]: ligado }))
  return (
    <div className={coluna}>
      <Switch.Group legend="Configurações de notificação" description="As mudanças valem na hora.">
        <Switch.Item label="Avisar quando a análise ficar pronta" checked={avisos.pronta} onCheckedChange={mudar('pronta')} />
        <Switch.Item label="Resumo semanal por e-mail" checked={avisos.resumo} onCheckedChange={mudar('resumo')} />
        <Switch.Item label="Dicas de ajuste" checked={avisos.dicas} onCheckedChange={mudar('dicas')} />
      </Switch.Group>
    </div>
  )
}

function Ligado() {
  const [ligado, setLigado] = useState(true)
  return <Switch label="Avisar quando a análise ficar pronta" checked={ligado} onCheckedChange={setLigado} />
}

export const doc: ComponenteDoc = {
  slug: 'switch',
  titulo: 'Switch',
  descricao: 'Liga e desliga uma configuração, com efeito na hora.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Notificacoes,
    codigo: `
<Switch.Group legend="Configurações de notificação" description="As mudanças valem na hora.">
  <Switch.Item label="Avisar quando a análise ficar pronta" checked={avisos.pronta} onCheckedChange={mudar('pronta')} />
  <Switch.Item label="Resumo semanal por e-mail" checked={avisos.resumo} onCheckedChange={mudar('resumo')} />
  <Switch.Item label="Dicas de ajuste" checked={avisos.dicas} onCheckedChange={mudar('dicas')} />
</Switch.Group>
`,
  },
  Vitrine: () => (
    <div className="flex flex-col gap-12">
      <Switch label="Análise pronta" defaultChecked />
      <Switch label="Resumo semanal" />
    </div>
  ),
  instalacao: {
    principal: `import { Switch } from '@/ds'`,
    granular: `import { Switch } from '@/ds/components/Switch'`,
  },
  uso: `
import { Switch } from '@/ds'

export function AvisoDeAnalise() {
  const [ligado, setLigado] = useState(true)
  return <Switch label="Avisar quando a análise ficar pronta" checked={ligado} onCheckedChange={setLigado} />
}
`,
  quandoUsar: [
    'Para uma configuração que liga ou desliga e vale na hora, sem botão de salvar.',
    'Para preferências independentes numa tela de configurações, agrupadas com Switch.Group.',
  ],
  quandoNaoUsar: [
    'Para uma escolha que só vale ao enviar o formulário: use Checkbox.',
    'Para escolher entre duas opções com nome próprio, como Mensal e Anual: use Radio ou Tabs.',
    'Para disparar uma ação, como analisar ou excluir: use Button.',
  ],
  exemplos: [
    {
      titulo: 'Desligado',
      codigo: `<Switch label="Resumo semanal por e-mail" />`,
      Preview: () => <Switch label="Resumo semanal por e-mail" />,
    },
    {
      titulo: 'Ligado',
      descricao: 'Controlado por checked e onCheckedChange, ou com defaultChecked para só começar ligado.',
      codigo: `<Switch label="Avisar quando a análise ficar pronta" checked={ligado} onCheckedChange={setLigado} />`,
      Preview: Ligado,
    },
    {
      titulo: 'Desabilitado',
      codigo: `
<Switch label="Dicas de ajuste" disabled />
<Switch label="Avisar quando a análise ficar pronta" disabled defaultChecked />
`,
      Preview: () => (
        <div className="flex flex-col gap-12">
          <Switch label="Dicas de ajuste" disabled />
          <Switch label="Avisar quando a análise ficar pronta" disabled defaultChecked />
        </div>
      ),
    },
    {
      titulo: 'Variante neutra',
      descricao: 'Monocromática: liga em tinta, sem a cor da marca. Para telas em que o vinho já aponta outra ação.',
      codigo: `<Switch variant="neutral" label="Resumo semanal por e-mail" defaultChecked />`,
      Preview: () => <Switch variant="neutral" label="Resumo semanal por e-mail" defaultChecked />,
    },
    {
      titulo: 'Estados neutros',
      codigo: `
<Switch variant="neutral" label="Desligado" />
<Switch variant="neutral" label="Ligado" defaultChecked />
<Switch variant="neutral" label="Desabilitado" disabled />
<Switch variant="neutral" label="Ligado e desabilitado" disabled defaultChecked />
<Switch variant="neutral" label="Salvando" loading defaultChecked />
`,
      Preview: () => (
        <div className="flex flex-col gap-12">
          <Switch variant="neutral" label="Desligado" />
          <Switch variant="neutral" label="Ligado" defaultChecked />
          <Switch variant="neutral" label="Desabilitado" disabled />
          <Switch variant="neutral" label="Ligado e desabilitado" disabled defaultChecked />
          <Switch variant="neutral" label="Salvando" loading defaultChecked />
        </div>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Trilhos de 20, 24 e 32px de altura. No sm, a área de toque continua maior que o desenho.',
      codigo: `
<Switch size="sm" label="Pequeno" defaultChecked />
<Switch size="base" label="Base" defaultChecked />
<Switch size="lg" label="Grande" defaultChecked />
`,
      Preview: () => (
        <div className="flex flex-col gap-12">
          <Switch size="sm" label="Pequeno" defaultChecked />
          <Switch size="base" label="Base" defaultChecked />
          <Switch size="lg" label="Grande" defaultChecked />
        </div>
      ),
    },
    {
      titulo: 'ID customizado',
      descricao: 'Com id, um rótulo ou um texto de outro lugar da tela pode apontar para a chave.',
      codigo: `
<label htmlFor="aviso-analise">Avisar quando a análise ficar pronta</label>
<Switch id="aviso-analise" defaultChecked />
`,
      Preview: () => (
        <div className="flex w-full max-w-[360px] items-center justify-between gap-16">
          <label htmlFor="doc-switch-aviso" className="cursor-pointer text-ds-legenda text-ds-strong">
            Avisar quando a análise ficar pronta
          </label>
          <Switch id="doc-switch-aviso" defaultChecked />
        </div>
      ),
    },
    {
      titulo: 'Switch.Group com legenda',
      descricao: 'O grupo é um fieldset: a legenda dá o assunto, e cada chave segue independente.',
      codigo: `
<Switch.Group legend="Configurações de notificação" description="As mudanças valem na hora.">
  <Switch.Item label="Avisar quando a análise ficar pronta" defaultChecked />
  <Switch.Item label="Resumo semanal por e-mail" />
  <Switch.Item label="Dicas de ajuste" defaultChecked />
</Switch.Group>
`,
      Preview: Notificacoes,
    },
    {
      titulo: 'Legenda oculta',
      descricao: 'Quando a tela já tem um título para a seção, hideLegend esconde a legenda e a mantém para leitores de tela.',
      codigo: `
<Switch.Group legend="Configurações de notificação" hideLegend>
  <Switch.Item label="Avisar quando a análise ficar pronta" defaultChecked />
  <Switch.Item label="Resumo semanal por e-mail" />
</Switch.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Switch.Group legend="Configurações de notificação" hideLegend>
            <Switch.Item label="Avisar quando a análise ficar pronta" defaultChecked />
            <Switch.Item label="Resumo semanal por e-mail" />
          </Switch.Group>
        </div>
      ),
    },
    {
      titulo: 'Legenda customizada',
      descricao: 'legend aceita um elemento: aqui, o título com um selo ao lado.',
      codigo: `
<Switch.Group
  legend={
    <span className="flex items-center gap-8">
      Configurações de notificação
      <Badge variant="info">E-mail</Badge>
    </span>
  }
>
  <Switch.Item label="Resumo semanal por e-mail" description="Toda segunda, com as análises da semana." defaultChecked />
  <Switch.Item label="Dicas de ajuste" description="Sugestões curtas para o seu currículo." />
</Switch.Group>
`,
      Preview: () => (
        <div className={coluna}>
          <Switch.Group
            legend={
              <span className="flex items-center gap-8">
                Configurações de notificação
                <Badge>E-mail</Badge>
              </span>
            }
          >
            <Switch.Item label="Resumo semanal por e-mail" description="Toda segunda, com as análises da semana." defaultChecked />
            <Switch.Item label="Dicas de ajuste" description="Sugestões curtas para o seu currículo." />
          </Switch.Group>
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Efeito imediato',
      texto: 'O Switch promete que a mudança já valeu. Se salvar demora, use loading até a confirmação. Se pode falhar, volte a chave ao estado anterior e avise com um Toast.',
    },
    {
      titulo: 'Rótulo que não muda',
      texto: 'O rótulo descreve a configuração, e não o estado: "Resumo semanal por e-mail", e não "Ligado" ou "Desligar resumo". Quem informa o estado é a chave.',
    },
    {
      titulo: 'Quando usar a variante neutra',
      texto: 'Na tela em que o vinho já marca a ação principal, muitas chaves ligadas na cor da marca disputam atenção. A variante neutra deixa as configurações em segundo plano.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Papel e estado',
      texto: 'É um botão com role="switch" e aria-checked. O leitor de tela anuncia o rótulo e "ligado" ou "desligado".',
    },
    {
      titulo: 'Rótulo obrigatório',
      texto: 'Passe label, que vira um label ligado à chave por htmlFor. Sem ele, use aria-label ou um label seu apontando para o id da chave.',
    },
    {
      titulo: 'Papel de grupo',
      texto: 'Switch.Group renderiza fieldset e legend: o grupo é anunciado com o nome da legenda ao entrar nele. Com hideLegend, a legenda continua no HTML.',
    },
    {
      titulo: 'Cor não é o único sinal',
      texto: 'O estado também aparece na posição do miolo, então a variante neutra e quem não distingue as cores leem a chave do mesmo jeito.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Vai de uma chave à outra.'],
          ['Espaço', 'Liga ou desliga a chave em foco.'],
          ['Enter', 'Liga ou desliga a chave em foco.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O miolo desliza com mola. Com a preferência por menos movimento, ele troca de lado sem animação.',
    },
  ],
  api: [
    {
      nome: 'Switch',
      props: [
        { nome: 'label', tipo: 'ReactNode', descricao: 'Rótulo ao lado da chave. Sem ele, passe aria-label.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Linha de apoio embaixo do rótulo.' },
        { nome: 'checked', tipo: 'boolean', descricao: 'Estado controlado.' },
        { nome: 'defaultChecked', tipo: 'boolean', padrao: 'false', descricao: 'Estado inicial, sem controle.' },
        { nome: 'onCheckedChange', tipo: '(checked: boolean) => void', descricao: 'Chamado ao ligar ou desligar.' },
        { nome: 'variant', tipo: "'default' | 'neutral'", padrao: "'default'", descricao: 'neutral liga em tinta, sem a cor da marca.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Trilho de 20, 24 ou 32px de altura.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Gira o indicador no miolo e segura o clique.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a chave e apaga o rótulo.' },
        { nome: 'id', tipo: 'string', descricao: 'Id do botão, para um rótulo de fora apontar para ele.' },
        { nome: 'name', tipo: 'string', descricao: 'Com name, o estado entra no envio do formulário.' },
        { nome: 'value', tipo: 'string', padrao: "'on'", descricao: 'Valor enviado quando ligada.' },
        { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos do botão.' },
      ],
    },
    {
      nome: 'Switch.Group',
      props: [
        { nome: 'legend', tipo: 'ReactNode', obrigatoria: true, descricao: 'Título do grupo. Texto ou um elemento próprio.' },
        { nome: 'hideLegend', tipo: 'boolean', padrao: 'false', descricao: 'Esconde a legenda da tela e a mantém para leitores de tela.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto de ajuda embaixo das chaves.' },
        { nome: 'error', tipo: 'ReactNode', descricao: 'Mensagem de erro do grupo. Entra no lugar da descrição.' },
        { nome: 'variant', tipo: "'default' | 'neutral'", padrao: "'default'", descricao: 'Variante de todas as chaves.' },
        { nome: 'size', tipo: "'sm' | 'base' | 'lg'", padrao: "'base'", descricao: 'Tamanho de todas as chaves.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Desabilita todas as chaves.' },
      ],
    },
    { nome: 'Switch.Item', descricao: 'Uma chave do grupo. Aceita as mesmas props do Switch e herda size, variant e disabled do grupo.', props: [] },
  ],
}

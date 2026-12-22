import { Add, ArrowRight, DocumentDownload, Edit2, ExportSquare, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Tooltip } from '../../components/Tooltip'
import type { ComponenteDoc } from '../tipos'

function Principal() {
  const [carregando, setCarregando] = useState(false)
  const analisar = () => {
    setCarregando(true)
    window.setTimeout(() => setCarregando(false), 1600)
  }
  return (
    <>
      <Button rightIcon={ArrowRight} loading={carregando} onClick={analisar}>
        Analisar currículo
      </Button>
      <Button variant="tertiary">Ver exemplo</Button>
    </>
  )
}

export const doc: ComponenteDoc = {
  slug: 'button',
  titulo: 'Button',
  descricao: 'Dispara uma ação ou leva a outro lugar, com a mesma aparência.',
  grupo: 'Componentes',
  status: ['estavel', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    Preview: Principal,
    codigo: `
<Button rightIcon={ArrowRight}>Analisar currículo</Button>
<Button variant="tertiary">Ver exemplo</Button>
`,
  },
  Vitrine: () => <Button rightIcon={ArrowRight}>Analisar currículo</Button>,
  instalacao: {
    principal: `import { Button } from '@/ds'`,
    granular: `import { Button } from '@/ds/components/Button'`,
  },
  uso: `
import { Button } from '@/ds'

export function Enviar() {
  return <Button onClick={analisar}>Analisar currículo</Button>
}
`,
  quandoUsar: [
    'Para a ação principal de uma tela ou de um diálogo: analisar, salvar, baixar.',
    'Para ações secundárias ao lado da principal, com uma variante mais leve.',
    'Para um link que precisa do peso visual de um botão, com href.',
  ],
  quandoNaoUsar: [
    'Para navegar dentro de um texto: use Link.',
    'Para escolher entre opções que ficam marcadas: use Tabs, Switch ou Radio.',
    'Para mais de uma ação primária na mesma área: só uma é primary.',
  ],
  exemplos: [
    {
      titulo: 'Variantes',
      descricao: 'primary para a ação principal, uma por área. light é o botão claro para cima de foto, vídeo ou bloco de cor.',
      codigo: `
<Button variant="primary">Analisar</Button>
<Button variant="secondary">Salvar versão</Button>
<Button variant="tertiary">Ver exemplo</Button>
<Button variant="ghost">Cancelar</Button>
<Button variant="destructive">Excluir currículo</Button>
<Button variant="link">Ver todos os ajustes</Button>
<Button variant="light">Analisar meu currículo</Button>
`,
      Preview: () => (
        <>
          <Button variant="primary">Analisar</Button>
          <Button variant="secondary">Salvar versão</Button>
          <Button variant="tertiary">Ver exemplo</Button>
          <Button variant="ghost">Cancelar</Button>
          <Button variant="destructive">Excluir currículo</Button>
          <Button variant="link">Ver todos os ajustes</Button>
          <span className="rounded-ds-md bg-ds-tinta-quente p-12">
            <Button variant="light">Analisar meu currículo</Button>
          </span>
        </>
      ),
    },
    {
      titulo: 'Tamanhos',
      descricao: 'Alturas de 36, 43 e 52px. O lg usa texto de 17px e é o botão do hero.',
      codigo: `
<Button size="sm">Pequeno</Button>
<Button size="md">Médio</Button>
<Button size="lg">Grande</Button>
`,
      Preview: () => (
        <>
          <Button size="sm">Pequeno</Button>
          <Button size="md">Médio</Button>
          <Button size="lg">Grande</Button>
        </>
      ),
    },
    {
      titulo: 'Com ícone',
      descricao: 'O ícone da direita desliza 2px no hover.',
      codigo: `
<Button leftIcon={DocumentDownload} variant="secondary">Baixar PDF</Button>
<Button rightIcon={ArrowRight}>Continuar</Button>
`,
      Preview: () => (
        <>
          <Button leftIcon={DocumentDownload} variant="secondary">
            Baixar PDF
          </Button>
          <Button rightIcon={ArrowRight}>Continuar</Button>
        </>
      ),
    },
    {
      titulo: 'Só ícone',
      descricao: 'Botão quadrado. O aria-label é obrigatório, porque não há texto visível.',
      codigo: `
<Button iconOnly={Edit2} variant="tertiary" aria-label="Editar currículo" />
<Button iconOnly={Add} aria-label="Nova análise" size="sm" />
<Button iconOnly={Trash} variant="ghost" aria-label="Excluir currículo" size="lg" />
`,
      Preview: () => (
        <>
          <Button iconOnly={Edit2} variant="tertiary" aria-label="Editar currículo" />
          <Button iconOnly={Add} aria-label="Nova análise" size="sm" />
          <Button iconOnly={Trash} variant="ghost" aria-label="Excluir currículo" size="lg" />
        </>
      ),
    },
    {
      titulo: 'Carregando',
      descricao: 'O indicador entra no lugar do conteúdo sem mudar a largura do botão.',
      codigo: `
<Button loading>Analisando</Button>
<Button loading variant="tertiary">Salvando</Button>
`,
      Preview: () => (
        <>
          <Button loading>Analisando</Button>
          <Button loading variant="tertiary">
            Salvando
          </Button>
        </>
      ),
    },
    {
      titulo: 'Desabilitado',
      descricao: 'Continua alcançável pelo teclado, para o leitor de tela anunciar que existe e está indisponível.',
      codigo: `
<Button disabled>Analisar currículo</Button>
<Button disabled variant="tertiary">Ver exemplo</Button>
`,
      Preview: () => (
        <>
          <Button disabled>Analisar currículo</Button>
          <Button disabled variant="tertiary">
            Ver exemplo
          </Button>
        </>
      ),
    },
    {
      titulo: 'Com title',
      descricao: 'O atributo title mostra a dica nativa do navegador. Para uma dica com o estilo do design system, use Tooltip.',
      codigo: `<Button variant="tertiary" title="Baixa a versão ajustada para esta vaga">Baixar PDF</Button>`,
      Preview: () => (
        <Button variant="tertiary" title="Baixa a versão ajustada para esta vaga">
          Baixar PDF
        </Button>
      ),
    },
    {
      titulo: 'Link como botão',
      descricao: 'Com href, o componente renderiza um link de verdade. Com target="_blank", o rel de segurança entra sozinho.',
      codigo: `
<Button href="/analise">Analisar currículo</Button>
<Button href="https://www.linkedin.com/jobs" target="_blank" variant="tertiary" rightIcon={ExportSquare}>
  Abrir a vaga
</Button>
`,
      Preview: () => (
        <>
          <Button href="/analise">Analisar currículo</Button>
          <Button href="https://www.linkedin.com/jobs" target="_blank" variant="tertiary" rightIcon={ExportSquare}>
            Abrir a vaga
          </Button>
        </>
      ),
    },
    {
      titulo: 'Link com tooltip',
      codigo: `
<Tooltip content="Abre a vaga em outra aba">
  <Button href="https://www.linkedin.com/jobs" target="_blank" variant="tertiary" iconOnly={ExportSquare} aria-label="Abrir a vaga" />
</Tooltip>
`,
      Preview: () => (
        <Tooltip content="Abre a vaga em outra aba">
          <Button href="https://www.linkedin.com/jobs" target="_blank" variant="tertiary" iconOnly={ExportSquare} aria-label="Abrir a vaga" />
        </Tooltip>
      ),
    },
    {
      titulo: 'Link desabilitado',
      descricao: 'O link perde o destino, ganha aria-disabled e continua no caminho do Tab.',
      codigo: `<Button href="/historico" disabled variant="tertiary">Ver histórico</Button>`,
      Preview: () => (
        <Button href="/historico" disabled variant="tertiary">
          Ver histórico
        </Button>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Uma ação principal por área',
      texto: 'O primary em vinho aponta o próximo passo. Se duas ações disputam, uma delas é tertiary ou ghost.',
    },
    {
      titulo: 'Texto do botão',
      texto: 'Comece pelo verbo e diga o que acontece: "Analisar currículo", "Baixar PDF". Evite "OK" e "Clique aqui".',
    },
    {
      titulo: 'Quando usar tooltip',
      texto: 'Em botões só de ícone, para dar o nome da ação a quem usa o mouse. O aria-label continua obrigatório: a dica não o substitui.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Nome acessível',
      texto: 'O texto do botão é o nome. No botão só de ícone, passe aria-label com a ação: "Excluir currículo", e não "Lixeira".',
    },
    {
      titulo: 'Desabilitado e carregando',
      texto: 'Os dois usam aria-disabled em vez de disabled, para o botão seguir no caminho do Tab. Carregando também marca aria-busy.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Leva o foco ao botão.'],
          ['Enter', 'Ativa o botão ou segue o link.'],
          ['Espaço', 'Ativa o botão.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'O afundar ao pressionar e o deslize do ícone param com a preferência por menos movimento.',
    },
  ],
  api: [
    {
      nome: 'Button',
      props: [
        { nome: 'variant', tipo: "'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive' | 'link' | 'light'", padrao: "'primary'", descricao: 'Peso visual da ação.' },
        { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 36, 43 ou 52px.' },
        { nome: 'leftIcon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
        { nome: 'rightIcon', tipo: 'Icon', descricao: 'Ícone iconsax depois do texto.' },
        { nome: 'iconOnly', tipo: 'Icon', descricao: 'Botão quadrado só com o ícone. Exige aria-label.' },
        { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Troca o conteúdo pelo indicador, sem mudar a largura.' },
        { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia a ação e marca aria-disabled.' },
        { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura do contêiner.' },
        { nome: 'href', tipo: 'string', descricao: 'Renderiza um link com a aparência de botão.' },
        { nome: 'target', tipo: 'string', descricao: 'Só com href. Com _blank, o rel de segurança entra sozinho.' },
        { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos, como title e type.' },
      ],
    },
  ],
}

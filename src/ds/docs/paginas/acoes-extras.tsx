import { Chart, DocumentText, Element3, Filter, Global, House2, MessageText, RowVertical, TextBold, TextItalic, TextUnderline } from 'iconsax-react'
import { useState } from 'react'
import { SegmentedControl, type SegmentedControlOption } from '../../components/SegmentedControl'
import { ToggleGroup, type ToggleGroupOption } from '../../components/ToggleGroup'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const TAMANHOS = ['sm', 'md', 'lg'] as const
/* Força, na documentação, o anel de foco que só aparece ao navegar pelo teclado. */
const FOCO_NO_PRIMEIRO = '[&>button:first-child]:outline-2 [&>button:first-child]:outline-offset-2 [&>button:first-child]:outline-ds-focus'

/* ------------------------------------------------------ Segmented control */

const VISOES: SegmentedControlOption[] = [
  { value: 'curriculo', label: 'Currículo', icon: DocumentText },
  { value: 'analise', label: 'Análise', icon: Chart },
  { value: 'chat', label: 'Chat', icon: MessageText },
]

const PERIODOS: SegmentedControlOption[] = [
  { value: 'antes', label: 'Antes' },
  { value: 'depois', label: 'Depois' },
]

const LAYOUTS: SegmentedControlOption[] = [
  { value: 'grade', label: 'Grade', icon: Element3, iconOnly: true },
  { value: 'lista', label: 'Lista', icon: RowVertical, iconOnly: true },
]

function PaginaSegmentedControl() {
  const [visao, setVisao] = useState('curriculo')

  return (
    <>
      <Exemplo
        codigo={`
import { SegmentedControl } from '@/ds/components/SegmentedControl'

const [visao, setVisao] = useState('curriculo')

<SegmentedControl
  aria-label="O que mostrar"
  options={[
    { value: 'curriculo', label: 'Currículo', icon: DocumentText },
    { value: 'analise', label: 'Análise', icon: Chart },
    { value: 'chat', label: 'Chat', icon: MessageText },
  ]}
  value={visao}
  onValueChange={setVisao}
/>
`}
      >
        <div className="flex flex-col items-center gap-16">
          <SegmentedControl aria-label="O que mostrar" options={VISOES} value={visao} onValueChange={setVisao} />
          <p aria-live="polite" className="text-ds-footnote text-ds-fg-muted">
            Mostrando: {VISOES.find((opcao) => opcao.value === visao)?.label}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Só texto, texto com ícone ou só ícone. Com fullWidth, os itens dividem a largura em partes iguais.">
        <Variantes colunas={2}>
          <Variante rotulo="texto">
            <SegmentedControl aria-label="Versão do currículo" options={PERIODOS} />
          </Variante>
          <Variante rotulo="com ícone">
            <SegmentedControl aria-label="O que mostrar" options={VISOES.slice(0, 2)} />
          </Variante>
          <Variante rotulo="iconOnly">
            <SegmentedControl aria-label="Disposição" options={LAYOUTS} />
          </Variante>
          <Variante rotulo="fullWidth">
            <SegmentedControl aria-label="Versão do currículo" options={PERIODOS} fullWidth />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<SegmentedControl size="sm" aria-label="Versão" options={opcoes} />
<SegmentedControl size="md" aria-label="Versão" options={opcoes} />
<SegmentedControl size="lg" aria-label="Versão" options={opcoes} />
`}
        >
          <div className="flex flex-col items-center gap-16">
            {TAMANHOS.map((tamanho) => (
              <SegmentedControl key={tamanho} size={tamanho} aria-label={`Versão, tamanho ${tamanho}`} options={PERIODOS} />
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="O indicador desliza com mola até o item escolhido. Itens desabilitados são pulados pelas setas.">
        <Variantes colunas={2}>
          <Variante rotulo="default">
            <SegmentedControl aria-label="Versão" options={PERIODOS} />
          </Variante>
          <Variante rotulo="focus-visible">
            <SegmentedControl aria-label="Versão" options={PERIODOS} className={FOCO_NO_PRIMEIRO} />
          </Variante>
          <Variante rotulo="item disabled">
            <SegmentedControl aria-label="O que mostrar" options={[VISOES[0], VISOES[1], { ...VISOES[2], disabled: true }]} />
          </Variante>
          <Variante rotulo="disabled">
            <SegmentedControl aria-label="Versão" options={PERIODOS} disabled />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          É um radiogroup: Tab entra no item marcado, as setas trocam a escolha e dão a volta, Home e End vão às pontas. O grupo precisa
          de aria-label ou aria-labelledby. Em itens só de ícone, o label vira o nome acessível.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'options', tipo: 'SegmentedControlOption[]', obrigatoria: true, descricao: 'Itens: value, label e, se quiser, icon, iconOnly e disabled.' },
            { nome: 'value', tipo: 'string', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string', padrao: 'primeiro item', descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: '(value: string) => void', descricao: 'Chamado ao trocar a escolha.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 32, 40 ou 48px.' },
            { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura do contêiner, com itens em partes iguais.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o grupo inteiro.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome do grupo para leitores de tela.' },
          ]}
        />
      </Secao>
    </>
  )
}

/* ------------------------------------------------------------ Toggle group */

const MODELOS: ToggleGroupOption[] = [
  { value: 'remoto', label: 'Remoto', icon: Global },
  { value: 'hibrido', label: 'Híbrido', icon: House2 },
  { value: 'presencial', label: 'Presencial' },
]

const FORMATACAO: ToggleGroupOption[] = [
  { value: 'negrito', label: 'Negrito', icon: TextBold, iconOnly: true },
  { value: 'italico', label: 'Itálico', icon: TextItalic, iconOnly: true },
  { value: 'sublinhado', label: 'Sublinhado', icon: TextUnderline, iconOnly: true },
]

const FILTROS: ToggleGroupOption[] = [
  { value: 'presentes', label: 'Presentes' },
  { value: 'ausentes', label: 'Ausentes' },
]

function PaginaToggleGroup() {
  const [modelos, setModelos] = useState<string[]>(['remoto'])

  return (
    <>
      <Exemplo
        codigo={`
import { ToggleGroup } from '@/ds/components/ToggleGroup'

const [modelos, setModelos] = useState<string[]>(['remoto'])

<ToggleGroup
  type="multiple"
  aria-label="Modelo de trabalho"
  options={[
    { value: 'remoto', label: 'Remoto', icon: Global },
    { value: 'hibrido', label: 'Híbrido', icon: House2 },
    { value: 'presencial', label: 'Presencial' },
  ]}
  value={modelos}
  onValueChange={setModelos}
/>
`}
      >
        <div className="flex flex-col items-center gap-16">
          <ToggleGroup type="multiple" aria-label="Modelo de trabalho" options={MODELOS} value={modelos} onValueChange={setModelos} />
          <p aria-live="polite" className="text-ds-footnote text-ds-fg-muted">
            {modelos.length === 0 ? 'Qualquer modelo de trabalho' : `${modelos.length} de ${MODELOS.length} modelos no filtro`}
          </p>
        </div>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Em single, ligar um item desliga o outro, e dá para desligar todos. Em multiple, cada item é independente.">
        <Variantes colunas={2}>
          <Variante rotulo="single">
            <ToggleGroup aria-label="Palavras-chave" options={FILTROS} defaultValue="presentes" />
          </Variante>
          <Variante rotulo="multiple">
            <ToggleGroup type="multiple" aria-label="Palavras-chave" options={FILTROS} defaultValue={['presentes', 'ausentes']} />
          </Variante>
          <Variante rotulo="com ícone">
            <ToggleGroup aria-label="Filtro" options={[{ value: 'filtros', label: 'Filtros', icon: Filter }]} />
          </Variante>
          <Variante rotulo="iconOnly">
            <ToggleGroup type="multiple" aria-label="Formatação" options={FORMATACAO} defaultValue={['negrito']} />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<ToggleGroup size="sm" type="multiple" aria-label="Formatação" options={opcoes} />
<ToggleGroup size="md" type="multiple" aria-label="Formatação" options={opcoes} />
<ToggleGroup size="lg" type="multiple" aria-label="Formatação" options={opcoes} />
`}
        >
          <div className="flex flex-col items-center gap-16">
            {TAMANHOS.map((tamanho) => (
              <div key={tamanho} className="flex flex-wrap items-center justify-center gap-16">
                <ToggleGroup size={tamanho} type="multiple" aria-label={`Formatação, tamanho ${tamanho}`} options={FORMATACAO} defaultValue={['italico']} />
                <ToggleGroup size={tamanho} aria-label={`Palavras-chave, tamanho ${tamanho}`} options={FILTROS} defaultValue="presentes" />
              </div>
            ))}
          </div>
        </Exemplo>
      </Secao>

      <Secao titulo="Estados">
        <Variantes colunas={3}>
          <Variante rotulo="off">
            <ToggleGroup aria-label="Exemplo desligado" options={[FILTROS[0]]} />
          </Variante>
          <Variante rotulo="on">
            <ToggleGroup aria-label="Exemplo ligado" options={[FILTROS[0]]} defaultValue="presentes" />
          </Variante>
          <Variante rotulo="focus-visible">
            <ToggleGroup aria-label="Exemplo com foco" options={[FILTROS[0]]} className="[&>button]:outline-2 [&>button]:outline-offset-2 [&>button]:outline-ds-focus" />
          </Variante>
          <Variante rotulo="item disabled">
            <ToggleGroup aria-label="Exemplo com item desabilitado" options={[FILTROS[0], { ...FILTROS[1], disabled: true }]} />
          </Variante>
          <Variante rotulo="disabled">
            <ToggleGroup aria-label="Exemplo desabilitado" options={FILTROS} disabled />
          </Variante>
          <Variante rotulo="disabled on">
            <ToggleGroup aria-label="Exemplo desabilitado e ligado" options={FILTROS} defaultValue="presentes" disabled />
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          O contêiner tem role group e cada botão informa o estado por aria-pressed. Tab passa por todos os botões, Espaço e Enter
          alternam. Itens desabilitados continuam alcançáveis e são anunciados como indisponíveis.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'options', tipo: 'ToggleGroupOption[]', obrigatoria: true, descricao: 'Itens: value, label e, se quiser, icon, iconOnly e disabled.' },
            { nome: 'type', tipo: "'single' | 'multiple'", padrao: "'single'", descricao: 'Um item ligado por vez, ou vários.' },
            { nome: 'value', tipo: 'string | null (single), string[] (multiple)', descricao: 'Valor controlado.' },
            { nome: 'defaultValue', tipo: 'string | null (single), string[] (multiple)', descricao: 'Valor inicial, não controlado.' },
            { nome: 'onValueChange', tipo: '(value) => void', descricao: 'Recebe o valor no mesmo formato de value. Em single, null quando tudo é desligado.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 32, 40 ou 48px.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o grupo inteiro.' },
            { nome: 'aria-label', tipo: 'string', descricao: 'Nome do grupo para leitores de tela.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'segmented-control',
    titulo: 'Segmented control',
    grupo: 'Componentes',
    secao: 'Ações',
    descricao: 'Escolha única entre poucas opções, com um indicador que desliza até a escolhida.',
    Conteudo: PaginaSegmentedControl,
  },
  {
    slug: 'toggle-group',
    titulo: 'Toggle group',
    grupo: 'Componentes',
    secao: 'Ações',
    descricao: 'Botões que ligam e desligam, um por vez ou vários juntos.',
    Conteudo: PaginaToggleGroup,
  },
]

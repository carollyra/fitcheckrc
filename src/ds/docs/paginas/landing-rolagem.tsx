import { motion, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion'
import { useRef, useState } from 'react'
import { Badge } from '../../components/Badge'
import { TagEtiqueta } from '../../components/TagEtiqueta'
import { PalcoRolagem, type ContextoEtapaPalco, type EtapaPalco } from '../../patterns/PalcoRolagem'
import { limitar, useTrecho } from '../../patterns/rolagem'
import { Codigo, Exemplo, Props, Regras, Secao } from '../blocos'
import type { PaginaDoc } from '../tipos'

const ETAPAS: EtapaPalco[] = [
  { id: 'ler', title: 'Lê a vaga', heading: 'As palavras da vaga, uma a uma', description: 'O Fitcheck separa o que a vaga pede antes de olhar o currículo.' },
  { id: 'comparar', title: 'Compara com você', heading: 'O que já está no seu currículo', description: 'Cada palavra é procurada no seu histórico. Nada é inventado.' },
  { id: 'medir', title: 'Mede a aderência', heading: 'Uma nota para decidir', description: 'A aderência mostra o quanto o currículo fala a língua da vaga.' },
]

const PALAVRAS = ['Figma', 'Design system', 'Métricas', 'Pesquisa', 'Acessibilidade']

/** Tags que acendem conforme a rolagem da etapa: o estado é discreto, a rolagem decide quantas. */
function CenaTags({ t, cheias }: { t: MotionValue<number>; cheias: boolean }) {
  const contar = (v: number) => Math.round(limitar((v - 0.1) / 0.6) * PALAVRAS.length)
  const [lidas, setLidas] = useState(() => contar(t.get()))
  useMotionValueEvent(t, 'change', (v) => setLidas(contar(v)))
  return (
    <div className="flex h-full flex-col justify-center gap-12 p-20">
      <p className="ds-rotulo">
        Palavras da vaga · {lidas}/{PALAVRAS.length}
      </p>
      <div className="flex flex-wrap gap-6">
        {PALAVRAS.map((palavra, ordem) => (
          <TagEtiqueta key={palavra} size="sm" state={ordem >= lidas ? 'apagada' : cheias || ordem % 2 === 0 ? 'acesa' : 'faltando'}>
            {palavra}
          </TagEtiqueta>
        ))}
      </div>
    </div>
  )
}

/** Nota que sobe com a rolagem: o número e a barra derivam do mesmo progresso. */
function CenaNota({ t }: { t: MotionValue<number> }) {
  const cheio = useTrecho(t, 0.1, 0.8)
  const nota = useTransform(cheio, (v) => Math.round(v * 86))
  return (
    <div className="flex h-full flex-col justify-center gap-12 p-20">
      <p className="ds-rotulo">Aderência</p>
      <motion.p className="font-ds-mono text-ds-h3 text-ds-fg tabular-nums">{nota}</motion.p>
      <div className="h-4 overflow-hidden rounded-ds-full bg-ds-bg-muted">
        <motion.div style={{ scaleX: cheio }} className="h-full origin-left bg-ds-espectro" />
      </div>
    </div>
  )
}

function cenaDoExemplo(etapa: EtapaPalco, _indice: number, contexto: ContextoEtapaPalco) {
  if (etapa.id === 'medir') return <CenaNota t={contexto.progress} />
  return <CenaTags t={contexto.progress} cheias={etapa.id === 'ler'} />
}

const CODIGO_BASE = `import { useTransform, type MotionValue } from 'framer-motion'
import { PalcoRolagem, type EtapaPalco } from '@/ds/patterns/PalcoRolagem'
import { useTrecho } from '@/ds/patterns/rolagem'

const etapas: EtapaPalco[] = [
  { id: 'ler', title: 'Lê a vaga', heading: 'As palavras da vaga, uma a uma', description: 'O Fitcheck separa o que a vaga pede.' },
  { id: 'medir', title: 'Mede a aderência', heading: 'Uma nota para decidir', description: 'O quanto o currículo fala a língua da vaga.' },
]

// Cada cena recebe o progresso da própria etapa, de 0 a 1, e deriva tudo dele.
function CenaNota({ t }: { t: MotionValue<number> }) {
  const cheio = useTrecho(t, 0.1, 0.8)
  const nota = useTransform(cheio, (v) => Math.round(v * 86))
  return <motion.p className="font-ds-mono text-ds-h3 tabular-nums">{nota}</motion.p>
}

<PalcoRolagem
  steps={etapas}
  border="espectro"
  renderCard={(etapa, indice, { progress }) => <CenaNota t={progress} />}
/>`

const CODIGO_CONTEINER = `const rolavel = useRef<HTMLDivElement>(null)

// O contêiner precisa de altura definida e de position: relative.
<div ref={rolavel} className="relative h-dvh overflow-y-auto">
  <PalcoRolagem steps={etapas} renderCard={cena} scrollContainer={rolavel} cardHeight={220} stepLength={90} />
</div>`

const CODIGO_AUXILIARES = `import { useProgressoRolagem, useTrecho, usePresenca, trecho, limitar } from '@/ds/patterns/rolagem'

// De 0 a 4 ao longo do trilho, já amortecido por mola (stiffness 80, damping 26, mass 0.6).
const p = useProgressoRolagem({ target: trilho, steps: 4 })

// De 0 a 1 enquanto t vai de 0.2 a 0.5: para opacidade, escala ou deslocamento.
const opacity = useTrecho(t, 0.2, 0.5)

// 1 em cima do índice, caindo até 0 conforme a posição se afasta.
const presenca = usePresenca(posicao, 2)`

function Demonstracao({ border }: { border: 'hairline' | 'espectro' }) {
  const rolavel = useRef<HTMLDivElement>(null)
  return (
    <div
      ref={rolavel}
      tabIndex={0}
      role="region"
      aria-label="Exemplo do palco de rolagem. Role aqui dentro."
      className="ds-foco relative overflow-y-auto overscroll-contain rounded-ds-md"
      style={{ height: 520 }}
    >
      <div className="flex h-200 flex-col items-center justify-center gap-8 text-center">
        <p className="ds-rotulo">Role dentro deste quadro</p>
        <p className="text-ds-subheadline text-ds-fg-muted">O palco prende quando chega ao topo e solta depois da última etapa.</p>
      </div>
      <PalcoRolagem steps={ETAPAS} renderCard={cenaDoExemplo} scrollContainer={rolavel} cardHeight={220} stepLength={90} border={border} label="Etapas do exemplo" />
      <div className="flex h-200 items-center justify-center">
        <Badge variant="neutral" appearance="outline" className="font-ds-mono">
          Fim do trilho
        </Badge>
      </div>
    </div>
  )
}

function PaginaPalcoRolagem() {
  return (
    <>
      <Exemplo
        disposicao="livre"
        className="p-0 md:p-0"
        descricao="O exemplo roda num quadro com rolagem própria. Role para baixo e para cima: o card avança e volta pelo mesmo caminho, e para quando você para. Em telas largas os títulos ficam à esquerda e são clicáveis."
        codigo={CODIGO_BASE}
      >
        <Demonstracao border="espectro" />
      </Exemplo>

      <Secao titulo="Variantes" descricao="O contorno do card pode ser hairline ou em espectro. Use o espectro quando o card mostra o Fitcheck agindo.">
        <Exemplo disposicao="livre" className="p-0 md:p-0" titulo="border hairline">
          <Demonstracao border="hairline" />
        </Exemplo>
      </Secao>

      <Secao
        titulo="Estados"
        descricao="A etapa em foco aparece em cor cheia e as outras apagadas, com a cor interpolada pela distância. A troca de conteúdo do card e da legenda é uma passagem sobreposta. Fora do desktop a coluna de títulos sai e o título da etapa atual aparece acima do card, com um ponto por etapa."
      >
        <Regras
          pode={[
            'Derivar tudo o que se move do progresso recebido pela cena.',
            'Usar estados discretos (tags, controles) decididos por faixas do progresso.',
            'Deixar o card com a mesma altura em todas as etapas.',
          ]}
          naoPode={[
            'Animar por tempo dentro das cenas: o que anda sozinho não volta com a rolagem.',
            'Colocar o palco dentro de um ancestral com overflow hidden: o sticky deixa de prender. Use overflow clip.',
            'Usar mais de um palco na mesma página.',
          ]}
        />
      </Secao>

      <Secao
        titulo="Rolagem própria"
        descricao="Por padrão o palco segue a rolagem da janela e ocupa a altura dela. Para usar dentro de um quadro com rolagem própria, passe a referência do contêiner em scrollContainer e uma altura de card em px."
      >
        <Codigo codigo={CODIGO_CONTEINER} className="overflow-hidden rounded-ds-md border border-ds-border" />
      </Secao>

      <Secao
        titulo="Auxiliares"
        descricao="O arquivo rolagem.ts traz o hook de progresso e as funções que as cenas usam para transformar o progresso em movimento."
      >
        <Codigo codigo={CODIGO_AUXILIARES} className="overflow-hidden rounded-ds-md border border-ds-border" />
      </Secao>

      <Secao titulo="Acessibilidade">
        <p className="max-w-ds-prosa text-ds-subheadline text-ds-fg-secondary">
          Os títulos são botões numa lista, com aria-current na etapa atual, e levam a rolagem até a etapa. As cenas fora de vista saem do teclado e dos leitores de
          tela. Com prefers-reduced-motion não há palco preso: as etapas aparecem empilhadas, cada cena recebe o progresso parado em 1 e static verdadeiro, para
          mostrar o estado final.
        </p>
      </Secao>

      <Secao titulo="Props">
        <Props
          titulo="PalcoRolagem"
          linhas={[
            { nome: 'steps', tipo: 'EtapaPalco[]', obrigatoria: true, descricao: 'Etapas do palco: id, title, heading e description.' },
            {
              nome: 'renderCard',
              tipo: '(step, index, context) => ReactNode',
              obrigatoria: true,
              descricao: 'Conteúdo do card em cada etapa. O contexto traz progress, active, static e goTo.',
            },
            { nome: 'stepLength', tipo: 'number', padrao: '125', descricao: 'Quanto de rolagem cada etapa ocupa, em % da altura da janela.' },
            { nome: 'cardHeight', tipo: 'number | string', padrao: 'clamp(380px, 100svh - 300px, 440px)', descricao: 'Altura do card, igual em todas as etapas.' },
            { nome: 'border', tipo: "'hairline' | 'espectro'", padrao: "'hairline'", descricao: 'Contorno do card.' },
            { nome: 'backdrop', tipo: "'grade' | 'nenhum'", padrao: "'grade'", descricao: 'Grade técnica esmaecida atrás do palco.' },
            { nome: 'scrollContainer', tipo: 'RefObject<HTMLElement>', descricao: 'Contêiner com rolagem própria. Sem ele, vale a rolagem da janela.' },
            { nome: 'offsetTop', tipo: 'number', padrao: '0', descricao: 'Espaço reservado no topo do palco preso, em px, para uma navegação fixa.' },
            { nome: 'label', tipo: 'string', padrao: "'Etapas'", descricao: 'Nome da lista de etapas para leitores de tela.' },
            { nome: 'className', tipo: 'string', descricao: 'Classes extras no contêiner.' },
          ]}
        />
        <Props
          titulo="EtapaPalco"
          linhas={[
            { nome: 'id', tipo: 'string', obrigatoria: true, descricao: 'Identificador estável da etapa.' },
            { nome: 'title', tipo: 'string', obrigatoria: true, descricao: 'Título curto, mostrado na coluna de títulos.' },
            { nome: 'heading', tipo: 'ReactNode', descricao: 'Chamada da legenda, embaixo do card.' },
            { nome: 'description', tipo: 'ReactNode', descricao: 'Texto da legenda.' },
          ]}
        />
        <Props
          titulo="ContextoEtapaPalco"
          linhas={[
            { nome: 'progress', tipo: 'MotionValue<number>', descricao: 'Quanto da própria etapa já foi rolado, de 0 a 1.' },
            { nome: 'active', tipo: 'boolean', descricao: 'A etapa está à vista no card, incluindo as passagens de entrada e de saída.' },
            { nome: 'static', tipo: 'boolean', descricao: 'Versão empilhada (movimento reduzido): o progresso fica parado em 1.' },
            { nome: 'goTo', tipo: '(local: number) => void', descricao: 'Rola até um ponto da própria etapa, de 0 a 1.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'palco-rolagem',
    titulo: 'PalcoRolagem',
    grupo: 'Patterns',
    descricao: 'Palco preso na tela que conta etapas pela rolagem: títulos deslizando à esquerda e um card fixo que troca de conteúdo.',
    Conteudo: PaginaPalcoRolagem,
  },
]

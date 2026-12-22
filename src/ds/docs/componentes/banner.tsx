import { Danger, InfoCircle, ShieldTick, Timer1 } from 'iconsax-react'
import { useState } from 'react'
import { Banner } from '../../components/Banner'
import { Button } from '../../components/Button'
import type { ComponenteDoc } from '../tipos'

const coluna = 'mx-auto flex w-full max-w-[640px] flex-col gap-12'

function ComFechar() {
  const [rodada, setRodada] = useState(0)
  const [fechado, setFechado] = useState(false)
  return (
    <div className={coluna}>
      <Banner
        key={rodada}
        icon={ShieldTick}
        variant="neutral"
        description="Seus dados pessoais foram removidos antes da análise."
        onDismiss={() => setFechado(true)}
      />
      {fechado && (
        <Button
          variant="tertiary"
          size="sm"
          className="self-start"
          onClick={() => {
            setFechado(false)
            setRodada(rodada + 1)
          }}
        >
          Mostrar de novo
        </Button>
      )}
    </div>
  )
}

function ComAcao() {
  const [tentativas, setTentativas] = useState(0)
  return (
    <div className={coluna}>
      <Banner
        variant="danger"
        icon={Danger}
        description="Não conseguimos ler o seu PDF. Tente de novo."
        action={<Banner.Action onClick={() => setTentativas(tentativas + 1)}>Tentar de novo</Banner.Action>}
      />
      <p aria-live="polite" className="text-ds-pequeno text-ds-subtle">
        {tentativas === 0 ? 'Nenhuma tentativa ainda.' : `Tentativas: ${tentativas}`}
      </p>
    </div>
  )
}

export const doc: ComponenteDoc = {
  slug: 'banner',
  titulo: 'Banner',
  descricao: 'Aviso em linha sobre a tela ou a conta, com ação opcional.',
  grupo: 'Componentes',
  status: ['novo', 'teclado', 'leitor-de-tela', 'movimento-reduzido'],
  principal: {
    disposicao: 'livre',
    Preview: () => (
      <div className={coluna}>
        <Banner
          variant="warning"
          icon={Timer1}
          title="Você usou 2 de 3 análises grátis hoje"
          description="No Pro, as análises não têm limite diário."
          action={<Banner.Action href="/conta">Conhecer o Pro</Banner.Action>}
        />
      </div>
    ),
    codigo: `
<Banner
  variant="warning"
  icon={Timer1}
  title="Você usou 2 de 3 análises grátis hoje"
  description="No Pro, as análises não têm limite diário."
  action={<Banner.Action href="/conta">Conhecer o Pro</Banner.Action>}
/>
`,
  },
  Vitrine: () => (
    <div className="w-full max-w-[260px]">
      <Banner size="sm" variant="warning" icon={Timer1} description="Você usou 2 de 3 análises grátis hoje" />
    </div>
  ),
  instalacao: {
    principal: `import { Banner } from '@/ds'`,
    granular: `import { Banner } from '@/ds/components/Banner'`,
  },
  uso: `
import { Banner } from '@/ds'

export function AvisoDeLimite() {
  return (
    <Banner
      variant="warning"
      title="Você usou 2 de 3 análises grátis hoje"
      action={<Banner.Action href="/conta">Conhecer o Pro</Banner.Action>}
    />
  )
}
`,
  quandoUsar: [
    'Para um recado sobre a tela ou a conta que fica visível enquanto vale: limite do plano, prazo, privacidade.',
    'Para um erro que impede a tarefa e tem saída: o PDF que não pôde ser lido.',
    'Para oferecer uma ação ligada ao recado, como tentar de novo ou conhecer o plano.',
  ],
  quandoNaoUsar: [
    'Para confirmar algo que a pessoa acabou de fazer: use Toast.',
    'Para o erro de um campo específico: use a mensagem de erro do próprio campo.',
    'Para uma decisão que bloqueia a tela: use Modal.',
    'Para um status de uma ou duas palavras: use Badge.',
  ],
  exemplos: [
    {
      titulo: 'Variantes',
      descricao: 'Informativo, alerta, erro e neutro. Fundo suave, borda de 1px e raio de 14px.',
      disposicao: 'livre',
      codigo: `
<Banner variant="info" description="Seus dados pessoais foram removidos antes da análise." />
<Banner variant="warning" description="Você usou 2 de 3 análises grátis hoje" />
<Banner variant="danger" description="Não conseguimos ler o seu PDF. Tente de novo." />
<Banner variant="neutral" description="Sua análise expira em 7 dias no plano grátis" />
`,
      Preview: () => (
        <div className={coluna}>
          <Banner variant="info" description="Seus dados pessoais foram removidos antes da análise." />
          <Banner variant="warning" description="Você usou 2 de 3 análises grátis hoje" />
          <Banner variant="danger" description="Não conseguimos ler o seu PDF. Tente de novo." />
          <Banner variant="neutral" description="Sua análise expira em 7 dias no plano grátis" />
        </div>
      ),
    },
    {
      titulo: 'Com ícone',
      descricao: 'O ícone é opcional e decorativo. Escolha um que reforce o assunto do recado.',
      disposicao: 'livre',
      codigo: `
<Banner variant="info" icon={ShieldTick} description="Seus dados pessoais foram removidos antes da análise." />
<Banner variant="warning" icon={Timer1} description="Você usou 2 de 3 análises grátis hoje" />
<Banner variant="danger" icon={Danger} description="Não conseguimos ler o seu PDF. Tente de novo." />
<Banner variant="neutral" icon={InfoCircle} description="Sua análise expira em 7 dias no plano grátis" />
`,
      Preview: () => (
        <div className={coluna}>
          <Banner variant="info" icon={ShieldTick} description="Seus dados pessoais foram removidos antes da análise." />
          <Banner variant="warning" icon={Timer1} description="Você usou 2 de 3 análises grátis hoje" />
          <Banner variant="danger" icon={Danger} description="Não conseguimos ler o seu PDF. Tente de novo." />
          <Banner variant="neutral" icon={InfoCircle} description="Sua análise expira em 7 dias no plano grátis" />
        </div>
      ),
    },
    {
      titulo: 'Com ação',
      descricao: 'Banner.Action pega a cor da variante. Sem href, é um botão.',
      disposicao: 'livre',
      codigo: `
<Banner
  variant="danger"
  icon={Danger}
  description="Não conseguimos ler o seu PDF. Tente de novo."
  action={<Banner.Action onClick={tentarDeNovo}>Tentar de novo</Banner.Action>}
/>
`,
      Preview: ComAcao,
    },
    {
      titulo: 'Com várias ações',
      descricao: 'A primeira é a principal. As outras entram com emphasis="secondary", só no contorno.',
      disposicao: 'livre',
      codigo: `
<Banner
  variant="neutral"
  icon={Timer1}
  title="Sua análise expira em 7 dias no plano grátis"
  description="Baixe o currículo ajustado ou guarde a análise na sua conta."
  action={
    <>
      <Banner.Action href="/conta">Conhecer o Pro</Banner.Action>
      <Banner.Action emphasis="secondary" href="/historico">Ver histórico</Banner.Action>
    </>
  }
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Banner
            variant="neutral"
            icon={Timer1}
            title="Sua análise expira em 7 dias no plano grátis"
            description="Baixe o currículo ajustado ou guarde a análise na sua conta."
            action={
              <>
                <Banner.Action href="/conta">Conhecer o Pro</Banner.Action>
                <Banner.Action emphasis="secondary" href="/historico">
                  Ver histórico
                </Banner.Action>
              </>
            }
          />
        </div>
      ),
    },
    {
      titulo: 'Com ação em link',
      descricao: 'Com href, a ação é um link de verdade. Com target="_blank", entram o rel de segurança, o ícone e o aviso de nova aba.',
      disposicao: 'livre',
      codigo: `
<Banner
  variant="info"
  icon={ShieldTick}
  description="Seus dados pessoais foram removidos antes da análise."
  action={<Banner.Action href="/conta" appearance="link">Ver o que foi removido</Banner.Action>}
/>
<Banner
  variant="warning"
  icon={Timer1}
  description="Você usou 2 de 3 análises grátis hoje"
  action={
    <Banner.Action href="https://www.linkedin.com/jobs" target="_blank">
      Abrir a vaga
    </Banner.Action>
  }
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Banner
            variant="info"
            icon={ShieldTick}
            description="Seus dados pessoais foram removidos antes da análise."
            action={
              <Banner.Action href="/conta" appearance="link">
                Ver o que foi removido
              </Banner.Action>
            }
          />
          <Banner
            variant="warning"
            icon={Timer1}
            description="Você usou 2 de 3 análises grátis hoje"
            action={
              <Banner.Action href="https://www.linkedin.com/jobs" target="_blank">
                Abrir a vaga
              </Banner.Action>
            }
          />
        </div>
      ),
    },
    {
      titulo: 'Tamanho compacto',
      descricao: 'No sm, a ação vira um link no fim do texto. Com appearance="button", ela continua sendo um botão, à direita.',
      disposicao: 'livre',
      codigo: `
{/* Com link inline */}
<Banner
  size="sm"
  variant="warning"
  icon={Timer1}
  description="Você usou 2 de 3 análises grátis hoje."
  action={<Banner.Action href="/conta">Conhecer o Pro</Banner.Action>}
/>

{/* Com CTA */}
<Banner
  size="sm"
  variant="danger"
  icon={Danger}
  description="Não conseguimos ler o seu PDF. Tente de novo."
  action={<Banner.Action appearance="button" onClick={tentarDeNovo}>Tentar de novo</Banner.Action>}
/>

{/* Sem ação */}
<Banner size="sm" variant="info" icon={ShieldTick} description="Seus dados pessoais foram removidos antes da análise." />
`,
      Preview: () => (
        <div className={coluna}>
          <Banner
            size="sm"
            variant="warning"
            icon={Timer1}
            description="Você usou 2 de 3 análises grátis hoje."
            action={<Banner.Action href="/conta">Conhecer o Pro</Banner.Action>}
          />
          <Banner
            size="sm"
            variant="danger"
            icon={Danger}
            description="Não conseguimos ler o seu PDF. Tente de novo."
            action={<Banner.Action appearance="button">Tentar de novo</Banner.Action>}
          />
          <Banner size="sm" variant="info" icon={ShieldTick} description="Seus dados pessoais foram removidos antes da análise." />
        </div>
      ),
    },
    {
      titulo: 'Com fechar',
      descricao: 'Com onDismiss, aparece o botão de fechar. O banner sai com um fade curto e só então chama a função.',
      disposicao: 'livre',
      codigo: `
<Banner
  variant="neutral"
  icon={ShieldTick}
  description="Seus dados pessoais foram removidos antes da análise."
  onDismiss={() => lembrarQueFechou()}
/>
`,
      Preview: ComFechar,
    },
    {
      titulo: 'Conteúdo customizado',
      descricao: 'description aceita qualquer conteúdo: ênfase, lista, link.',
      disposicao: 'livre',
      codigo: `
<Banner
  variant="info"
  icon={ShieldTick}
  title="Seus dados pessoais foram removidos antes da análise."
  description={
    <ul className="list-disc pl-20">
      <li>Nome completo e foto</li>
      <li>E-mail e telefone</li>
      <li>Endereço</li>
    </ul>
  }
/>
`,
      Preview: () => (
        <div className={coluna}>
          <Banner
            variant="info"
            icon={ShieldTick}
            title="Seus dados pessoais foram removidos antes da análise."
            description={
              <ul className="list-disc pl-20">
                <li>Nome completo e foto</li>
                <li>E-mail e telefone</li>
                <li>Endereço</li>
              </ul>
            }
          />
        </div>
      ),
    },
  ],
  diretrizes: [
    {
      titulo: 'Diga o que aconteceu e o que fazer',
      texto: 'Uma frase para o fato, outra para a saída: "Não conseguimos ler o seu PDF. Tente de novo." Sem culpa e sem jargão.',
    },
    {
      titulo: 'Escolha da variante',
      lista: [
        'Informativo: contexto que ajuda, sem urgência.',
        'Alerta: algo está perto de acabar ou pede atenção antes de seguir.',
        'Erro: a tarefa não pôde ser concluída.',
        'Neutro: lembrete de baixa prioridade, que não deve competir com o conteúdo.',
      ],
    },
    {
      titulo: 'Um banner por assunto',
      texto: 'Dois avisos empilhados dividem a atenção. Se houver mais de um recado, mostre o mais urgente e deixe o outro para depois.',
    },
    {
      titulo: 'Quando deixar fechar',
      texto: 'Recados informativos e neutros podem ser fechados. Um erro que impede a tarefa fica na tela até ser resolvido.',
    },
  ],
  acessibilidade: [
    {
      titulo: 'Região viva',
      texto: 'Erro e alerta usam role="alert" e interrompem o leitor de tela. Informativo e neutro usam role="status" e esperam a vez. A prop role troca esse comportamento quando o aviso já nasce com a página e não precisa ser anunciado.',
    },
    {
      titulo: 'Rótulo do botão de fechar',
      texto: 'O botão de fechar tem o nome "Fechar aviso". Troque com dismissLabel quando houver mais de um banner na tela, para dizer qual está sendo fechado.',
    },
    {
      titulo: 'Foco depois de fechar',
      texto: 'Ao fechar, o banner sai da página e o foco fica sem lugar. Em onDismiss, leve o foco para o próximo ponto útil da tela, como o título da seção.',
    },
    {
      titulo: 'Link externo',
      texto: 'A ação com target="_blank" avisa "abre em nova aba" para leitores de tela e mostra o ícone para quem enxerga.',
    },
    {
      titulo: 'Teclado',
      tabela: {
        colunas: ['Tecla', 'Efeito'],
        linhas: [
          ['Tab', 'Passa pelas ações e pelo botão de fechar, nessa ordem.'],
          ['Enter', 'Ativa a ação, segue o link ou fecha o banner.'],
          ['Espaço', 'Ativa a ação em botão ou fecha o banner.'],
        ],
      },
    },
    {
      titulo: 'Movimento',
      texto: 'A saída desliza 6px e encolhe um pouco. Com a preferência por menos movimento, fica só o fade.',
    },
  ],
  api: [
    {
      nome: 'Banner',
      props: [
        { nome: 'variant', tipo: "'info' | 'warning' | 'danger' | 'neutral'", padrao: "'info'", descricao: 'Informativo, alerta, erro ou neutro.' },
        { nome: 'size', tipo: "'base' | 'sm'", padrao: "'base'", descricao: 'sm é a faixa compacta, com título e descrição na mesma linha.' },
        { nome: 'icon', tipo: 'Icon', descricao: 'Ícone iconsax decorativo antes do texto.' },
        { nome: 'title', tipo: 'ReactNode', descricao: 'Título em destaque.' },
        { nome: 'description', tipo: 'ReactNode', descricao: 'Texto do aviso. Aceita conteúdo customizado.' },
        { nome: 'action', tipo: 'ReactNode', descricao: 'Uma ou mais Banner.Action.' },
        { nome: 'onDismiss', tipo: '() => void', descricao: 'Mostra o botão de fechar. É chamada depois da saída.' },
        { nome: 'dismissLabel', tipo: 'string', padrao: "'Fechar aviso'", descricao: 'Nome acessível do botão de fechar.' },
        { nome: 'open', tipo: 'boolean', descricao: 'Controla a visibilidade por fora. Com ela, onDismiss é chamada no clique.' },
        { nome: 'role', tipo: "'alert' | 'status' | 'region' | 'none'", descricao: 'Troca o papel padrão da variante.' },
        { nome: 'children', tipo: 'ReactNode', descricao: 'Conteúdo extra embaixo da descrição.' },
        { nome: 'className', tipo: 'string', descricao: 'Classes do contêiner.' },
      ],
    },
    {
      nome: 'Banner.Action',
      descricao: 'Ação do aviso. Adapta a cor à variante e o formato ao tamanho do banner.',
      props: [
        { nome: 'href', tipo: 'string', descricao: 'Renderiza um link. Sem ela, um botão.' },
        { nome: 'target', tipo: 'string', descricao: 'Com _blank, entram o rel de segurança, o ícone e o aviso de nova aba.' },
        { nome: 'onClick', tipo: 'MouseEventHandler', descricao: 'Chamada ao ativar a ação.' },
        { nome: 'emphasis', tipo: "'primary' | 'secondary'", padrao: "'primary'", descricao: 'Cheia na cor da variante ou só contorno.' },
        { nome: 'appearance', tipo: "'auto' | 'button' | 'link'", padrao: "'auto'", descricao: 'auto: botão no base e link no fim do texto no sm.' },
        { nome: 'children', tipo: 'ReactNode', obrigatoria: true, descricao: 'Texto da ação.' },
      ],
    },
  ],
}

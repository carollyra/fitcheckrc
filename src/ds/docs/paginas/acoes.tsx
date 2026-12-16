import { Add, ArrowRight, DocumentDownload, Edit2, Trash } from 'iconsax-react'
import { useState } from 'react'
import { Button, type ButtonSize, type ButtonVariant } from '../../components/Button'
import { Exemplo, Props, Secao, Variante, Variantes } from '../blocos'
import type { PaginaDoc } from '../tipos'

const VARIANTES: ButtonVariant[] = ['primary', 'secondary', 'tertiary', 'ghost', 'destructive', 'link', 'accent']
const TAMANHOS: ButtonSize[] = ['sm', 'md', 'lg']

function PaginaButton() {
  const [carregando, setCarregando] = useState(false)
  const simular = () => {
    setCarregando(true)
    window.setTimeout(() => setCarregando(false), 1600)
  }

  return (
    <>
      <Exemplo
        codigo={`
import { Button } from '@/ds/components/Button'

<Button rightIcon={ArrowRight}>Analisar currículo</Button>
<Button variant="tertiary">Ver exemplo</Button>
`}
      >
        <Button rightIcon={ArrowRight} loading={carregando} onClick={simular}>
          Analisar currículo
        </Button>
        <Button variant="tertiary">Ver exemplo</Button>
      </Exemplo>

      <Secao titulo="Variantes" descricao="Uma ação principal por tela. A variante accent usa o acento linha e fica reservada ao CTA mais importante da página.">
        <Variantes colunas={4}>
          {VARIANTES.map((variante) => (
            <Variante key={variante} rotulo={variante}>
              <Button variant={variante}>Ajustar</Button>
            </Variante>
          ))}
        </Variantes>
      </Secao>

      <Secao titulo="Tamanhos">
        <Exemplo
          codigo={`
<Button size="sm">Pequeno</Button>
<Button size="md">Médio</Button>
<Button size="lg">Grande</Button>
`}
        >
          {TAMANHOS.map((tamanho) => (
            <Button key={tamanho} size={tamanho}>
              {{ sm: 'Pequeno', md: 'Médio', lg: 'Grande' }[tamanho]}
            </Button>
          ))}
        </Exemplo>
      </Secao>

      <Secao titulo="Com ícone" descricao="O ícone da direita desliza 2px no hover. No botão só de ícone, o aria-label é obrigatório.">
        <Exemplo
          codigo={`
<Button leftIcon={DocumentDownload} variant="secondary">Baixar PDF</Button>
<Button rightIcon={ArrowRight}>Continuar</Button>
<Button iconOnly={Edit2} variant="tertiary" aria-label="Editar" />
`}
        >
          <Button leftIcon={DocumentDownload} variant="secondary">
            Baixar PDF
          </Button>
          <Button rightIcon={ArrowRight}>Continuar</Button>
          <Button iconOnly={Edit2} variant="tertiary" aria-label="Editar" />
          <Button iconOnly={Add} aria-label="Adicionar" size="sm" />
          <Button iconOnly={Trash} variant="ghost" aria-label="Excluir" size="lg" />
        </Exemplo>
      </Secao>

      <Secao titulo="Estados" descricao="Hover, pressionado e foco aparecem ao interagir. Desabilitado e carregando continuam alcançáveis pelo teclado.">
        <Variantes colunas={4}>
          <Variante rotulo="default">
            <Button>Ajustar</Button>
          </Variante>
          <Variante rotulo="hover">
            <Button className="bg-ds-brand-hover">Ajustar</Button>
          </Variante>
          <Variante rotulo="pressed">
            <Button className="scale-97 bg-ds-brand-pressed">Ajustar</Button>
          </Variante>
          <Variante rotulo="focus-visible">
            <Button className="outline-2 outline-offset-2 outline-ds-focus">Ajustar</Button>
          </Variante>
          <Variante rotulo="disabled">
            <Button disabled>Ajustar</Button>
          </Variante>
          <Variante rotulo="loading">
            <Button loading>Ajustar</Button>
          </Variante>
          <Variante rotulo="tertiary disabled">
            <Button variant="tertiary" disabled>
              Ajustar
            </Button>
          </Variante>
          <Variante rotulo="fullWidth">
            <Button fullWidth variant="secondary">
              Ajustar
            </Button>
          </Variante>
        </Variantes>
      </Secao>

      <Secao titulo="Props">
        <Props
          linhas={[
            { nome: 'variant', tipo: "'primary' | 'secondary' | 'tertiary' | 'ghost' | 'destructive' | 'link' | 'accent'", padrao: "'primary'", descricao: 'Peso visual da ação.' },
            { nome: 'size', tipo: "'sm' | 'md' | 'lg'", padrao: "'md'", descricao: 'Altura de 32, 40 ou 48px.' },
            { nome: 'leftIcon', tipo: 'Icon', descricao: 'Ícone iconsax antes do texto.' },
            { nome: 'rightIcon', tipo: 'Icon', descricao: 'Ícone iconsax depois do texto.' },
            { nome: 'iconOnly', tipo: 'Icon', descricao: 'Botão quadrado só com o ícone. Exige aria-label.' },
            { nome: 'loading', tipo: 'boolean', padrao: 'false', descricao: 'Troca o conteúdo pelo indicador, sem mudar a largura.' },
            { nome: 'disabled', tipo: 'boolean', padrao: 'false', descricao: 'Bloqueia o clique e marca aria-disabled.' },
            { nome: 'fullWidth', tipo: 'boolean', padrao: 'false', descricao: 'Ocupa a largura do contêiner.' },
            { nome: '...button', tipo: 'ButtonHTMLAttributes', descricao: 'Aceita os atributos nativos de button.' },
          ]}
        />
      </Secao>
    </>
  )
}

export const paginas: PaginaDoc[] = [
  {
    slug: 'button',
    titulo: 'Button',
    grupo: 'Componentes',
    secao: 'Ações',
    descricao: 'Dispara uma ação. Afunda de leve ao ser pressionado e volta com mola.',
    Conteudo: PaginaButton,
  },
]

import { RodaCartoes, type RodaItem } from '../../ds/patterns/RodaCartoes'

const foto = (nome: string) => `/avatares/${nome}.webp`

/* Papel, vinho e tinta se alternam pela roda: nunca duas superfícies escuras iguais lado a lado. */
const itens: RodaItem[] = [
  { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: foto('julia') },
  { kind: 'nota', color: 'vinho', score: 74, caption: 'antes do ajuste' },
  { kind: 'vaga', color: 'tinta', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'curriculo', name: 'Lucas Melo', role: 'Transição para Produto', photo: foto('lucas') },
  { kind: 'nota', color: 'tinta', score: 92, caption: 'Product Designer · v3' },
  { kind: 'vaga', color: 'vinho', title: 'Customer Success', tags: ['Atendimento', 'CRM', 'Retenção'] },
  { kind: 'curriculo', name: 'Pedro Lima', role: 'Dev Front-end', photo: foto('pedro') },
  { kind: 'nota', color: 'vinho', score: 88, caption: 'Customer Success · v1' },
  { kind: 'vaga', color: 'tinta', title: 'Analista de Dados · Jr', tags: ['SQL', 'Python', 'Dashboards'] },
  { kind: 'curriculo', name: 'Marina Alves', role: 'Product Designer', photo: foto('marina') },
  { kind: 'nota', color: 'tinta', score: 86, caption: 'Analista de Dados · v2' },
  { kind: 'vaga', color: 'vinho', title: 'Desenvolvedor · Pleno', tags: ['React', 'Testes', 'APIs'] },
]

export function Roda() {
  return (
    <RodaCartoes
      id="lingua-da-vaga"
      title={
        <>
          Cada vaga fala uma língua.
          <br />
          <span className="ds-destaque">Seu currículo precisa falar a mesma.</span>
        </>
      }
      description="A triagem procura palavras, resultados e contexto. O Fitcheck mostra o que falta e ajusta com o que você já viveu."
      items={itens}
    />
  )
}

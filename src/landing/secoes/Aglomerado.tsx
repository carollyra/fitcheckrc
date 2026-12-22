import { Aglomerado3D, type AglomeradoItem } from '../../ds/patterns/Aglomerado3D'

const foto = (nome: string) => `/avatares/${nome}.webp`

/*
 * A ordem segue os lugares do aglomerado: primeiro a camada da frente, depois a do meio e a do fundo.
 * Papel, vinho e tinta se alternam para duas superfícies escuras iguais nunca ficarem lado a lado.
 */
const itens: AglomeradoItem[] = [
  { kind: 'vaga', color: 'vinho', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'nota', color: 'tinta', score: 92, caption: 'Product Designer · v3' },
  { kind: 'curriculo', name: 'Júlia Ramos', role: 'UX Designer', photo: foto('julia') },
  { kind: 'vaga', color: 'tinta', title: 'Analista de Dados · Jr', tags: ['SQL', 'Python', 'Dashboards'] },
  { kind: 'nota', color: 'papel', score: 86, caption: 'Analista de Dados · v2' },
  { kind: 'curriculo', name: 'Lucas Melo', role: 'Transição para Produto', photo: foto('lucas') },
  { kind: 'nota', color: 'vinho', score: 88, caption: 'Customer Success · v1' },
  { kind: 'curriculo', name: 'Marina Alves', role: 'Product Designer', photo: foto('marina') },
  { kind: 'vaga', color: 'papel', title: 'UX Writer · Júnior', tags: ['Conteúdo', 'Testes'] },
  { kind: 'nota', color: 'tinta', score: 74, caption: 'antes do ajuste' },
  { kind: 'vaga', color: 'tinta', title: 'Customer Success', tags: ['Atendimento', 'CRM', 'Retenção'] },
  { kind: 'curriculo', name: 'Pedro Lima', role: 'Dev Front-end', photo: foto('pedro') },
  { kind: 'vaga', color: 'vinho', title: 'Desenvolvedor · Pleno', tags: ['React', 'Testes', 'APIs'] },
  { kind: 'nota', color: 'papel', score: 90, caption: 'Desenvolvedor · v2' },
  { kind: 'vaga', color: 'papel', title: 'Analista de Marketing', tags: ['SEO', 'Campanhas'] },
  { kind: 'nota', color: 'vinho', score: 81, caption: 'UX Writer · v1' },
  { kind: 'curriculo', name: 'Camila Souza', role: 'Analista de Dados', photo: foto('camila') },
  { kind: 'vaga', color: 'vinho', title: 'Gerente de Projetos', tags: ['Scrum', 'Prazos'] },
  { kind: 'curriculo', name: 'Rafael Costa', role: 'Customer Success', photo: foto('rafael') },
  { kind: 'vaga', color: 'tinta', title: 'Product Manager · Sênior', tags: ['Roadmap', 'Dados'] },
  { kind: 'nota', color: 'tinta', score: 79, caption: 'Gerente de Projetos · v1' },
]

export function Aglomerado() {
  return (
    <Aglomerado3D
      id="lingua-da-vaga"
      title={
        <>
          Cada vaga fala
          <br />
          uma língua.
        </>
      }
      description="A triagem procura palavras, resultados e contexto. O Fitcheck mostra o que falta e ajusta com o que você já viveu."
      items={itens}
    />
  )
}

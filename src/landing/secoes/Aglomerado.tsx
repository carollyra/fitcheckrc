import { Aglomerado3D, type AglomeradoItem } from '../../ds/patterns/Aglomerado3D'

const foto = (nome: string) => `/avatares/${nome}.webp`

/*
 * A ordem segue os lugares do aglomerado: primeiro a camada da frente, depois a do meio e a do fundo.
 * Quatro tons de uma família só: cerca de 40% branco, 25% rosé, 20% vinho e 15% vinho escuro, sem dois escuros lado a lado.
 */
const itens: AglomeradoItem[] = [
  { kind: 'curriculo', color: 'branco', name: 'Júlia Ramos', role: 'UX Designer', photo: foto('julia') },
  { kind: 'nota', color: 'branco', score: 92, caption: 'Product Designer · v3' },
  { kind: 'vaga', color: 'vinho', title: 'Product Designer · Pleno', tags: ['Figma', 'Pesquisa', 'Métricas'] },
  { kind: 'vaga', color: 'vinho-escuro', title: 'Analista de Dados · Jr', tags: ['SQL', 'Python', 'Dashboards'] },
  { kind: 'nota', color: 'vinho-escuro', score: 88, caption: 'Customer Success · v1' },
  { kind: 'curriculo', color: 'branco', name: 'Lucas Melo', role: 'Transição para Produto', photo: foto('lucas') },
  { kind: 'nota', color: 'rose', score: 86, caption: 'Analista de Dados · v2' },
  { kind: 'curriculo', color: 'branco', name: 'Marina Alves', role: 'Product Designer', photo: foto('marina') },
  { kind: 'vaga', color: 'rose', title: 'UX Writer · Júnior', tags: ['Conteúdo', 'Testes'] },
  { kind: 'nota', color: 'branco', score: 90, caption: 'Desenvolvedor · v2' },
  { kind: 'vaga', color: 'rose', title: 'Customer Success', tags: ['Atendimento', 'CRM', 'Retenção'] },
  { kind: 'curriculo', color: 'branco', name: 'Pedro Lima', role: 'Dev Front-end', photo: foto('pedro') },
  { kind: 'vaga', color: 'rose', title: 'Analista de Marketing', tags: ['SEO', 'Campanhas'] },
  { kind: 'vaga', color: 'vinho', title: 'Desenvolvedor · Pleno', tags: ['React', 'Testes', 'APIs'] },
  { kind: 'nota', color: 'vinho', score: 81, caption: 'UX Writer · v1' },
  { kind: 'vaga', color: 'vinho-escuro', title: 'Product Manager · Sênior', tags: ['Roadmap', 'Dados'] },
  { kind: 'nota', color: 'vinho', score: 79, caption: 'Gerente de Projetos · v1' },
  { kind: 'nota', color: 'rose', score: 74, caption: 'antes do ajuste' },
  { kind: 'curriculo', color: 'branco', name: 'Rafael Costa', role: 'Customer Success', photo: foto('rafael') },
  { kind: 'vaga', color: 'branco', title: 'Gerente de Projetos', tags: ['Scrum', 'Prazos'] },
  { kind: 'curriculo', color: 'branco', name: 'Camila Souza', role: 'Analista de Dados', photo: foto('camila') },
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

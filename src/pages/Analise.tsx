import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaAnalise } from '../screens/TelaAnalise'

export function Analise() {
  useDocumentTitle('Resultado da análise · Fitcheck')
  return <TelaAnalise className="min-h-dvh" />
}

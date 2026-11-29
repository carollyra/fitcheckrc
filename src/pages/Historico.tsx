import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaHistorico } from '../screens/TelaHistorico'

export function Historico() {
  useDocumentTitle('Suas análises · Fitcheck')
  return <TelaHistorico className="min-h-dvh" />
}

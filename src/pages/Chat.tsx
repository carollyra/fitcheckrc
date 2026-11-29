import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { TelaChat } from '../screens/TelaChat'

export function Chat() {
  useDocumentTitle('Editar currículo · Fitcheck')
  return <TelaChat className="h-dvh" />
}

import { analisesSalvas, criteriosDa } from '../data/historico'
import { useAuth } from './useAuth'

/** Busca a análise nas da conta e, se não achar, nas de exemplo. */
export function useAnaliseSalva(id: string | undefined) {
  const { usuario } = useAuth()
  if (!id) return undefined
  const salva = usuario?.analises.find((a) => a.id === id) ?? analisesSalvas.find((a) => a.id === id)
  return salva && { id: salva.id, cargo: salva.cargo, empresa: salva.empresa, nota: salva.nota, criterios: criteriosDa(salva) }
}

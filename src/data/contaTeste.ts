import type { Usuario } from '../state/auth-context'
import { curriculoBase } from './curriculo'

/**
 * Cliente fictício para testar o app logado. Ainda não há servidor: o login
 * por e-mail e senha só aceita esta conta.
 */
const contaTeste = {
  email: 'cliente@fitcheck.test',
  senha: 'fitcheck123',
  usuario: { provedor: 'email', email: 'cliente@fitcheck.test', nome: curriculoBase.nome } satisfies Usuario,
}

/** Devolve o usuário quando e-mail e senha conferem; senão, `null`. */
export function verificarCredenciais(email: string, senha: string): Usuario | null {
  const confere = email.trim().toLowerCase() === contaTeste.email && senha === contaTeste.senha
  return confere ? contaTeste.usuario : null
}

import type { NovoUsuario } from '../state/auth-context'
import { curriculoBase } from './curriculo'
import { analisesSalvas } from './historico'

/** Perfil usado nos logins simulados com Google, Apple e LinkedIn (conta nova, sem análises). */
export const perfilSimulado = { nome: curriculoBase.nome, email: 'ana@email.com' }

/**
 * Cliente fictício para testar o app logado, já com análises no histórico.
 * Ainda não há servidor: o login por e-mail e senha só aceita esta conta.
 */
const contaTeste = {
  email: 'cliente@fitcheck.test',
  senha: 'fitcheck123',
  usuario: {
    provedor: 'email',
    email: 'cliente@fitcheck.test',
    nome: curriculoBase.nome,
    analises: analisesSalvas,
  } satisfies NovoUsuario,
}

/** Devolve o usuário quando e-mail e senha conferem; senão, `null`. */
export function verificarCredenciais(email: string, senha: string): NovoUsuario | null {
  const confere = email.trim().toLowerCase() === contaTeste.email && senha === contaTeste.senha
  return confere ? contaTeste.usuario : null
}

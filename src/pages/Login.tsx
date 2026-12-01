import { useRef, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import logoApple from '../assets/logos/apple.svg'
import logoGoogle from '../assets/logos/google.svg'
import logoLinkedin from '../assets/logos/linkedin.svg'
import { BotaoSocial } from '../components/login/BotaoSocial'
import { PainelLogin } from '../components/login/PainelLogin'
import { Logo } from '../components/Logo'
import { Button } from '../components/ui/Button'
import { perfilSimulado, verificarCredenciais } from '../data/contaTeste'
import { CampoTexto } from '../components/ui/CampoTexto'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import type { NovoUsuario, Provedor } from '../state/auth-context'
import type { EstadoNavegacao } from '../state/navegacao'
import { useAuth } from '../state/useAuth'

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const sociais: Array<{ provedor: Exclude<Provedor, 'email'>; nome: string; logo: string }> = [
  { provedor: 'google', nome: 'Google', logo: logoGoogle },
  { provedor: 'apple', nome: 'Apple', logo: logoApple },
  { provedor: 'linkedin', nome: 'LinkedIn', logo: logoLinkedin },
]

export function Login() {
  useDocumentTitle('Entrar · Fitcheck')
  const navigate = useNavigate()
  const { entrar, atualizar } = useAuth()
  const location = useLocation()
  const assinarDepois = (location.state as EstadoNavegacao)?.depois === 'assinar-pro'
  const emailRef = useRef<HTMLInputElement>(null)
  const senhaRef = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erroEmail, setErroEmail] = useState('')
  const [erroSenha, setErroSenha] = useState('')

  // O acesso ainda é simulado: guarda a sessão e segue para o chat.
  const concluir = (usuario: NovoUsuario) => {
    entrar(usuario)
    // Veio do "Assinar o Pro" da Home: sem o modal de assinatura, o plano vira Pro e abre a conta.
    if (assinarDepois) {
      atualizar({ plano: 'pro', proDesde: new Date().toISOString() })
      navigate('/conta', { replace: true })
      return
    }
    navigate('/chat')
  }

  const enviar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const valor = email.trim()
    const problemaEmail = !valor ? 'Digite seu e-mail.' : !EMAIL_VALIDO.test(valor) ? 'Esse e-mail não parece válido.' : ''
    const problemaSenha = senha ? '' : 'Digite sua senha.'
    setErroEmail(problemaEmail)
    setErroSenha(problemaSenha)
    if (problemaEmail || problemaSenha) {
      ;(problemaEmail ? emailRef : senhaRef).current?.focus()
      return
    }

    const usuario = verificarCredenciais(valor, senha)
    if (!usuario) {
      setErroSenha('E-mail ou senha incorretos.')
      senhaRef.current?.select()
      return
    }
    concluir(usuario)
  }

  return (
    <div className="flex min-h-dvh bg-neutral-0 lg:p-16">
      <PainelLogin className="hidden lg:flex" />

      <main className="flex flex-1 flex-col lg:min-w-coluna-login">
        <div className="px-20 pt-24 lg:hidden">
          <Link
            to="/"
            aria-label="Fitcheck, página inicial"
            className="inline-flex rounded-xs focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-400"
          >
            <Logo />
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-20 py-40 lg:py-0 lg:pb-64">
          <div className="flex w-full max-w-formulario flex-col gap-24">
            <div className="flex flex-col gap-8">
              <h1 className="font-display text-title text-neutral-900">Entre na sua conta</h1>
              <p className="text-body-sm text-neutral-500">Seus currículos e análises ficam salvos.</p>
            </div>

            <div className="grid grid-cols-3 gap-12">
              {sociais.map(({ provedor, nome, logo }) => (
                <BotaoSocial key={provedor} nome={nome} logo={logo} onClick={() => concluir({ provedor, ...perfilSimulado })} />
              ))}
            </div>

            <div className="flex items-center gap-12" role="separator" aria-label="ou">
              <span aria-hidden="true" className="h-px flex-1 bg-neutral-100" />
              <span aria-hidden="true" className="text-caption text-neutral-400">
                ou
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-neutral-100" />
            </div>

            <form noValidate onSubmit={enviar} className="flex flex-col gap-24">
              <CampoTexto
                ref={emailRef}
                rotulo="E-mail"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                placeholder="seu@email.com"
                value={email}
                erro={erroEmail}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (erroEmail) setErroEmail('')
                }}
              />
              <CampoTexto
                ref={senhaRef}
                rotulo="Senha"
                type="password"
                name="senha"
                autoComplete="current-password"
                placeholder="Sua senha"
                value={senha}
                erro={erroSenha}
                onChange={(event) => {
                  setSenha(event.target.value)
                  if (erroSenha) setErroSenha('')
                }}
              />
              <Button type="submit" fullWidth>
                Entrar
              </Button>
            </form>
          </div>
        </div>
      </main>
    </div>
  )
}

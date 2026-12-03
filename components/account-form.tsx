'use client'
import { useState, type FormEvent } from 'react'
import { authClient } from '@/lib/auth-client'
export function AccountForm() {
  const [register, setRegister] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [sentTo, setSentTo] = useState('')
  const [unverified, setUnverified] = useState('')

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (pending) return
    const data = new FormData(e.currentTarget)
    const val = (k: string) => String(data.get(k) ?? '')
    const email = val('email').trim()
    setPending(true)
    setError('')
    setUnverified('')
    try {
      if (register) {
        const result = await authClient.signUp.email({ email, password: val('password'), name: val('name').trim(), phone: val('phone').trim(), callbackURL: '/cliente' })
        if (result.error) throw new Error()
        // Sem sessão após o cadastro = a conta precisa confirmar o e-mail primeiro.
        if (!result.data?.token) {
          setSentTo(email)
          setPending(false)
          return
        }
      } else {
        const result = await authClient.signIn.email({ email, password: val('password'), callbackURL: '/cliente' })
        if (result.error) {
          if (result.error.status === 403) {
            setUnverified(email)
            setPending(false)
            return
          }
          throw new Error()
        }
      }
      window.location.assign('/cliente')
    } catch {
      setError(register ? 'Não foi possível criar a conta. Confira os dados ou tente entrar.' : 'Não foi possível entrar. Confira seu e-mail e sua senha.')
      setPending(false)
    }
  }

  async function resend() {
    setPending(true)
    const result = await authClient.sendVerificationEmail({ email: unverified, callbackURL: '/cliente' })
    setPending(false)
    if (result.error) setError('Não foi possível reenviar agora. Tente de novo em alguns minutos.')
    else { setSentTo(unverified); setUnverified('') }
  }

  if (sentTo)
    return (
      <section className="account">
        <small>PORTAL / CONFIRMAÇÃO</small>
        <h1>Confira seu e-mail</h1>
        <p>Enviamos um link de confirmação para <b>{sentTo}</b>. Abra o e-mail e toque em “Confirmar e-mail” para ativar sua conta. O link vale por 1 hora.</p>
        <p>Não chegou? Veja a caixa de spam.</p>
        <button className="text-link" onClick={() => { setSentTo(''); setRegister(false) }}>Voltar para entrar</button>
      </section>
    )

  return (
    <section className="account">
      <small>PORTAL / ACESSO</small>
      <h1>{register ? 'Criar conta' : 'Área do cliente'}</h1>
      <p>{register ? 'Informe seus dados de contato. Não solicitamos CPF nem dados de pagamento.' : 'Entre com seu e-mail e senha para acessar seu perfil.'}</p>
      <form key={String(register)} onSubmit={submit}>
        {register && (
          <>
            <label>Nome<input name="name" required maxLength={100} autoComplete="name" /></label>
            <label>Telefone<input name="phone" type="tel" required maxLength={22} autoComplete="tel" placeholder="(98) 99999-9999" /></label>
          </>
        )}
        <label>E-mail<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label>Senha<input type="password" name="password" required minLength={register ? 10 : 1} maxLength={128} autoComplete={register ? 'new-password' : 'current-password'} /></label>
        {register && <p>Use pelo menos 10 caracteres.</p>}
        {unverified && (
          <p role="alert">
            Confirme seu e-mail antes de entrar.{' '}
            <button type="button" className="text-link" disabled={pending} onClick={resend}>Reenviar link</button>
          </p>
        )}
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={pending}>{pending ? 'Aguarde…' : register ? 'Criar minha conta' : 'Entrar'}</button>
      </form>
      <button className="text-link" disabled={pending} onClick={() => { setRegister(!register); setError(''); setUnverified('') }}>
        {register ? 'Já tenho conta · Entrar' : 'Ainda não tenho conta · Cadastrar'}
      </button>
    </section>
  )
}
export function SignOut(){const [error,setError]=useState('');return <><button className="text-link" onClick={async()=>{try{const result=await authClient.signOut();if(result.error)throw new Error();window.location.assign('/entrar')}catch{setError('Não foi possível sair. Tente novamente.')}}}>Sair da conta</button>{error&&<p role="alert">{error}</p>}</>}

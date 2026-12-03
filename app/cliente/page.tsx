import {headers} from 'next/headers'
import {redirect} from 'next/navigation'
import {auth} from '@/lib/auth'
import {ensureSchema,hasDatabase} from '@/lib/db'
import {Maintenance} from '@/components/maintenance'
import {Logo} from '@/components/studio'
import {SignOut} from '@/components/account-form'
import {zap} from '@/lib/studio'
export default async function Account(){if(!hasDatabase)return <Maintenance/>;await ensureSchema();const session=await auth.api.getSession({headers:await headers()});if(!session)redirect('/entrar');return <main className="auth-page"><Logo/><section className="account"><small>PORTAL / MEU PERFIL</small><h1>Olá, {session.user.name}.</h1><p>Seus dados de contato</p><dl><dt>E-mail</dt><dd>{session.user.email}</dd><dt>Telefone</dt><dd>{session.user.phone}</dd></dl><a className="primary" target="_blank" rel="noreferrer" href={zap()}>Pedir orçamento pelo WhatsApp</a><SignOut/></section><a className="text-link" href="/">← Voltar ao site</a></main>}

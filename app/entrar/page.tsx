import {headers} from 'next/headers'
import {redirect} from 'next/navigation'
import {auth} from '@/lib/auth'
import {Logo} from '@/components/studio'
import {AccountForm} from '@/components/account-form'
export default async function Login(){if(await auth.api.getSession({headers:await headers()}))redirect('/cliente');return <main className="auth-page"><Logo/><AccountForm/><a className="text-link" href="/">← Voltar ao site</a></main>}

import { auth } from '@/lib/auth'
import { ensureSchema, hasDatabase } from '@/lib/db'
import { toNextJsHandler } from 'better-auth/next-js'

const handler = toNextJsHandler(auth)

const unavailable = () =>
  Response.json({ message: 'A Área do cliente está temporariamente indisponível.' }, { status: 503 })

export async function GET(req: Request) {
  if (!hasDatabase) return unavailable()
  await ensureSchema()
  return handler.GET(req)
}

export async function POST(req: Request) {
  if (!hasDatabase) return unavailable()
  await ensureSchema()
  return handler.POST(req)
}

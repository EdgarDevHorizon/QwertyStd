import { betterAuth } from 'better-auth'
import { APIError } from 'better-auth/api'
import { pool } from '@/lib/db'
import { emailEnabled, sendVerificationEmail } from '@/lib/email'
import { z } from 'zod'

const env = process.env
const productionOrigins = [env.VERCEL_PROJECT_PRODUCTION_URL, env.VERCEL_URL]
  .filter(Boolean)
  .map(host => `https://${host}`)
const previewOrigins = ['http://localhost:3000', env.V0_RUNTIME_URL, env.V0_DEV_APP_URL, env.V0_BUILD_URL, env.V0_SANDBOX_URL].filter(
  (s): s is string => !!s,
)

const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d ()-]{8,22}$/)
  .refine(v => /^\d{8,15}$/.test(v.replace(/\D/g, '')))

// Nome: obrigatório, até 100 caracteres, sem tags HTML.
function checkName(name: unknown) {
  if (typeof name !== 'string') return
  const n = name.trim()
  if (!n || n.length > 100 || /[<>]/.test(n)) throw new APIError('BAD_REQUEST', { message: 'Nome inválido.' })
}

export const auth = betterAuth({
  database: pool,
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL ?? productionOrigins[0] ?? env.V0_RUNTIME_URL,
  trustedOrigins: env.NODE_ENV === 'development' ? previewOrigins : productionOrigins,
  // Com o Resend configurado, a conta só entra depois de confirmar o e-mail.
  emailAndPassword: {
    enabled: true,
    autoSignIn: !emailEnabled,
    requireEmailVerification: emailEnabled,
    minPasswordLength: 10,
    maxPasswordLength: 128,
  },
  emailVerification: {
    sendOnSignUp: emailEnabled,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60,
    sendVerificationEmail: async ({ user, url }) => {
      await sendVerificationEmail(user.email, user.name, url)
    },
  },
  user: {
    additionalFields: { phone: { type: 'string', required: true, validator: { input: phone } } },
  },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
  // Limite de tentativas guardado no banco: funciona entre todas as instâncias da Vercel.
  rateLimit: {
    enabled: true,
    storage: 'database',
    modelName: 'rateLimit',
    window: 60,
    max: 60,
    customRules: {
      '/sign-in/email': { window: 60, max: 5 },
      '/sign-up/email': { window: 600, max: 3 },
      '/update-user': { window: 60, max: 10 },
      '/change-password': { window: 300, max: 5 },
      '/change-email': { window: 300, max: 3 },
      '/send-verification-email': { window: 300, max: 3 },
    },
  },
  databaseHooks: {
    user: {
      create: { before: async user => { checkName(user.name) } },
      update: { before: async data => { checkName(data.name) } },
    },
  },
  ...(env.NODE_ENV === 'development' ? { advanced: { defaultCookieAttributes: { sameSite: 'none' as const, secure: true } } } : {}),
})

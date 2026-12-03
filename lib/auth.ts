import { betterAuth } from 'better-auth'
import { Pool } from 'pg'
import { z } from 'zod'
const env = process.env
const productionOrigins = [env.VERCEL_PROJECT_PRODUCTION_URL, env.VERCEL_URL].filter(Boolean).map(host => `https://${host}`)
const previewOrigins = ['http://localhost:3000',env.V0_RUNTIME_URL,env.V0_DEV_APP_URL,env.V0_BUILD_URL,env.V0_SANDBOX_URL].filter((s):s is string=>!!s)
const pool = new Pool({connectionString:env.DATABASE_URL,max:5})
export const auth = betterAuth({
 database:pool,
 baseURL:env.BETTER_AUTH_URL ?? productionOrigins[0] ?? env.V0_RUNTIME_URL,
 trustedOrigins:env.NODE_ENV==='development'?previewOrigins:productionOrigins,
 emailAndPassword:{enabled:true,autoSignIn:true,minPasswordLength:10,maxPasswordLength:128},
 user:{additionalFields:{phone:{type:'string',required:true,validator:{input:z.string().trim().regex(/^\+?[\d ()-]{8,22}$/).refine(v=>/^\d{8,15}$/.test(v.replace(/\D/g,'')))}}}},
 session:{expiresIn:60*60*24*7,updateAge:60*60*24},
 ...(env.NODE_ENV==='development'?{advanced:{defaultCookieAttributes:{sameSite:'none' as const,secure:true}}}:{})
})

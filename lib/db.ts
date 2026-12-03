import { Pool } from 'pg'

// A integração Neon da Vercel cria DATABASE_URL (e POSTGRES_URL como alternativa).
const rawUrl = process.env.DATABASE_URL ?? process.env.POSTGRES_URL
// Força verificação completa do certificado TLS do banco (evita ataque man-in-the-middle).
export const databaseUrl = rawUrl?.replace(/sslmode=(prefer|require|verify-ca)/, 'sslmode=verify-full')
export const hasDatabase = !!databaseUrl

export const pool = new Pool({ connectionString: databaseUrl, max: 5 })

// Tabelas do Better Auth (+ campo phone). Criadas automaticamente na primeira requisição.
const schema = `
create table if not exists "user" (
  "id" text primary key, "name" text not null, "email" text not null unique,
  "emailVerified" boolean not null default false, "image" text, "phone" text not null,
  "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
);
create table if not exists "session" (
  "id" text primary key, "expiresAt" timestamp not null, "token" text not null unique,
  "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now(),
  "ipAddress" text, "userAgent" text,
  "userId" text not null references "user"("id") on delete cascade
);
create table if not exists "account" (
  "id" text primary key, "accountId" text not null, "providerId" text not null,
  "userId" text not null references "user"("id") on delete cascade,
  "accessToken" text, "refreshToken" text, "idToken" text,
  "accessTokenExpiresAt" timestamp, "refreshTokenExpiresAt" timestamp,
  "scope" text, "password" text,
  "createdAt" timestamp not null default now(), "updatedAt" timestamp not null default now()
);
create table if not exists "verification" (
  "id" text primary key, "identifier" text not null, "value" text not null,
  "expiresAt" timestamp not null,
  "createdAt" timestamp default now(), "updatedAt" timestamp default now()
);
create table if not exists "rateLimit" (
  "id" text primary key, "key" text not null unique, "count" integer not null, "lastRequest" bigint not null
);
create index if not exists "session_userId_idx" on "session"("userId");
create index if not exists "account_userId_idx" on "account"("userId");
create index if not exists "verification_identifier_idx" on "verification"("identifier");
`

let ready: Promise<void> | null = null
export function ensureSchema() {
  if (!hasDatabase) return Promise.resolve()
  ready ??= pool.query(schema).then(() => undefined).catch(err => {
    ready = null // tenta de novo na próxima requisição
    throw err
  })
  return ready
}

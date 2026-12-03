// Envio de e-mail pelo Resend (https://resend.com). Só fica ativo com RESEND_API_KEY configurada.
export const emailEnabled = !!process.env.RESEND_API_KEY

const from = process.env.EMAIL_FROM ?? 'Qwerty Studio <onboarding@resend.dev>'

const escape = (s: string) =>
  s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function sendVerificationEmail(to: string, name: string, url: string) {
  if (!emailEnabled) return
  const html = `
  <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;padding:24px;color:#111">
    <h2 style="margin:0 0 12px">Confirme seu e-mail</h2>
    <p>Olá, ${escape(name)}! Para ativar sua conta na Área do cliente da Qwerty Studio and Design, clique no botão abaixo.</p>
    <p style="margin:24px 0"><a href="${escape(url)}" style="background:#3a78ff;color:#fff;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:bold">Confirmar e-mail</a></p>
    <p style="color:#666;font-size:13px">O link vale por 1 hora. Se você não criou esta conta, ignore este e-mail.</p>
  </div>`
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to, subject: 'Confirme seu e-mail · Qwerty Studio', html }),
  })
  if (!res.ok) console.error('Falha ao enviar e-mail de confirmação', res.status, await res.text().catch(() => ''))
}

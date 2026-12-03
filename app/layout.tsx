import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  title: 'Qwerty Studio and Design | Apps, sites, IA e marketing',
  description:
    'Sites, aplicativos, IA integrada, chatbots, organização de planilhas, edição de vídeo e marketing digital. Fale com Edgar e solicite seu orçamento.',
}

export const viewport: Viewport = { themeColor: '#07090d', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  )
}

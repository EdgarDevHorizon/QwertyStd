import {
  BrainCircuit,
  MessagesSquare,
  Sheet,
  Smartphone,
  PanelsTopLeft,
  Clapperboard,
  ChartNoAxesCombined,
  type LucideIcon,
} from 'lucide-react'

export type Visual = 'ai' | 'chat' | 'sheet' | 'app' | 'web' | 'video' | 'mkt'

export type Service = {
  code: string
  title: string
  icon: LucideIcon
  visual: Visual
  size: 'xl' | 'wide' | 'sm'
  tag?: string
  desc: string
  detail: string
  deliverables: string[]
  stack: string[]
}

export const services: Service[] = [
  {
    code: 'AI',
    title: 'IA integrada',
    icon: BrainCircuit,
    visual: 'ai',
    size: 'xl',
    tag: 'NOVO',
    desc: 'Assistentes que entendem seus documentos, respondem clientes e automatizam tarefas repetitivas.',
    detail:
      'Conectamos modelos de linguagem ao seu negócio: buscas inteligentes nos seus arquivos, geração de textos e relatórios, classificação de pedidos e automações que economizam horas da equipe.',
    deliverables: ['Assistente treinado com seus dados', 'Integração com site, app ou sistema interno', 'Painel para acompanhar uso e respostas'],
    stack: ['APIs de IA', 'Python', 'Next.js', 'PostgreSQL'],
  },
  {
    code: 'BOT',
    title: 'Chatbots',
    icon: MessagesSquare,
    visual: 'chat',
    size: 'wide',
    tag: 'NOVO',
    desc: 'Atendimento 24h no WhatsApp e no site, com passagem para um humano quando precisar.',
    detail:
      'Fluxos de atendimento que respondem dúvidas frequentes, coletam pedidos, agendam horários e enviam o cliente para a sua equipe na hora certa.',
    deliverables: ['Fluxos de conversa sob medida', 'Integração com WhatsApp e site', 'Respostas com IA ou roteiro fixo'],
    stack: ['WhatsApp API', 'Node.js', 'IA generativa'],
  },
  {
    code: 'DATA',
    title: 'Planilhas e dados',
    icon: Sheet,
    visual: 'sheet',
    size: 'wide',
    tag: 'NOVO',
    desc: 'Organizamos planilhas bagunçadas e transformamos números soltos em painéis claros.',
    detail:
      'Limpeza de dados, padronização, fórmulas, automações entre planilhas e dashboards para você enxergar vendas, estoque e finanças sem perder tempo.',
    deliverables: ['Limpeza e padronização de dados', 'Fórmulas e automações', 'Dashboard com indicadores'],
    stack: ['Excel', 'Google Sheets', 'Python · pandas'],
  },
  {
    code: 'APP',
    title: 'Aplicativos',
    icon: Smartphone,
    visual: 'app',
    size: 'sm',
    desc: 'Apps que conectam sua ideia ao dia a dia das pessoas.',
    detail: 'Planejamos telas, fluxos e funcionalidades a partir do problema que você quer resolver, com back-end e login inclusos.',
    deliverables: ['Protótipo navegável', 'App web ou mobile', 'API e banco de dados'],
    stack: ['React', 'Java · Spring Boot', 'PostgreSQL'],
  },
  {
    code: 'WEB',
    title: 'Websites',
    icon: PanelsTopLeft,
    visual: 'web',
    size: 'sm',
    desc: 'Sites rápidos, responsivos e com a cara da sua marca.',
    detail: 'Do portfólio à landing page, construímos uma presença digital leve, bem posicionada no Google e fácil de atualizar.',
    deliverables: ['Design responsivo', 'SEO técnico', 'Hospedagem e domínio configurados'],
    stack: ['Next.js', 'TypeScript', 'Vercel'],
  },
  {
    code: 'VID',
    title: 'Edição de vídeo',
    icon: Clapperboard,
    visual: 'video',
    size: 'sm',
    desc: 'Cortes, ritmo e legendas que prendem a atenção.',
    detail: 'Reels, vídeos institucionais e campanhas com cortes, ritmo, legendas, áudio e acabamento visual.',
    deliverables: ['Roteiro de cortes', 'Legendas e trilha', 'Formatos para cada rede'],
    stack: ['Reels', 'Shorts', 'Institucional'],
  },
  {
    code: 'MKT',
    title: 'Marketing digital',
    icon: ChartNoAxesCombined,
    visual: 'mkt',
    size: 'sm',
    desc: 'Estratégia, conteúdo e métricas para o negócio crescer.',
    detail: 'Definimos público, canais, calendário e peças de campanha, e acompanhamos os números para ajustar o que não está funcionando.',
    deliverables: ['Plano de conteúdo', 'Peças de campanha', 'Relatório de resultados'],
    stack: ['Instagram', 'Google', 'Analytics'],
  },
]

export const nav = [
  ['Serviços', 'servicos'],
  ['Demo', 'lab'],
  ['Processo', 'processo'],
  ['Contato', 'contato'],
] as const

export const stack = ['Figma', 'React', 'Next.js', 'TypeScript', 'Java', 'Spring Boot', 'Python', 'APIs de IA', 'WhatsApp API', 'Google Sheets', 'Premiere', 'After Effects', 'CapCut', 'Google Ads', 'Meta Ads', 'Lovable']

export const zap = (service?: string) =>
  'https://wa.me/5598920044942?text=' +
  encodeURIComponent('Olá, Edgar! Conheci a Qwerty Studio and Design e gostaria de um orçamento' + (service ? ' para ' + service : ' para meu projeto') + '.')

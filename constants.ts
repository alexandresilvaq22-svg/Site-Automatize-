
import type { NavLink, Service, Benefit, TeamMember } from './types';

export const WHATSAPP_LINK = "https://wa.me/558494526248?text=Olá,%20gostaria%20de%20saber%20como%20automatizar%20meu%20atendimento%20no%20WhatsApp.";

export const navLinks: NavLink[] = [
  { href: '#sobre', label: 'Sobre Nós' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#contato', label: 'Contato' },
];

export const services: Service[] = [
  {
    title: 'Atendimento 24/7 no WhatsApp',
    description: 'Chatbots inteligentes que respondem seus clientes instantaneamente, a qualquer hora do dia ou da noite, sem filas de espera.',
    icon: 'ChatSparklesIcon'
  },
  {
    title: 'Automação de Agendamentos',
    description: 'Sistema que gerencia sua agenda automaticamente, confirmando horários e enviando lembretes para reduzir o "no-show".',
    icon: 'CalendarClockIcon'
  },
  {
    title: 'Qualificação de Leads (CRM)',
    description: 'Filtre curiosos de compradores reais. Nossos agentes coletam dados e cadastram automaticamente no seu CRM ou planilha.',
    icon: 'ClipboardDocumentListIcon'
  },
  {
    title: 'Dashboards de Performance',
    description: 'Tenha visão total do seu atendimento. Métricas de conversão, tempo de resposta e satisfação do cliente em tempo real.',
    icon: 'PresentationChartLineIcon'
  },
  {
    title: 'Integração de Sistemas',
    description: 'Conectamos o WhatsApp ao seu sistema de gestão, ERP ou ferramentas de marketing para um fluxo de dados 100% automático.',
    icon: 'ServerStackIcon'
  }
];

export const benefits: Benefit[] = [
  {
    title: 'Vendas Automáticas',
    description: 'Transforme interações em vendas mesmo enquanto sua equipe dorme, capturando oportunidades 24 horas por dia.',
    icon: 'TrendingUpIcon'
  },
  {
    title: 'Redução de Custos Operacionais',
    description: 'Diminua a necessidade de grandes equipes de suporte. Um único agente de IA atende milhares de clientes simultaneamente.',
    icon: 'BanknotesIcon'
  },
  {
    title: 'Satisfação do Cliente',
    description: 'Respostas imediatas e precisas aumentam a confiança e a fidelidade do seu consumidor.',
    icon: 'HeartIcon'
  },
  {
    title: 'Segurança e LGPD',
    description: 'Processos automatizados com total segurança de dados, respeitando todas as normas de privacidade vigentes.',
    icon: 'ShieldCheckIcon'
  },
  {
    title: 'Escalabilidade Infinita',
    description: 'Seu negócio cresce e nosso sistema acompanha. Atenda picos de demanda na Black Friday ou datas sazonais sem travar.',
    icon: 'ArrowsPointingOutIcon'
  },
  {
    title: 'Tecnologia de Ponta',
    description: 'Utilizamos os modelos de linguagem (LLMs) mais avançados do mercado para uma comunicação natural e humanizada.',
    icon: 'SparklesIcon'
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Alexandre Silva',
    role: 'CEO e Fundador',
    image: 'https://i.postimg.cc/KctnFzBW/ALEXANDRE.png'
  },
  {
    name: 'Artur Valentin',
    role: 'Sócio e Diretor Técnico',
    image: 'https://picsum.photos/seed/arturvalentin/400/400'
  },
  {
    name: 'Carlos Daniel',
    role: 'Sócio e Diretor de Operações',
    image: 'https://picsum.photos/seed/carlosdaniel/400/400'
  }
];

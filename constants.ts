import type { NavLink, Service, Benefit, TeamMember } from './types';

export const WHATSAPP_LINK = "https://wa.me/5584974009520?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20as%20soluções%20de%20IA%20para%20clínicas%20odontológicas.";

export const navLinks: NavLink[] = [
  { href: '#sobre', label: 'Sobre Nós' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#beneficios', label: 'Benefícios' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#contato', label: 'Contato' },
];

export const services: Service[] = [
  {
    title: 'Automação de Agendamentos',
    description: 'Sistemas inteligentes que gerenciam marcações, lembretes e cancelamentos, integrando com calendários e WhatsApp.',
    icon: 'CalendarDaysIcon'
  },
  {
    title: 'Agentes de IA para Atendimento',
    description: 'Chatbots e assistentes virtuais que respondem consultas 24/7, qualificam leads e agendam consultas.',
    icon: 'ChatBubbleLeftRightIcon'
  },
  {
    title: 'Gestão de Prontuários',
    description: 'Automatização de registros médicos, análise de dados e relatórios personalizados para otimizar o fluxo de trabalho.',
    icon: 'DocumentChartBarIcon'
  },
  {
    title: 'Análise de Dados Odontológicos',
    description: 'IA para prever tendências, otimizar estoques de materiais e melhorar a tomada de decisões baseada em dados.',
    icon: 'ChartPieIcon'
  },
  {
    title: 'Integração com Sistemas Existentes',
    description: 'Conexão de ferramentas de IA com softwares odontológicos populares para uma transição suave e eficiente.',
    icon: 'PuzzlePieceIcon'
  }
];

export const benefits: Benefit[] = [
  {
    title: 'Eficiência Aumentada',
    description: 'Reduza o tempo gasto em tarefas administrativas em até 50%, permitindo mais foco em tratamentos.',
    icon: 'RocketLaunchIcon'
  },
  {
    title: 'Redução de Custos',
    description: 'Minimize erros humanos e otimize recursos, economizando em despesas operacionais anuais.',
    icon: 'BanknotesIcon'
  },
  {
    title: 'Melhor Atendimento ao Paciente',
    description: 'Respostas rápidas e personalizadas melhoram a satisfação e fidelizam seus clientes.',
    icon: 'HeartIcon'
  },
  {
    title: 'Segurança e Conformidade',
    description: 'Nossas soluções seguem padrões de privacidade de dados (LGPD), garantindo a proteção das informações.',
    icon: 'ShieldCheckIcon'
  },
  {
    title: 'Escalabilidade',
    description: 'Nossos sistemas se adaptam ao aumento de demanda, permitindo que sua clínica cresça sem preocupações.',
    icon: 'ArrowsPointingOutIcon'
  },
  {
    title: 'Inovação Contínua',
    description: 'Atualizações regulares de IA para manter sua clínica sempre à frente da concorrência no setor.',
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
    // Use uma imagem genérica profissional para placeholders.
    image: 'https://picsum.photos/seed/arturvalentin/400/400'
  },
  {
    name: 'Carlos Daniel',
    role: 'Sócio e Diretor de Operações',
    // Use uma imagem genérica profissional para placeholders.
    image: 'https://picsum.photos/seed/carlosdaniel/400/400'
  }
];
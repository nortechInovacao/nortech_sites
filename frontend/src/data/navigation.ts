// src/data/navigation.ts
import { NavRoute } from '@/types';

export const MAIN_NAV_ROUTES: NavRoute[] = [
  { name: 'Início', href: '/' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Serviços', href: '/servicos' },
  { name: 'Ecossistemas', href: '/ecossistemas', badge: '17 Unidades' },
  { name: 'Nortech Network', href: '/nortech-network', badge: 'Infra & TI' },
  { name: 'Planos', href: '/plans' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contato', href: '/contatos' }
];

export const FOOTER_NAV_SECTIONS = [
  {
    title: 'Nortech',
    links: [
      { name: 'Sobre', href: '/sobre' },
      { name: 'Ecossistemas', href: '/ecossistemas' },
      { name: 'Projetos & Cases', href: '/#cases-projetos' },
      { name: 'Insights & Artigos', href: '/blog' },
      { name: 'Academy', href: '/ecossistemas/nortech-academy' },
      { name: 'Network', href: '/nortech-network' },
      { name: 'Carreiras', href: '/carreiras' }
    ]
  },
  {
    title: 'Soluções',
    links: [
      { name: 'Software', href: '/ecossistemas/nortech-software' },
      { name: 'Inteligência Artificial', href: '/nortech-ai' },
      { name: 'Cloud', href: '/nortech-cloud' },
      { name: 'Cyber Security', href: '/nortech-security' },
      { name: 'Data Analytics', href: '/nortech-data-analytics' },
      { name: 'Design Studio', href: '/ecossistemas/nortech-design-studio' },
      { name: 'Infraestrutura & Redes', href: '/nortech-network' }
    ]
  },
  {
    title: 'Institucional',
    links: [
      { name: 'Política de Privacidade', href: '/politica-de-privacidade' },
      { name: 'Termos de Uso', href: '/termos-de-uso' },
      { name: 'Conformidade LGPD', href: '/politica-de-privacidade' },
      { name: 'Segurança & Trust Center', href: '/#trust-center' },
      { name: 'Contato', href: '/contatos' }
    ]
  }
];

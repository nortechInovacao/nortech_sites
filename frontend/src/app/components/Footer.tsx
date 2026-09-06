'use client';
import Link from 'next/link';
import Image from 'next/image';
import { FOOTER_NAV_SECTIONS } from '@/data/navigation';
import { ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';
import { useTranslation } from '@/lib/i18n';

export default function Footer() {
  const { t } = useTranslation();

  const footerNavSections = [
    {
      title: t.footer.sections?.nortech || 'Nortech',
      links: [
        { name: t.footer.nav?.about || 'Sobre', href: '/sobre' },
        { name: t.footer.nav?.ecosystems || 'Ecossistemas', href: '/ecossistemas' },
        { name: t.footer.nav?.projectsCases || 'Projetos & Cases', href: '/portfolios' },
        { name: t.footer.nav?.insightsArticles || 'Insights & Artigos', href: '/blog' },
        { name: t.footer.nav?.academy || 'Academy', href: '/ecossistemas/nortech-academy' },
        { name: t.footer.nav?.network || 'Network', href: '/nortech-network' },
        { name: t.footer.nav?.careers || 'Carreiras', href: '/carreiras' }
      ]
    },
    {
      title: t.footer.sections?.solutions || 'Soluções',
      links: [
        { name: t.footer.nav?.software || 'Software', href: '/ecossistemas/nortech-software' },
        { name: t.footer.nav?.ai || 'Inteligência Artificial', href: '/nortech-ai' },
        { name: t.footer.nav?.cloud || 'Cloud', href: '/nortech-cloud' },
        { name: t.footer.nav?.cyberSecurity || 'Cyber Security', href: '/nortech-security' },
        { name: t.footer.nav?.dataAnalytics || 'Data Analytics', href: '/nortech-data-analytics' },
        { name: t.footer.nav?.designStudio || 'Design Studio', href: '/ecossistemas/nortech-design-studio' },
        { name: t.footer.nav?.infraNetworks || 'Infraestrutura & Redes', href: '/nortech-network' }
      ]
    },
    {
      title: t.footer.sections?.institutional || 'Institucional',
      links: [
        { name: t.footer.nav?.privacyPolicy || 'Política de Privacidade', href: '/politica-de-privacidade' },
        { name: t.footer.nav?.termsOfUse || 'Termos de Uso', href: '/termos-de-uso' },
        { name: t.footer.nav?.lgpdCompliance || 'Conformidade LGPD', href: '/politica-de-privacidade' },
        { name: t.footer.nav?.securityTrust || 'Segurança & Trust Center', href: '/#trust-center' },
        { name: t.footer.nav?.contact || 'Contato', href: '/contatos' }
      ]
    }
  ];

  return (
    <footer className="w-full bg-slate-950 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-[1536px] mx-auto px-4 lg:px-8">
        
        {/* Main Grid Header */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/Nortech Inovação.png"
                alt="Logo Nortech Inovação"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="font-extrabold text-xl text-white tracking-tight">
                Nortech <span className="text-cyan">INOVAÇÃO</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {t.footer.description}
            </p>

            {/* Contact Quick Highlights & Quality Seal */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
              <div className="space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-cyan shrink-0" />
                  <span>{t.footer.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-cyan shrink-0" />
                  <span>contato@nortechinovacao.com.br</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-cyan shrink-0" />
                  <span>{t.footer.noc}</span>
                </div>
              </div>

              {/* Nortech Gold Quality Seal */}
              <div className="relative group shrink-0 p-2 rounded-xl bg-slate-900/90 border border-amber-500/30 flex items-center gap-3 hover:border-amber-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                <div className="relative w-14 h-14 overflow-hidden rounded-lg">
                  <Image
                    src="/selo de qualidade Nortech.png"
                    alt="Selo de Qualidade Nortech"
                    fill
                    className="object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="text-[10px] space-y-0.5">
                  <span className="block font-extrabold uppercase tracking-wider text-amber-400">
                    {t.footer.qualitySealTitle || 'Selo de Qualidade'}
                  </span>
                  <span className="block font-medium text-slate-300">
                    {t.footer.qualitySealSub || 'Garantia & Padrão Nortech'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Nav Columns */}
          {footerNavSections.map((col, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
                {col.title}
              </h4>
              <ul className="space-y-2 text-xs">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-cyan transition-colors inline-flex items-center gap-1"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Certifications & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-400 font-semibold">
              <ShieldCheck className="w-4 h-4 text-cyan" />
              <span>ISO 27001 & WCAG 2.2 Compliant</span>
            </span>
            <span>|</span>
            <span>{t.footer.flukeCert || 'Certificação Fluke Networks'}</span>
            <span>|</span>
            <span>{t.footer.lgpdAudited || 'LGPD Auditado'}</span>
          </div>

          <div className="text-center md:text-right">
            <p>© {new Date().getFullYear()} Nortech Inovação. {t.footer.copyright}</p>
          </div>
        </div>

      </div>
    </footer>
  );
}

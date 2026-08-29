"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  Server,
  Cpu,
  CheckCircle2,
  AlertOctagon,
  FileCheck,
  Activity,
  ArrowLeft,
  ChevronRight,
  ExternalLink,
  Zap,
  Globe,
  Database,
  Users
} from "lucide-react";
import Link from "next/link";

const trustPillars = [
  {
    icon: Lock,
    title: "Zero Trust Architecture",
    badge: "Segurança Perimetral",
    desc: "Modelo de segurança avançado no qual nenhuma conexão, usuário ou dispositivo possui acesso implícito. Autenticação contínua, MFA obrigatório e controle de privilégio mínimo (Least Privilege)."
  },
  {
    icon: ShieldCheck,
    title: "Conformidade LGPD & ISO 27001",
    badge: "Governança & Compliance",
    desc: "Estrutura alinhada com as melhores diretrizes internacionais de segurança da informação e aos requisitos da Lei Geral de Proteção de Dados (LGPD)."
  },
  {
    icon: Cpu,
    title: "Pentest & Engenharia Reversa",
    badge: "Auditoria Ativa",
    desc: "Realizamos testes periódicos de invasão (Red Team & Pentest ofensivo) para identificar, isolar e corrigir potenciais vulnerabilidades antes que possam ser exploradas."
  },
  {
    icon: Activity,
    title: "Monitoramento SOC 24/7/365",
    badge: "Resposta a Incidentes",
    desc: "Centro de Operações de Segurança dedicado observando em tempo real métricas de rede, logs de aplicação e anomalias preditivas com inteligência contra ameaças cibernéticas."
  },
  {
    icon: Database,
    title: "Criptografia de Alta Fidelidade",
    badge: "Proteção de Dados",
    desc: "Criptografia AES-256 para dados em repouso nos servidores em nuvem e TLS 1.3 para todas as comunicações e requisições de API em trânsito."
  },
  {
    icon: Server,
    title: "Disaster Recovery & SLA 99.9%",
    badge: "Alta Disponibilidade",
    desc: "Planos de continuidade de negócios automatizados com redundância multi-região geográfica, backups diários criptografados e RTO/RPO mínimos."
  }
];

const complianceBadges = [
  { name: "LGPD Compliant", detail: "Lei nº 13.709/2018" },
  { name: "Zero Trust Verified", detail: "Identity & Access Management" },
  { name: "SOC 2 Type II Standard", detail: "Controle Operacional" },
  { name: "ISO/IEC 27001 Framework", detail: "Gestão de Segurança" },
  { name: "TLS 1.3 Encrypted", detail: "Comunicação Segura" },
  { name: "AES-256 Storage", detail: "Dados em Repouso" }
];

export default function TrustCenterPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Site Institucional</span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/politica-de-privacidade"
              className="text-xs font-bold text-slate-400 hover:text-cyan transition-colors flex items-center gap-1"
            >
              <span>Política de Privacidade LGPD</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-5 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>Nortech Trust & Security Center</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Transparência, Blindagem e Confiança Digital
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Bem-vindo à Central de Segurança da Nortech Inovação. Aqui detalhamos nossa arquitetura de proteção corporativa, padrões de conformidade LGPD e controles rigorosos para garantir a integridade dos seus sistemas e dados.
          </p>
        </motion.div>

        {/* Compliance Badges Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {complianceBadges.map((item, idx) => (
            <div
              key={idx}
              className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1 hover:border-cyan/40 transition-colors"
            >
              <CheckCircle2 className="w-4 h-4 text-cyan mx-auto" />
              <div className="text-xs font-bold text-white line-clamp-1">{item.name}</div>
              <div className="text-[10px] text-slate-400">{item.detail}</div>
            </div>
          ))}
        </div>

        {/* Trust Pillars Grid */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              Pilares da Segurança Nortech Trust
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Conheça as camadas defensivas e metodologias aplicadas em todos os nossos projetos de tecnologia:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {trustPillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="p-6 rounded-3xl bg-slate-900 border border-slate-800 hover:border-cyan/40 transition-all duration-300 space-y-4 flex flex-col justify-between group shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-2xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan group-hover:scale-110 transition-transform">
                      <pillar.icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Security Architecture Details */}
        <section className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-cyan" />
              Relatórios Técnicos & Avaliação de Riscos
            </h3>
            <p className="text-xs text-slate-400">
              Disponibilizamos suporte dedicado para auditorias de segurança de novos clientes corporativos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-slate-300">
            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm">Pentests & Testes de Carga</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Nossos ecossistemas passam por varreduras contínuas contra injeção SQL, Cross-Site Scripting (XSS), vulnerabilidades OWASP Top 10 e testes de resiliência sob alta demanda.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-white text-sm">Políticas de Backup e Redundância</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Sistemas críticos possuem réplicas automatizadas em tempo real com testes periódicos de restauração de desastres (Disaster Recovery Drills) com tempo de recuperação RTO inferior a 15 minutos.
              </p>
            </div>
          </div>
        </section>

        {/* CTA Card */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white">Precisa de um diagnóstico de segurança para sua empresa?</h3>
            <p className="text-xs text-slate-400">
              Fale com nossos especialistas em Cyber Security, Pentest e Auditoria LGPD.
            </p>
          </div>

          <Link
            href="/contatos?solucao=security"
            className="px-6 py-3.5 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(0,219,255,0.3)] shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <span>Solicitar Análise de Segurança</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </main>
  );
}

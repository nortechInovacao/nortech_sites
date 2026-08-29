"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, Database, FileText, CheckCircle, Server } from "lucide-react";
import Link from "next/link";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Conformidade LGPD",
    desc: "Tratamento responsável de dados pessoais com diretrizes claras de privacidade e consentimento."
  },
  {
    icon: Lock,
    title: "Segurança da Informação",
    desc: "Criptografia em trânsito e em repouso, políticas de controle de acesso rigorosas e rotinas defensivas."
  },
  {
    icon: Database,
    title: "Backup & Continuidade",
    desc: "Rotinas de cópias de segurança automatizadas e planos de contingência técnica operacional."
  },
  {
    icon: Server,
    title: "Governança & Termos",
    desc: "Transparência em contratos, níveis de serviço (SLA) bem definidos e políticas de uso acessíveis."
  }
];

export default function TrustCenterSection() {
  return (
    <section id="trust-center" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Trust Center & Responsabilidade</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Segurança e responsabilidade fazem parte do produto.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Desenvolvemos e mantemos sistemas priorizando integridade, privacidade de dados e conformidade regulatória.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Links bar */}
        <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-400">
          <Link href="/politica-de-privacidade" className="hover:text-cyan underline">
            Política de Privacidade
          </Link>
          <span>•</span>
          <Link href="/termos-de-uso" className="hover:text-cyan underline">
            Termos de Uso
          </Link>
          <span>•</span>
          <Link href="/contatos" className="hover:text-cyan underline">
            Falar com Encarregado de Dados (DPO)
          </Link>
        </div>

      </div>
    </section>
  );
}

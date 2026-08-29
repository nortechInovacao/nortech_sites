"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, Workflow, CheckCircle, Zap } from "lucide-react";
import Link from "next/link";

const SYNERGY_STEPS = [
  {
    step: "01",
    title: "Design Studio",
    desc: "Mapeamento da experiência, pesquisa de usuários e criação do Design System da plataforma."
  },
  {
    step: "02",
    title: "Software",
    desc: "Engenharia da arquitetura web/mobile, criação de APIs robustas e microsserviços."
  },
  {
    step: "03",
    title: "AI",
    desc: "Integração de inteligência preditiva, automação de fluxos e agentes de dados."
  },
  {
    step: "04",
    title: "Cloud",
    desc: "Orquestração de ambiente de alta disponibilidade com escalabilidade automática."
  },
  {
    step: "05",
    title: "Cyber Security",
    desc: "Blindagem de dados, Pentest, gestão Zero Trust e auditoria LGPD."
  },
  {
    step: "06",
    title: "Data Analytics",
    desc: "Monitoramento em tempo real dos KPIs do negócio com BI preditivo."
  }
];

export default function EcosystemSynergy() {
  return (
    <section id="sinergia" className="py-20 bg-slate-950 text-white border-b border-slate-800/80 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Workflow className="w-3.5 h-3.5" />
            <span>Integração de Especialidades</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Uma solução pode envolver várias especialidades.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Você não precisa contratar ou gerenciar cada área separadamente. A Nortech organiza e coordena a combinação exata de especialidades necessárias para resolver o seu desafio.
          </p>
        </div>

        {/* Practical Example Flow Container */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">Exemplo Prático</span>
              <h3 className="text-xl sm:text-2xl font-bold text-white pt-1">
                Desenvolvimento de uma Plataforma Inteligente Corporativa
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 self-start md:self-auto">
              Coordenação Unificada Nortech
            </span>
          </div>

          {/* Workflow Steps Horizontal Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SYNERGY_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 hover:border-cyan/40 transition-all space-y-3 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-cyan">{item.step}</span>
                  <div className="w-2 h-2 rounded-full bg-cyan/60" />
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-cyan transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Callout Footer */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <p className="text-sm font-bold text-white">
                Sua empresa lida com apenas um ponto de contato e uma única liderança técnica.
              </p>
              <p className="text-xs text-slate-400">
                Eliminamos ruídos de comunicação entre diferentes fornecedores de software, infraestrutura e segurança.
              </p>
            </div>
            <Link
              href="/contatos?origem=sinergia"
              className="px-6 py-3 bg-cyan hover:bg-cyan/90 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider shrink-0 transition-all shadow-[0_0_15px_rgba(0,219,255,0.2)] flex items-center gap-2"
            >
              <span>Monte o blueprint do seu projeto</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

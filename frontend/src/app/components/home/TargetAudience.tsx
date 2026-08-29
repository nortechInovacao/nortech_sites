"use client";

import { motion } from "framer-motion";
import { Building2, Rocket, Briefcase, UserCheck, Landmark } from "lucide-react";

const AUDIENCES = [
  {
    icon: Building2,
    title: "Empresas",
    badge: "Corporativo",
    description: "Sistemas integrados, automação de processos, infraestrutura resiliente, gestão de dados, inteligência artificial e segurança cibernética."
  },
  {
    icon: Rocket,
    title: "Startups",
    badge: "Inovação & Escala",
    description: "Desenvolvimento rápido de MVPs, arquitetura de produtos digitais escaláveis, UX/UI focado em conversão e suporte ao crescimento."
  },
  {
    icon: Briefcase,
    title: "Empreendedores",
    badge: "Novas Ideias",
    description: "Validação de ideias, construção de protótipos funcionais, ferramentas de gestão sob medida e consultoria tecnológica."
  },
  {
    icon: UserCheck,
    title: "Profissionais e Autônomos",
    badge: "Soluções Diretas",
    description: "Portais web de alta performance, sistemas de atendimento, automação de rotinas e soluções digitais personalizadas."
  },
  {
    icon: Landmark,
    title: "Organizações",
    badge: "Setor Público e Terceiro Setor",
    description: "Tecnologia para impacto social, acessibilidade digital WCAG, infraestrutura de dados abertos e projetos de inovação urbana."
  }
];

export default function TargetAudience() {
  return (
    <section id="para-quem" className="py-20 bg-slate-900/60 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <p className="text-xs font-bold text-cyan uppercase tracking-widest">Atuação Multissetorial</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tecnologia para diferentes momentos e necessidades.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Estruturamos equipes e soluções alinhadas com a maturidade e a escala de cada operação.
          </p>
        </div>

        {/* Editorial Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AUDIENCES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Zap, Layers, DollarSign, Target } from "lucide-react";

const VALUE_PILLARS = [
  {
    icon: Zap,
    title: "Time-to-Market Acelerado",
    desc: "Aproveitamento de módulos e componentes pré-estruturados dos nossos 17 ecossistemas, reduzindo o tempo de desenvolvimento em até 50%."
  },
  {
    icon: DollarSign,
    title: "Eficiência de Capital",
    desc: "Estrutura sob demanda que elimina custos fixos excessivos com contratações pontuais, otimizando a alocação de investimentos."
  },
  {
    icon: Target,
    title: "Escalabilidade Modular",
    desc: "Arquitetura desenhada para crescer continuamente: comece com um MVP ou módulo de rede e expanda para IA, Cloud e Cyber Security conforme a demanda."
  },
  {
    icon: ShieldCheck,
    title: "Governança & Propriedade",
    desc: "Código de alta qualidade, conformidade estrita com LGPD e documentação técnica completa entregue ao cliente."
  }
];

export default function InvestmentAndValueSection() {
  return (
    <section id="tese-de-valor" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Tese de Valor & Negócios</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Por que empresas e investidores escolhem a Nortech.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Combinamos engenharia disciplinada com flexibilidade de ecossistema para entregar soluções de alto impacto com máxima eficiência financeira.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PILLARS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan/40 transition-all space-y-3 group"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan transition-colors">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

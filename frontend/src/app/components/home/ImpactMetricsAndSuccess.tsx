"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, ShieldCheck, Clock, Layers, Users2 } from "lucide-react";

const SUCCESS_FACTORS = [
  {
    title: "Atendimento Multidisciplinar Unificado",
    desc: "Sua empresa dialoga com uma única liderança técnica capaz de integrar engenharia de software, infraestrutura de redes, nuvem e IA sem terceirizações fragmentadas."
  },
  {
    title: "Sustentação Contínua NOC 24/7",
    desc: "Garantia de operação com suporte técnico dedicado, monitoramento preventivo de disponibilidade e plano de contingência para infraestruturas críticas."
  },
  {
    title: "Origem Regional com Ambição Nacional",
    desc: "Nascida no Maranhão com matriz em São Luís, a Nortech combina custos altamente competitivos com capacidade de atendimento de padrão nacional."
  }
];

export default function ImpactMetricsAndSuccess() {
  return (
    <section id="sucesso-e-maturidade" className="py-20 bg-slate-900/60 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Modelo de Sucesso Operacional</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Engenharia que entrega resultados previsíveis.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Desenvolvemos uma estrutura robusta de governança técnica para assegurar pontualidade, qualidade de código e resiliência operacional.
          </p>
        </div>

        {/* Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUCCESS_FACTORS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

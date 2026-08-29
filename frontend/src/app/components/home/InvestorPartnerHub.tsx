"use client";

import { motion } from "framer-motion";
import { Briefcase, ArrowRight, Building2, TrendingUp, Handshake } from "lucide-react";
import Link from "next/link";

const TRACKS = [
  {
    type: "Para Clientes Corporativos",
    action: "Squads Dedicados & Projetos Turnkey",
    description: "Contratação de equipes especializadas e projetos completos sob medida com garantia de SLA e sustentação contínua.",
    cta: "Solicitar Proposta Executiva",
    href: "/contatos?tipo=corporativo"
  },
  {
    type: "Para Investidores & Fundos",
    action: "Co-Investimento & Expansion Hub",
    description: "Espaço para investidores anjo, fundos de VC e parceiros estratégicos participarem da expansão dos ecossistemas da Nortech.",
    cta: "Falar com Liderança Executiva",
    href: "/contatos?tipo=investidor"
  },
  {
    type: "Para Startups & Integradores",
    action: "Aceleração & Co-Desenvolvimento",
    description: "Conexão de produtos e soluções de terceiros à arquitetura distribuída e catálogo de clientes da Nortech.",
    cta: "Conhecer Programa de Parceria",
    href: "/contatos?tipo=parceria"
  }
];

export default function InvestorPartnerHub() {
  return (
    <section id="investidores-e-parceiros" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Oportunidades & Expansão</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Cresça e invista junto com a Nortech.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Estruturamos modelos de engajamento transparentes para corporações, fundos de investimento e parceiros de tecnologia.
          </p>
        </div>

        {/* Tracks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRACKS.map((item, idx) => (
            <motion.div
              key={item.type}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 flex flex-col justify-between group hover:border-slate-700 transition-all"
            >
              <div className="space-y-3">
                <span className="text-[11px] font-bold text-cyan uppercase tracking-wider block">
                  {item.type}
                </span>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan transition-colors">
                  {item.action}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800">
                <Link
                  href={item.href}
                  className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-700 hover:border-cyan text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

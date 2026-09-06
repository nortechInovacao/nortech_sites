"use client";

import { motion } from "framer-motion";
import { Network, Users, ArrowRight, Code, Shield, Cpu, Lightbulb } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

const NETWORK_PILLARS = [
  { label: "Desenvolvedores & Engenheiros", desc: "Talentos em software, cloud e dados." },
  { label: "Designers & UX Strategists", desc: "Especialistas em produtos digitais e pesquisas." },
  { label: "Consultores & Especialistas", desc: "Auditoria de redes, segurança e infraestrutura." },
  { label: "Empreendedores & Startups", desc: "Parcerias de co-criação e aceleração." },
  { label: "Empresas & Clientes", desc: "Demandas reais de modernização tecnológica." },
  { label: "Parceiros Estratégicos", desc: "Integradores e fornecedores de tecnologia." }
];

export default function NortechNetworkSection() {
  const { t } = useTranslation();
  return (
    <section id="network-section" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Network className="w-3.5 h-3.5" />
            <span>Nortech Network</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Uma rede além da tecnologia.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Mais do que entregas técnicas, a Nortech é um ecossistema vivo que conecta profissionais, empresas, parceiros e conhecimento para impulsionar projetos de impacto.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NETWORK_PILLARS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all space-y-2"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan" />
                {item.label}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed pl-4">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA Box */}
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl font-bold text-white">Quer participar do ecossistema Nortech?</h3>
            <p className="text-xs text-slate-400">
              Conecte seu talento ou sua empresa às demandas e projetos em desenvolvimento.
            </p>
          </div>
          <Link
            href="/nortech-network"
            className="px-8 py-3.5 bg-cyan hover:bg-cyan/90 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider shrink-0 transition-all shadow-[0_0_15px_rgba(0,219,255,0.2)] flex items-center gap-2"
          >
            <span>Quero fazer parte</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

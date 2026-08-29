"use client";

import { motion } from "framer-motion";
import { UserPlus, ArrowRight, Code, Palette, Shield, Search, Briefcase } from "lucide-react";
import Link from "next/link";

const TRACKS = [
  "Desenvolvedor / Engenheiro",
  "Designer / UX & UI",
  "Especialista de Redes / TI",
  "Consultor Tecnológico",
  "Pesquisador & P&D",
  "Empreendedor em Residência",
  "Parceiro de Negócios"
];

export default function CareersSection() {
  return (
    <section id="carreiras-section" className="py-20 bg-slate-900/50 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <UserPlus className="w-3.5 h-3.5" />
            <span>Faça Parte do Time</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Construa a próxima fase da Nortech com a gente.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Buscamos profissionais e parceiros apaixonados por engenharia, produtos de alta disponibilidade e soluções reais.
          </p>
        </div>

        {/* Tracks List */}
        <div className="flex flex-wrap gap-2.5">
          {TRACKS.map((t) => (
            <span
              key={t}
              className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div>
          <Link
            href="/carreiras"
            className="px-8 py-3.5 border border-slate-700 hover:border-cyan text-white rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 bg-slate-900 transition-all"
          >
            <span>Quero participar</span>
            <ArrowRight className="w-4 h-4 text-cyan" />
          </Link>
        </div>

      </div>
    </section>
  );
}

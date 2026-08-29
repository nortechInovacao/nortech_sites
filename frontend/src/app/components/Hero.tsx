"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Network, ArrowRight, Layers, ShieldCheck, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative bg-slate-950 text-white min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-16 border-b border-slate-800/80 overflow-hidden"
    >
      {/* Background Subtle Accent Elements */}
      <div className="absolute inset-0 bg-radial from-cyan/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-[1280px] mx-auto w-full text-center relative z-10 space-y-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Location & Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-cyan" /> Nortech Inovação · São Luís, MA & Atendimento Nacional
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight text-white max-w-4xl mx-auto">
            Tecnologia para transformar <br />
            <span className="text-cyan bg-clip-text">problemas reais em soluções.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
            A Nortech Inovação conecta software, inteligência artificial, infraestrutura, dados, segurança e outras especialidades para desenvolver soluções tecnológicas para empresas, empreendedores e organizações.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2">
            <Link
              href="#sobre-nortech"
              className="w-full sm:w-auto px-8 py-3.5 border border-slate-700 hover:border-cyan text-white rounded-xl transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-slate-900"
            >
              <span>Conheça a Nortech</span>
            </Link>

            <Link
              href="/contatos"
              className="w-full sm:w-auto px-8 py-3.5 bg-cyan hover:bg-cyan/90 text-black font-extrabold rounded-xl transition-all shadow-[0_0_25px_rgba(0,219,255,0.25)] text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <span>Fale com a Nortech</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Corporate Trust & Real Metric Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-slate-800/80 max-w-4xl mx-auto"
        >
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-0.5">
            <p className="text-xl sm:text-2xl font-extrabold text-cyan">17</p>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Especialidades Conectadas</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-0.5">
            <p className="text-xl sm:text-2xl font-extrabold text-cyan">100%</p>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Projetos Sob Medida</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-0.5">
            <p className="text-xl sm:text-2xl font-extrabold text-cyan">SLA Crítico</p>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Atendimento & NOC 24/7</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-center space-y-0.5">
            <p className="text-xl sm:text-2xl font-extrabold text-cyan">Brasil</p>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Origem MA & Visão Nacional</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

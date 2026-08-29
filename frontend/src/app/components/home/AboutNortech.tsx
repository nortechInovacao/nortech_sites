"use client";

import { motion } from "framer-motion";
import { Cpu, Network, ShieldCheck, Code2, Layers } from "lucide-react";

export default function AboutNortech() {
  return (
    <section id="sobre-nortech" className="py-20 bg-slate-950 text-white relative border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>Visão Institucional</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              O que é a Nortech?
            </h2>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              <p>
                A Nortech é uma empresa de tecnologia e inovação que reúne diferentes especialidades para criar, implementar e evoluir soluções digitais.
              </p>
              <p>
                Em vez de trabalhar com uma única área, estruturamos um ecossistema onde software, inteligência artificial, dados, infraestrutura, segurança, design e outras competências podem atuar juntas em um mesmo projeto.
              </p>
            </div>

            {/* Destaque Institucional */}
            <div className="mt-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 relative overflow-hidden space-y-2">
              <div className="absolute top-0 left-0 w-1 h-full bg-cyan" />
              <p className="text-lg font-bold text-white leading-snug">
                Não somos apenas uma software house.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Somos uma estrutura tecnológica construída para conectar pessoas, conhecimento e soluções.
              </p>
            </div>
          </motion.div>

          {/* Visual Architecture Pillar Grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Engenharia de Software</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Desenvolvimento de sistemas robustos, portais, APIs e microsserviços.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Inteligência & Dados</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Modelos preditivos, agentes conversacionais e engenharia de dados.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                <Network className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Infraestrutura & Redes</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cabeamento estruturado, servidores, telefonia IP e suporte NOC.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Segurança & Governança</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Proteção cibernética, Pentest, conformidade LGPD e continuidade.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

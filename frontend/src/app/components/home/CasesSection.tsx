"use client";

import { motion } from "framer-motion";
import { FolderGit2, CheckCircle2, Cpu, Wrench, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";

const CASES = [
  {
    title: "Reestruturação e Certificação de Infraestrutura de Redes Industriais",
    client: "Setor Industrial & Metalúrgico",
    ecosystems: ["Nortech Network", "Nortech Cyber Security"],
    problema: "Unidade fabril com instabilidade constante na comunicação entre chão de fábrica e escritórios, cabeamento legado não identificado e vulnerabilidades na rede interna.",
    solucao: "Projeto completo de cabeamento estruturado Cat6A, backbone em fibra óptica, segregação de redes VLANs para máquinas e certificação técnica Fluke.",
    tecnologias: ["Cabeamento Cat6A", "Fibra Óptica", "Firewall de Borda", "Certificação Fluke Networks"],
    resultado: "Conectividade estável contínua, eliminação de gargalos na transmissão de dados industriais e laudo técnico homologado."
  },
  {
    title: "Plataforma de Gestão com Agente de Inteligência Preditiva",
    client: "Operação de Logística & Transporte",
    ecosystems: ["Nortech Software", "Nortech AI"],
    problema: "Dificuldade na consolidação manual de chamados de suporte técnico, roteirização ineficiente de frotas e demora no tempo de resposta das equipes.",
    solucao: "Desenvolvimento de portal SaaS integrado com agente conversacional privado treinado em dados corporativos para auxílio a motoristas e expedição.",
    tecnologias: ["Next.js", "Python", "RAG Corporativo", "PostgreSQL", "Docker"],
    resultado: "Otimização no tempo de resposta operacional, automação de consultas de rotina e centralização de chamados em tempo real."
  }
];

export default function CasesSection() {
  return (
    <section id="cases-projetos" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Cases & Aplicações Reais</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tecnologia aplicada a problemas reais.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Conheça como nossas equipes conectam infraestrutura, código e inteligência para resolver desafios concretos do mercado.
          </p>
        </div>

        {/* Case Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {CASES.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {item.client}
                  </span>
                  {item.ecosystems.map((eco) => (
                    <span key={eco} className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-cyan/10 text-cyan border border-cyan/20">
                      {eco}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-3 pt-2 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">Problema:</span>
                    <p className="text-slate-300">{item.problema}</p>
                  </div>

                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">Solução:</span>
                    <p className="text-slate-300">{item.solucao}</p>
                  </div>

                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">Resultado:</span>
                    <p className="text-slate-300">{item.resultado}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Tecnologias Utilizadas:</span>
                <div className="flex flex-wrap gap-1.5">
                  {item.tecnologias.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-[11px] font-semibold text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

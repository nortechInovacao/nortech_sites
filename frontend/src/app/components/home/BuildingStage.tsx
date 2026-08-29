"use client";

import { motion } from "framer-motion";
import { Hammer, Sparkles, Layers, Clock, ArrowRight } from "lucide-react";

const INITIATIVES = [
  {
    name: "Redes & Suporte NOC/SOC 24/7",
    category: "Nortech Network",
    stage: "Em operação",
    stageColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "Projetos de infraestrutura, cabeamento estruturado, servidores e gestão proativa de ambientes de TI."
  },
  {
    name: "Engenharia de Software SaaS",
    category: "Nortech Software",
    stage: "Em operação",
    stageColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    description: "Desenvolvimento de portais corporativos, microsserviços e integração de aplicações legadas."
  },
  {
    name: "Agentes Conversacionais & RAG",
    category: "Nortech AI",
    stage: "Piloto",
    stageColor: "bg-cyan/10 text-cyan border-cyan/20",
    description: "Modelos conversacionais treinados em documentos privados para suporte e consulta de dados internos."
  },
  {
    name: "Gêmeos Digitais Industriais",
    category: "Industry 4.0",
    stage: "MVP",
    stageColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    description: "Modelagem virtual de linhas de montagem para simulação preditiva de manutenção de máquinas."
  },
  {
    name: "Telemetria & Sensores IoT Rurais",
    category: "AgroTech",
    stage: "Protótipo",
    stageColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    description: "Módulos de leitura de solo e previsão meteorológica para gestão de lavouras em áreas remotas."
  },
  {
    name: "Gestão de Iluminação e Tráfego Urbano",
    category: "Smart Cities",
    stage: "Pesquisa",
    stageColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    description: "Estudo de tele-gestão preditiva para municípios e centrais de comando unificadas."
  }
];

const STAGES = [
  "Ideia",
  "Pesquisa",
  "Protótipo",
  "MVP",
  "Piloto",
  "Em operação"
];

export default function BuildingStage() {
  return (
    <section id="em-construcao" className="py-20 bg-slate-900/60 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Hammer className="w-3.5 h-3.5" />
            <span>Desenvolvimento Contínuo</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            O futuro da Nortech está sendo construído agora.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Expandimos nosso ecossistema com transparência. Acompanhe a maturidade de nossas frentes tecnológicas.
          </p>
        </div>

        {/* Pipeline Bar */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[600px] text-center text-xs font-bold text-slate-400">
            {STAGES.map((st, i) => (
              <div key={st} className="flex items-center gap-2 px-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[10px] text-cyan">
                  0{i + 1}
                </span>
                <span>{st}</span>
                {i < STAGES.length - 1 && <span className="text-slate-700">→</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Grid of Initiatives */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INITIATIVES.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">
                    {item.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.stageColor}`}>
                    {item.stage}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">
                  {item.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

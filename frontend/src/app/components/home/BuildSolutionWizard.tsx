"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sliders, ArrowRight, RotateCcw, CheckCircle, Sparkles } from "lucide-react";
import Link from "next/link";

interface StepOption {
  id: string;
  label: string;
  desc?: string;
}

const STEP_1_ACTIONS: StepOption[] = [
  { id: "criar", label: "Criar", desc: "Novo sistema, portal ou aplicativo" },
  { id: "melhorar", label: "Melhorar", desc: "Refatoração e evolução de sistema existente" },
  { id: "automatizar", label: "Automatizar", desc: "Processos manuais e robôs operacionais" },
  { id: "proteger", label: "Proteger", desc: "Segurança de dados e conformidade LGPD" },
  { id: "analisar", label: "Analisar", desc: "Inteligência de dados e dashboards" },
  { id: "lançar", label: "Lançar", desc: "Lançar novo produto ou MVP no mercado" }
];

const STEP_2_SIZES: StepOption[] = [
  { id: "autonomo", label: "Profissional / Autônomo" },
  { id: "pequena", label: "Pequena Empresa" },
  { id: "empresa", label: "Média / Grande Empresa" },
  { id: "organizacao", label: "Organização / Setor Público" }
];

const STEP_3_ASSETS: StepOption[] = [
  { id: "ideia", label: "Apenas uma Ideia" },
  { id: "prototipo", label: "Protótipo ou Rascunho" },
  { id: "existente", label: "Sistema em Operação" },
  { id: "infraestrutura", label: "Infraestrutura Física / Redes" },
  { id: "dados", label: "Base de Dados Acumulada" }
];

export default function BuildSolutionWizard() {
  const [action, setAction] = useState<string>("criar");
  const [size, setSize] = useState<string>("empresa");
  const [asset, setAsset] = useState<string>("ideia");

  // Simple recommendation mapping
  const getRecommendations = () => {
    const list: string[] = [];
    if (action === "criar" || action === "lançar") {
      list.push("Nortech Software", "Nortech Design Studio");
    }
    if (action === "automatizar" || action === "analisar") {
      list.push("Nortech AI", "Nortech Data Analytics");
    }
    if (action === "proteger") {
      list.push("Nortech Cyber Security", "Trust Center");
    }
    if (action === "melhorar") {
      list.push("Nortech Software", "Nortech Cloud");
    }
    if (asset === "infraestrutura" || size === "empresa" || size === "organizacao") {
      list.push("Nortech Network");
    }
    if (list.length === 0) {
      list.push("Nortech Software", "Nortech Network", "Nortech AI");
    }
    return Array.from(new Set(list));
  };

  const recommended = getRecommendations();

  return (
    <section id="monte-sua-solucao" className="py-20 bg-slate-900/50 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Sliders className="w-3.5 h-3.5" />
            <span>Ferramenta de Diagnóstico</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Monte sua solução
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Selecione o cenário da sua operação e descubra a combinação de áreas sugerida para o seu projeto.
          </p>
        </div>

        {/* Diagnostic Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Selector Columns */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1 */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">1. O que você quer fazer?</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {STEP_1_ACTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAction(item.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      action === item.id
                        ? "bg-slate-900 border-cyan text-white shadow-sm ring-1 ring-cyan/40"
                        : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">2. Qual é o tamanho da operação?</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {STEP_2_SIZES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSize(item.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      size === item.id
                        ? "bg-slate-900 border-cyan text-white shadow-sm ring-1 ring-cyan/40"
                        : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">3. O que você já possui?</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {STEP_3_ASSETS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAsset(item.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      asset === item.id
                        ? "bg-slate-900 border-cyan text-white shadow-sm ring-1 ring-cyan/40"
                        : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                    }`}
                  >
                    <p className="text-xs font-bold">{item.label}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Results Display */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 sticky top-24">
              
              <div className="border-b border-slate-800 pb-4 space-y-1">
                <span className="text-xs font-bold text-cyan uppercase tracking-wider">Resultado da Análise</span>
                <h3 className="text-xl font-bold text-white">
                  Possíveis áreas da Nortech para o seu projeto
                </h3>
              </div>

              <div className="space-y-2">
                {recommended.map((eco) => (
                  <div
                    key={eco}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs font-bold text-white"
                  >
                    <CheckCircle className="w-4 h-4 text-cyan shrink-0" />
                    <span>{eco}</span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Este diagnóstico é um ponto de partida para entendermos seu contexto técnico e de negócios.
              </p>

              <Link
                href={`/contatos?acao=${action}&tamanho=${size}&possui=${asset}`}
                className="w-full py-3.5 px-6 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,219,255,0.2)]"
              >
                <span>Solicitar proposta técnica</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

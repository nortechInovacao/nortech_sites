"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sliders, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function BuildSolutionWizard() {
  const { t } = useTranslation();
  const [action, setAction] = useState<string>("criar");
  const [size, setSize] = useState<string>("empresa");
  const [asset, setAsset] = useState<string>("ideia");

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
            <span>{t.wizard.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.wizard.title}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.wizard.subtitle}
          </p>
        </div>

        {/* Diagnostic Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Selector Columns */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1 */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">{t.wizard.step1Label}</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {t.wizard.actions.map((item) => (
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
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">{t.wizard.step2Label}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.wizard.sizes.map((item) => (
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
              <span className="text-xs font-bold text-cyan uppercase tracking-wider">{t.wizard.step3Label}</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {t.wizard.assets.map((item) => (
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
                <span className="text-xs font-bold text-cyan uppercase tracking-wider">{t.wizard.resultLabel}</span>
                <h3 className="text-xl font-bold text-white">
                  {t.wizard.resultTitle}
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
                {t.wizard.resultNote}
              </p>

              <Link
                href={`/contatos?acao=${action}&tamanho=${size}&possui=${asset}`}
                className="w-full py-3.5 px-6 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,219,255,0.2)]"
              >
                <span>{t.wizard.resultCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

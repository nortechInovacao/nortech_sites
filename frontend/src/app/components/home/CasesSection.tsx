"use client";

import { motion } from "framer-motion";
import { FolderGit2 } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

export default function CasesSection() {
  const { t } = useTranslation();

  return (
    <section id="cases-projetos" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{t.cases.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.cases.title}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.cases.subtitle}
          </p>
        </div>

        {/* Case Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {t.cases.items.map((item, idx) => (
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
                </div>

                <h3 className="text-xl font-bold text-white leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-3 pt-2 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">{t.cases.problemLabel}</span>
                    <p className="text-slate-300">{item.problema}</p>
                  </div>

                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">{t.cases.solutionLabel}</span>
                    <p className="text-slate-300">{item.solucao}</p>
                  </div>

                  <div>
                    <span className="font-bold text-cyan uppercase tracking-wider block mb-1">{t.cases.resultLabel}</span>
                    <p className="text-slate-300">{item.resultado}</p>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

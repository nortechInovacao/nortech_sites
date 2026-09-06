"use client";

import { motion } from "framer-motion";
import { Hammer } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const STAGE_COLORS = [
  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "bg-cyan/10 text-cyan border-cyan/20",
  "bg-purple-500/10 text-purple-400 border-purple-500/20",
  "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "bg-cyan/10 text-cyan border-cyan/20",
  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
];

export default function BuildingStage() {
  const { t } = useTranslation();

  return (
    <section id="em-construcao" className="py-20 bg-slate-900/60 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Hammer className="w-3.5 h-3.5" />
            <span>{t.building.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.building.title}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.building.subtitle}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[600px] text-center text-xs font-bold text-slate-400">
            {t.building.stages.map((st, i) => (
              <div key={st} className="flex items-center gap-2 px-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-[10px] text-cyan">
                  0{i + 1}
                </span>
                <span>{st}</span>
                {i < t.building.stages.length - 1 && <span className="text-slate-700">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.building.items.map((item, idx) => (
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
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${STAGE_COLORS[idx % STAGE_COLORS.length]}`}>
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

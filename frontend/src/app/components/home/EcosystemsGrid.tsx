"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { NORTECH_ECOSYSTEMS, NORTECH_CATEGORIES } from "@/data/ecosystems";
import Link from "next/link";
import { ArrowUpRight, Cpu, Layers } from "lucide-react";

export default function EcosystemsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredEcosystems = activeCategory === "all"
    ? NORTECH_ECOSYSTEMS
    : NORTECH_ECOSYSTEMS.filter(eco => eco.category === activeCategory);

  return (
    <section id="ecossistemas-grid" className="py-20 bg-slate-900/40 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Ecossistema de Especialidades</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Um ecossistema de especialidades.
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A Nortech reúne diferentes unidades tecnológicas preparadas para atuar de forma individual ou totalmente integrada em um único projeto.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 pb-2">
          {NORTECH_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-cyan text-black shadow-[0_0_15px_rgba(0,219,255,0.25)]"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Grid of Ecosystems */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEcosystems.map((eco, idx) => (
            <motion.div
              key={eco.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: (idx % 6) * 0.05 }}
              className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded bg-cyan/10 text-cyan border border-cyan/20">
                    {eco.categoryName}
                  </span>
                  <Link
                    href={eco.href}
                    className="text-slate-400 group-hover:text-cyan transition-colors"
                    aria-label={`Ver mais sobre ${eco.name}`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan transition-colors">
                  {eco.name}
                </h3>

                <p className="text-xs font-semibold text-slate-400 italic">
                  "{eco.tagline}"
                </p>

                <p className="text-xs text-slate-300 leading-relaxed pt-1">
                  {eco.shortDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <Link
                  href={eco.href}
                  className="text-xs font-bold text-cyan hover:underline inline-flex items-center gap-1"
                >
                  Conhecer especialidade →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

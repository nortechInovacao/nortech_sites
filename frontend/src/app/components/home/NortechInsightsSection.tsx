"use client";

import { motion } from "framer-motion";
import { Newspaper, ArrowRight, Tag } from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
  "Inteligência Artificial",
  "Software",
  "Cyber Security",
  "Cloud",
  "Dados",
  "Empreendedorismo",
  "Inovação",
  "Tecnologia no Maranhão",
  "Industry 4.0",
  "Smart Cities"
];

const ARTICLES = [
  {
    title: "Arquiteturas de Software Resilientes: O Papel dos Microsserviços no Crescimento Empresarial",
    category: "Software",
    date: "Atualizado recentemente",
    readTime: "5 min de leitura",
    slug: "arquiteturas-de-software-resilientes"
  },
  {
    title: "Governança de Dados e Segurança da Informação para Empresas no Maranhão",
    category: "Tecnologia no Maranhão",
    date: "Atualizado recentemente",
    readTime: "4 min de leitura",
    slug: "governanca-de-dados-maranhao"
  },
  {
    title: "Agentes de IA e RAG Corporativo: Como Aplicar sem Comprometer Dados Privados",
    category: "Inteligência Artificial",
    date: "Atualizado recentemente",
    readTime: "6 min de leitura",
    slug: "agentes-de-ia-rag-corporativo"
  }
];

export default function NortechInsightsSection() {
  return (
    <section id="insights-section" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Nortech Insights</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Tecnologia, inovação e mercado.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Análises técnicas, artigos editoriais e discussões sobre o futuro da engenharia de software e infraestrutura.
          </p>
        </div>

        {/* Categories Chips */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white hover:border-slate-700 transition-all cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((art, idx) => (
            <motion.div
              key={art.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="font-bold text-cyan">{art.category}</span>
                  <span>{art.readTime}</span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan transition-colors leading-snug">
                  {art.title}
                </h3>
              </div>

              <div className="pt-3 border-t border-slate-800/80">
                <Link href="/blog" className="text-xs font-bold text-cyan hover:underline inline-flex items-center gap-1">
                  Ler publicação →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

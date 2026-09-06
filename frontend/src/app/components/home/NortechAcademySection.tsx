"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

const ACADEMY_ITEMS = [
  { title: "Cursos & Bootcamps", desc: "Programas práticos em Engenharia de Software, Cloud e DevOps." },
  { title: "Workshops Técnicos", desc: "Imersões diretas em Inteligência Artificial, Segurança e Redes." },
  { title: "Mentorias Especializadas", desc: "Acompanhamento individual para desenvolvedores e arquitetos." },
  { title: "Capacitação Corporativa", desc: "Treinamentos in-company para atualização de equipes de TI." },
  { title: "Conteúdo Técnico", desc: "Artigos, documentações e guias práticos sobre tecnologia." },
  { title: "Formação Profissional", desc: "Preparação de novos profissionais para o mercado tecnológico." }
];

export default function NortechAcademySection() {
  const { t } = useTranslation();
  return (
    <section id="academy-section" className="py-20 bg-slate-900/40 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Nortech Academy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Conhecimento também faz parte da inovação.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Formação contínua, capacitação de equipes corporativas e disseminação de práticas modernas de engenharia e tecnologia.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACADEMY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2"
            >
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan" />
                {item.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed pl-6">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Action Link */}
        <div className="pt-4 flex justify-start">
          <Link
            href="/ecossistemas/nortech-academy"
            className="px-8 py-3.5 border border-slate-700 hover:border-cyan text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 bg-slate-900 transition-all"
          >
            <span>Conheça a Academy</span>
            <ArrowRight className="w-4 h-4 text-cyan" />
          </Link>
        </div>

      </div>
    </section>
  );
}

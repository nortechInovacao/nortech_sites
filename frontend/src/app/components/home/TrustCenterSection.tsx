"use client";

import { motion } from "framer-motion";
import { Database, Lock, Server, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

import Image from "next/image";

const TRUST_ICONS = [ShieldCheck, Lock, Database, Server];

export default function TrustCenterSection() {
  const { t } = useTranslation();

  return (
    <section id="trust-center" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.trust.badge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {t.trust.title}
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.trust.subtitle}
            </p>
          </div>

          {/* Quality Seal Badge */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-amber-500/40 shadow-[0_0_25px_rgba(245,158,11,0.2)] shrink-0">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20">
              <Image
                src="/selo de qualidade Nortech.png"
                alt="Selo de Qualidade Nortech Inovação"
                fill
                className="object-contain"
              />
            </div>
            <div>
              <span className="block text-xs font-black text-amber-400 uppercase tracking-widest">Selo Ouro de Qualidade</span>
              <span className="block text-xs text-slate-300 font-semibold mt-0.5">Certificação & Governança Nortech</span>
              <span className="block text-[10px] text-slate-500 mt-1">SLA Garantido | Código Seguro</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.trust.pillars.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-4 pt-2 text-xs text-slate-400">
          <Link href="/politica-de-privacidade" className="hover:text-cyan underline">
            {t.trust.privacyPolicy}
          </Link>
          <span>•</span>
          <Link href="/termos-de-uso" className="hover:text-cyan underline">
            {t.trust.termsOfUse}
          </Link>
          <span>•</span>
          <Link href="/contatos" className="hover:text-cyan underline">
            {t.trust.dpoContact}
          </Link>
        </div>

      </div>
    </section>
  );
}

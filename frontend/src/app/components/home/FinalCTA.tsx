"use client";

import { motion } from "framer-motion";
import { MessageSquare, Lightbulb, Handshake } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

export default function FinalCTA() {
  const { t } = useTranslation();

  return (
    <section id="cta-final" className="py-24 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
        
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t.cta.title}
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {t.cta.subtitle}
          </p>
        </div>

        {/* Triple Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/contatos?origem=cta_falar"
            className="w-full sm:w-auto px-8 py-4 bg-cyan hover:bg-cyan/90 text-black font-extrabold rounded-xl transition-all shadow-[0_0_25px_rgba(0,219,255,0.25)] text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{t.cta.btn1}</span>
          </Link>

          <Link
            href="/contatos?origem=cta_ideia"
            className="w-full sm:w-auto px-8 py-4 border border-slate-700 hover:border-cyan text-white rounded-xl transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-slate-950/80"
          >
            <Lightbulb className="w-4 h-4 text-cyan" />
            <span>{t.cta.btn2}</span>
          </Link>

          <Link
            href="/contatos?origem=cta_parceiro"
            className="w-full sm:w-auto px-8 py-4 border border-slate-700 hover:border-cyan text-white rounded-xl transition-all text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 bg-slate-950/80"
          >
            <Handshake className="w-4 h-4 text-cyan" />
            <span>{t.cta.btn3}</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

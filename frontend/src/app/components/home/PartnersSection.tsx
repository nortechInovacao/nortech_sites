"use client";

import { motion } from "framer-motion";
import { Handshake, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PartnersSection() {
  return (
    <section id="parceiros-section" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Handshake className="w-3.5 h-3.5" />
            <span>Parcerias Estratégicas</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Construímos melhor quando construímos juntos.
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Estabelecemos alianças tecnológicas com provedores de nuvem, fabricantes de hardware de rede, distribuidoras de software e ecossistemas de inovação.
          </p>
        </div>

        {/* Strategic Partner Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-white">Parceiros de Tecnologia & Infraestrutura</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Integração direta com soluções de cabeamento, equipamentos de borda e cloud provider.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-white">Integradores & Consultorias</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Co-atendimento a grandes clientes industriais e corporativos.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <h3 className="text-base font-bold text-white">Hubs & Comunidades</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fomento ao desenvolvimento tecnológico no Maranhão e no Brasil.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-2">
          <Link
            href="/contatos?assunto=parceria"
            className="px-8 py-3.5 bg-cyan hover:bg-cyan/90 text-black font-extrabold rounded-xl text-xs uppercase tracking-wider inline-flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(0,219,255,0.2)]"
          >
            <span>Quero ser parceiro</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}

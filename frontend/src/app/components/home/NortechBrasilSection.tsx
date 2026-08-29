"use client";

import { motion } from "framer-motion";
import { MapPin, Globe, Compass, Navigation } from "lucide-react";

export default function NortechBrasilSection() {
  return (
    <section id="nortech-brasil" className="py-20 bg-slate-900/70 text-white border-b border-slate-800/80 relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5" />
              <span>Origem & Alcance Nacional</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Do Maranhão para o Brasil.
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              A Nortech nasce no Maranhão com uma visão nacional: construir soluções, conectar talentos e participar da evolução tecnológica de empresas e organizações em diferentes regiões do país.
            </p>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-cyan font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>São Luís — Maranhão</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Nossa matriz de engenharia e operações está sediada em São Luís, atendendo presencialmente demandas regionais e oferecendo atendimento e projetos remotos/híbridos para todo o território nacional.
              </p>
            </div>
          </div>

          {/* Visual Progression Flow */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full p-8 rounded-3xl bg-slate-950 border border-slate-800 space-y-6 text-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                Trajetória de Expansão
              </span>

              <div className="flex flex-col items-center space-y-4">
                
                <div className="p-4 rounded-2xl bg-slate-900 border border-cyan/40 w-full max-w-xs space-y-1">
                  <p className="text-sm font-extrabold text-cyan">São Luís — MA</p>
                  <p className="text-[11px] text-slate-400">Sede Operacional & Engenharia</p>
                </div>

                <div className="text-cyan font-bold text-lg">↓</div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-xs space-y-1">
                  <p className="text-sm font-extrabold text-white">Maranhão</p>
                  <p className="text-[11px] text-slate-400">Hub de Inovação Regional</p>
                </div>

                <div className="text-cyan font-bold text-lg">↓</div>

                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-700 w-full max-w-xs space-y-1">
                  <p className="text-sm font-extrabold text-white">Brasil</p>
                  <p className="text-[11px] text-slate-400">Atendimento & Parcerias Nacionais</p>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

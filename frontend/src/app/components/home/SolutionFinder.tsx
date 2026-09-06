"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Filter } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/lib/i18n";

interface Option {
  id: string;
  label: string;
  recommendedEcosystems: string[];
  description: string;
}

const PT_OPTIONS: Option[] = [
  {
    id: "sistema",
    label: "Preciso criar um sistema",
    recommendedEcosystems: ["Nortech Software", "Nortech Design Studio", "Nortech Cloud"],
    description: "Engenharia de software sob medida para portais web, aplicações SaaS, sistemas internos e aplicativos mobile."
  },
  {
    id: "automação",
    label: "Quero automatizar um processo",
    recommendedEcosystems: ["Nortech AI", "Nortech Software", "Nortech Industry 4.0"],
    description: "Mapeamento e automação de fluxos operacionais, redução de tarefas manuais e integração entre sistemas."
  },
  {
    id: "ia",
    label: "Quero usar inteligência artificial",
    recommendedEcosystems: ["Nortech AI", "Nortech Data Analytics", "Nortech Labs"],
    description: "Agentes conversacionais privados, modelos preditivos, RAG corporativo e integração de LLMs em processos."
  },
  {
    id: "infraestrutura",
    label: "Preciso melhorar minha infraestrutura",
    recommendedEcosystems: ["Nortech Network", "Nortech Cloud", "Nortech Cyber Security"],
    description: "Cabeamento estruturado, servidores, redes Wi-Fi corporativas, virtualização, suporte NOC 24/7 e telefonia IP."
  },
  {
    id: "segurança",
    label: "Quero proteger meus dados",
    recommendedEcosystems: ["Nortech Cyber Security", "Nortech Network", "Trust Center"],
    description: "Auditoria de segurança, Pentest de vulnerabilidades, governança LGPD e monitoramento defensivo SOC."
  },
  {
    id: "dados",
    label: "Preciso analisar meus dados",
    recommendedEcosystems: ["Nortech Data Analytics", "Nortech AI", "Nortech Cloud"],
    description: "Construção de Data Lakes, pipelines ETL em tempo real e dashboards executivos para tomada de decisão."
  },
  {
    id: "produto",
    label: "Quero criar um produto digital",
    recommendedEcosystems: ["Nortech Software", "Nortech Design Studio", "Nortech Innovation Hub"],
    description: "UX/UI Design, prototipação ágil, arquitetura escalável e desenvolvimento completo de produtos digitais."
  },
  {
    id: "ideia",
    label: "Tenho uma ideia e não sei por onde começar",
    recommendedEcosystems: ["Nortech Labs", "Nortech Design Studio", "Nortech Academy"],
    description: "Diagnóstico inicial de viabilidade técnica, criação de protótipo (PoC) e estruturação do plano tecnológico."
  },
  {
    id: "outro",
    label: "Preciso de outra solução",
    recommendedEcosystems: ["Nortech Network", "Atendimento Multidisciplinar"],
    description: "Nossa equipe técnica analisa a demanda específica da sua empresa e monta a combinação necessária de especialidades."
  }
];

const EN_OPTIONS: Option[] = [
  {
    id: "sistema",
    label: "I need to build a system",
    recommendedEcosystems: ["Nortech Software", "Nortech Design Studio", "Nortech Cloud"],
    description: "Custom software engineering for web portals, SaaS applications, internal systems and mobile apps."
  },
  {
    id: "automação",
    label: "I want to automate a process",
    recommendedEcosystems: ["Nortech AI", "Nortech Software", "Nortech Industry 4.0"],
    description: "Operational workflow mapping and automation, reduction of manual tasks and system integration."
  },
  {
    id: "ia",
    label: "I want to use artificial intelligence",
    recommendedEcosystems: ["Nortech AI", "Nortech Data Analytics", "Nortech Labs"],
    description: "Private conversational agents, predictive models, corporate RAG and LLM integration into processes."
  },
  {
    id: "infraestrutura",
    label: "I need to improve my infrastructure",
    recommendedEcosystems: ["Nortech Network", "Nortech Cloud", "Nortech Cyber Security"],
    description: "Structured cabling, servers, corporate Wi-Fi networks, virtualization, 24/7 NOC support and IP telephony."
  },
  {
    id: "segurança",
    label: "I want to protect my data",
    recommendedEcosystems: ["Nortech Cyber Security", "Nortech Network", "Trust Center"],
    description: "Security audits, vulnerability pentests, LGPD governance and SOC defensive monitoring."
  },
  {
    id: "dados",
    label: "I need to analyze my data",
    recommendedEcosystems: ["Nortech Data Analytics", "Nortech AI", "Nortech Cloud"],
    description: "Data Lake construction, real-time ETL pipelines and executive dashboards for decision-making."
  },
  {
    id: "produto",
    label: "I want to create a digital product",
    recommendedEcosystems: ["Nortech Software", "Nortech Design Studio", "Nortech Innovation Hub"],
    description: "UX/UI design, agile prototyping, scalable architecture and full digital product development."
  },
  {
    id: "ideia",
    label: "I have an idea and don't know where to start",
    recommendedEcosystems: ["Nortech Labs", "Nortech Design Studio", "Nortech Academy"],
    description: "Initial technical feasibility diagnosis, prototype creation and technology roadmap structuring."
  },
  {
    id: "outro",
    label: "I need another solution",
    recommendedEcosystems: ["Nortech Network", "Multidisciplinary Support"],
    description: "Our technical team reviews your company's specific demand and builds the exact combination of specialties needed."
  }
];

export default function SolutionFinder() {
  const { language } = useTranslation();
  const [selectedId, setSelectedId] = useState<string>("sistema");

  const isPortuguese = language.startsWith("pt");
  const SOLUTIONS_OPTIONS = isPortuguese ? PT_OPTIONS : EN_OPTIONS;
  const activeOption = SOLUTIONS_OPTIONS.find((opt) => opt.id === selectedId) || SOLUTIONS_OPTIONS[0];

  const heading = isPortuguese ? "O que você precisa resolver?" : "What do you need to solve?";
  const subtitle = isPortuguese
    ? "Conte o que está tentando construir ou melhorar. A Nortech ajuda a identificar quais áreas podem fazer parte da solução."
    : "Tell us what you are trying to build or improve. Nortech helps identify which areas can be part of the solution.";
  const chip = isPortuguese ? "Diagnóstico Interativo" : "Interactive Diagnosis";
  const architecture = isPortuguese ? "Recomendação de Arquitetura" : "Architecture Recommendation";
  const involved = isPortuguese ? "Especialidades Nortech Envolvidas:" : "Nortech Specialties Involved:";
  const question = isPortuguese
    ? "Quer entender os prazos, formatos e como estruturar esse projeto com a Nortech?"
    : "Want to understand timelines, formats and how to structure this project with Nortech?";
  const cta = isPortuguese ? "Conversar sobre este diagnóstico" : "Talk about this diagnosis";

  return (
    <section id="diagnostico" className="py-20 bg-slate-950 text-white border-b border-slate-800/80">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" />
            <span>{chip}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {heading}
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {SOLUTIONS_OPTIONS.map((option) => {
              const isSelected = option.id === selectedId;
              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedId(option.id)}
                  type="button"
                  className={`text-left p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-slate-900 border-cyan text-white shadow-[0_0_15px_rgba(0,219,255,0.15)] ring-1 ring-cyan/40"
                      : "bg-slate-900/50 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/80"
                  }`}
                >
                  <span className="text-sm font-semibold">{option.label}</span>
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    isSelected ? "border-cyan bg-cyan text-black" : "border-slate-700 bg-slate-800"
                  }`}>
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 sticky top-24">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">

              <div className="space-y-2 border-b border-slate-800 pb-4">
                <span className="text-xs font-bold text-cyan uppercase tracking-wider">
                  {architecture}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {activeOption.label}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed pt-1">
                  {activeOption.description}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {involved}
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeOption.recommendedEcosystems.map((eco) => (
                    <span
                      key={eco}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                      {eco}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-4">
                <p className="text-xs text-slate-400">
                  {question}
                </p>

                <Link
                  href={`/contatos?solucao=${encodeURIComponent(activeOption.id)}`}
                  className="w-full py-3.5 px-6 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,219,255,0.2)]"
                >
                  <span>{cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

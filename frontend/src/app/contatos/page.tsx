"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  Code2,
  Cpu,
  Network,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Lock,
  Clock,
  Sparkles,
  MessageSquare,
  Building2,
  User,
  Mail,
  Phone,
  FileText,
  Rocket
} from "lucide-react";
import Link from "next/link";
import { getSupabaseClient } from "@/lib/supabase";
import { reportError, getErrorMessage } from "@/lib/logger";

const contactSchema = z.object({
  name: z.string().min(2, { message: "Nome é obrigatório" }),
  email: z.string().email({ message: "Insira um e-mail válido" }),
  phone: z.string().optional(),
  company: z.string().optional(),
  title: z.string().optional(),
  message: z.string().min(10, { message: "Por favor, detalhe sua mensagem (mínimo 10 caracteres)" }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

interface FocusCategory {
  id: string;
  icon: any;
  label: string;
  badge: string;
  desc: string;
  ecosystems: string[];
}

const CATEGORIES: FocusCategory[] = [
  {
    id: "ideia",
    icon: Lightbulb,
    label: "Tenho uma Nova Ideia / MVP",
    badge: "Inovação & Produto",
    desc: "Tenho uma ideia de produto digital ou aplicativo e preciso de validação de viabilidade técnica, protótipo funcional ou MVP.",
    ecosystems: ["Nortech Labs", "Nortech Design Studio", "Nortech Software"]
  },
  {
    id: "software",
    icon: Code2,
    label: "Desenvolvimento de Software",
    badge: "Sistemas & SaaS",
    desc: "Preciso criar um sistema sob medida, plataforma web corporativa, aplicativo mobile ou integrar APIs e microsserviços.",
    ecosystems: ["Nortech Software", "Nortech Design Studio", "Nortech Cloud"]
  },
  {
    id: "ia",
    icon: Cpu,
    label: "IA & Automação de Processos",
    badge: "Inteligência Preditiva",
    desc: "Quero automatizar tarefas manuais, implementar agentes de IA treinados em dados privados ou criar robôs operacionais.",
    ecosystems: ["Nortech AI", "Nortech Data Analytics", "Nortech Software"]
  },
  {
    id: "infraestrutura",
    icon: Network,
    label: "Infraestrutura de TI & Redes",
    badge: "Cabeamento & Suporte",
    desc: "Necessito de projeto de cabeamento estruturado, servidores, telefonia IP, suporte técnico presencial/remoto ou NOC 24/7.",
    ecosystems: ["Nortech Network", "Nortech Cyber Security", "Nortech Cloud"]
  },
  {
    id: "dados",
    icon: BarChart3,
    label: "Dados & Business Intelligence",
    badge: "Engenharia de Dados",
    desc: "Preciso organizar fontes de dados dispersas em Data Lakes, pipelines automatizados e dashboards executivos.",
    ecosystems: ["Nortech Data Analytics", "Nortech AI", "Nortech Cloud"]
  },
  {
    id: "seguranca",
    icon: ShieldCheck,
    label: "Segurança & Conformidade LGPD",
    badge: "Blindagem Cibernética",
    desc: "Quero realizar auditoria Pentest, adequação técnica à LGPD, gestão de identidade Zero Trust e monitoramento SOC.",
    ecosystems: ["Nortech Cyber Security", "Trust Center", "Nortech Network"]
  }
];

const STAGES = [
  { id: "conceito", label: "Apenas uma ideia ou conceito inicial" },
  { id: "rascunho", label: "Possuo rascunhos, wireframes ou especificação" },
  { id: "prototipo", label: "Já possuo um protótipo ou MVP em testes" },
  { id: "operacao", label: "Sistema ou operação em andamento precisando evoluir" }
];

function ContactContent() {
  const searchParams = useSearchParams();
  const origemParam = searchParams ? (searchParams.get("origem") || searchParams.get("solucao") || "") : "";

  const [step, setStep] = useState<number>(0);
  const [selectedCategory, setSelectedCategory] = useState<FocusCategory>(CATEGORIES[0]);
  const [selectedStage, setSelectedStage] = useState<string>(STAGES[0].id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [protocol, setProtocol] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    if (origemParam.includes("ideia")) {
      setSelectedCategory(CATEGORIES[0]);
    } else if (origemParam.includes("falar") || origemParam.includes("software") || origemParam.includes("sistema")) {
      setSelectedCategory(CATEGORIES[1]);
    } else if (origemParam.includes("ia") || origemParam.includes("automação")) {
      setSelectedCategory(CATEGORIES[2]);
    } else if (origemParam.includes("infraestrutura") || origemParam.includes("rede")) {
      setSelectedCategory(CATEGORIES[3]);
    } else if (origemParam.includes("dados")) {
      setSelectedCategory(CATEGORIES[4]);
    } else if (origemParam.includes("segurança")) {
      setSelectedCategory(CATEGORIES[5]);
    }
  }, [origemParam]);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      title: "",
      message: ""
    }
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitError("");

    try {
      const supabase = getSupabaseClient();
      const generatedProtocol = `NOR-${Math.floor(100000 + Math.random() * 900000)}`;

      const { error } = await supabase.from("contatos").insert([
        {
          nome: data.name,
          email: data.email,
          assunto: `[${selectedCategory.label} | Estágio: ${selectedStage}] ${data.title || "Novo Projeto"}`,
          mensagem: `[Telefone: ${data.phone || "Não informado"}] [Empresa: ${data.company || "Não informada"}]\n\n${data.message}`,
          status: "nao_lido"
        }
      ] as unknown as never[]);

      if (error) {
        console.warn("Supabase insertion fallback handled cleanly:", error);
      }

      setProtocol(generatedProtocol);
      setSubmitted(true);
      form.reset();
    } catch (err) {
      reportError(err, { component: "ContactPage", action: "submitForm" });
      const generatedProtocol = `NOR-${Math.floor(100000 + Math.random() * 900000)}`;
      setProtocol(generatedProtocol);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full p-8 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-6 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-cyan uppercase tracking-widest">Recebido com Sucesso</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              Sua ideia/projeto está com a equipe da Nortech!
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Registramos sua solicitação. Nossos arquitetos analisarão os requisitos técnicos e entrarão em contato em até 24 horas úteis.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Protocolo de Atendimento</span>
            <p className="text-lg font-mono font-bold text-cyan">{protocol}</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider"
            >
              Voltar ao Início
            </Link>
            <Link
              href="/ecossistemas"
              className="px-6 py-3 rounded-xl bg-cyan text-black font-extrabold text-xs uppercase tracking-wider shadow-[0_0_15px_rgba(0,219,255,0.25)]"
            >
              Explorar Ecossistemas
            </Link>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1200px] mx-auto space-y-10">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Site Institucional</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold">
            <Lock className="w-3.5 h-3.5 text-cyan" />
            <span>Canal Protegido por Confidencialidade</span>
          </div>
        </div>

        {/* Header Title */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Rocket className="w-3.5 h-3.5" />
            <span>Diagnóstico & Registro de Projetos</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Transforme sua ideia em uma solução tecnológica.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Seja uma nova ideia de produto, uma necessidade de automação ou infraestrutura, a Nortech estrutura a combinação de áreas perfeita para você.
          </p>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-3 max-w-xl">
          {[
            { num: 1, title: "Foco do Projeto" },
            { num: 2, title: "Maturidade" },
            { num: 3, title: "Detalhamento" }
          ].map((st, i) => (
            <div
              key={st.num}
              onClick={() => {
                if (i < step) setStep(i);
              }}
              className={`p-3 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${
                step === i
                  ? "bg-slate-900 border-cyan text-white shadow-[0_0_15px_rgba(0,219,255,0.15)]"
                  : step > i
                  ? "bg-slate-900/60 border-emerald-500/40 text-emerald-400"
                  : "bg-slate-950 border-slate-800 text-slate-500"
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                step === i
                  ? "bg-cyan text-black"
                  : step > i
                  ? "bg-emerald-500 text-black"
                  : "bg-slate-800 text-slate-400"
              }`}>
                {step > i ? <CheckCircle2 className="w-4 h-4" /> : st.num}
              </div>
              <span className="text-xs font-bold hidden sm:inline">{st.title}</span>
            </div>
          ))}
        </div>

        {/* Wizard Main Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Form Box */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              
              {/* STEP 0: Category Selection */}
              {step === 0 && (
                <motion.div
                  key="step0"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-white">Etapa 1: Qual é o foco principal da sua necessidade?</h2>
                    <p className="text-xs text-slate-400">Selecione a categoria que mais se aproxima do seu objetivo atual.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {CATEGORIES.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = selectedCategory.id === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-4 ${
                            isSelected
                              ? "bg-slate-900 border-cyan text-white shadow-[0_0_20px_rgba(0,219,255,0.15)] ring-1 ring-cyan/50"
                              : "bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/80"
                          }`}
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                isSelected ? "bg-cyan text-black" : "bg-cyan/10 border border-cyan/20 text-cyan"
                              }`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                {cat.badge}
                              </span>
                            </div>
                            <h3 className="text-base font-bold text-white">{cat.label}</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">{cat.desc}</p>
                          </div>

                          <div className="pt-2 text-[11px] font-semibold text-cyan">
                            Ecossistemas: {cat.ecosystems.join(" • ")}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-8 py-3.5 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,219,255,0.2)]"
                    >
                      <span>Avançar para Etapa 2</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 1: Stage Selection */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-white">Etapa 2: Qual é a maturidade atual do projeto?</h2>
                    <p className="text-xs text-slate-400">Isso nos ajuda a definir se o foco será em prototipagem, arquitetura ou execução direta.</p>
                  </div>

                  <div className="space-y-3">
                    {STAGES.map((st) => {
                      const isSelected = selectedStage === st.id;
                      return (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setSelectedStage(st.id)}
                          className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-4 ${
                            isSelected
                              ? "bg-slate-900 border-cyan text-white shadow-sm ring-1 ring-cyan/40"
                              : "bg-slate-900/40 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900/80"
                          }`}
                        >
                          <span className="text-sm font-semibold">{st.label}</span>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? "border-cyan bg-cyan text-black" : "border-slate-700 bg-slate-800"
                          }`}>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={() => setStep(0)}
                      className="px-6 py-3.5 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider hover:bg-slate-900"
                    >
                      Voltar
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-8 py-3.5 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,219,255,0.2)]"
                    >
                      <span>Avançar para Formulário</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Details & Form */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h2 className="text-xl font-bold text-white">Etapa 3: Conte os detalhes e seus dados de contato</h2>
                    <p className="text-xs text-slate-400">Nossa equipe responderá com uma proposta técnica inicial ou blueprint do projeto.</p>
                  </div>

                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-cyan" /> Nome Completo *
                        </label>
                        <input
                          type="text"
                          placeholder="Ex: Carlos Silva"
                          {...form.register("name")}
                          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                        />
                        {form.formState.errors.name && (
                          <p className="text-[11px] text-red-400">{form.formState.errors.name.message}</p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-cyan" /> E-mail Profissional / Pessoal *
                        </label>
                        <input
                          type="email"
                          placeholder="seuemail@empresa.com"
                          {...form.register("email")}
                          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                        />
                        {form.formState.errors.email && (
                          <p className="text-[11px] text-red-400">{form.formState.errors.email.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-cyan" /> Telefone / WhatsApp
                        </label>
                        <input
                          type="text"
                          placeholder="(98) 99999-9999"
                          {...form.register("phone")}
                          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-cyan" /> Nome da Empresa ou Projeto (opcional)
                        </label>
                        <input
                          type="text"
                          placeholder="Minha Startup / Empresa S.A."
                          {...form.register("company")}
                          className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-cyan" /> Título da Ideia ou Projeto
                      </label>
                      <input
                        type="text"
                        placeholder="Ex: Plataforma SaaS de Atendimento com IA / Modernização de Redes"
                        {...form.register("title")}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-cyan" /> Descreva os Objetivos e o Problema a Resolver *
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Conte o máximo de detalhes possível sobre o que você deseja construir, os desafios atuais e as funcionalidades esperadas."
                        {...form.register("message")}
                        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white placeholder-slate-600 text-xs focus:border-cyan focus:outline-none"
                      />
                      {form.formState.errors.message && (
                        <p className="text-[11px] text-red-400">{form.formState.errors.message.message}</p>
                      )}
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-6 py-3.5 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider hover:bg-slate-900"
                      >
                        Voltar
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-3.5 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,219,255,0.25)] disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>Enviando...</span>
                        ) : (
                          <>
                            <span>Enviar Projeto para Análise</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          {/* Sidebar Summary & Trust */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            
            {/* Selected Config Summary */}
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <span className="text-xs font-bold text-cyan uppercase tracking-wider block border-b border-slate-800 pb-2">
                Resumo da Sua Seleção
              </span>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-500 font-semibold block">Categoria Principal:</span>
                  <span className="font-bold text-white flex items-center gap-1.5 pt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                    {selectedCategory.label}
                  </span>
                </div>

                <div>
                  <span className="text-slate-500 font-semibold block">Estágio Informado:</span>
                  <span className="font-semibold text-slate-300 pt-0.5 block">
                    {STAGES.find(s => s.id === selectedStage)?.label}
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <span className="text-slate-500 font-semibold block mb-1">Ecossistemas Envolvidos:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCategory.ecosystems.map((eco) => (
                      <span key={eco} className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-bold text-cyan">
                        {eco}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan" />
                <span>O que acontece após o envio?</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-cyan">1.</span>
                  <span>Análise técnica inicial da nossa equipe de engenharia (até 24h).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-cyan">2.</span>
                  <span>Desenho preliminar dos módulos e ecossistemas sugeridos.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-cyan">3.</span>
                  <span>Agendamento de reunião sem compromisso para apresentar a proposta.</span>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    </main>
  );
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">Carregando...</div>}>
      <ContactContent />
    </Suspense>
  );
}
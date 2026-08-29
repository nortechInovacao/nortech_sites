"use client";

import { useEffect, useRef, useState } from "react";
import {
  MessageSquare,
  X,
  Shield,
  Zap,
  Network,
  Send,
  Sparkles,
  Code2,
  ChevronRight,
  Cpu,
  PhoneCall,
  CheckCircle2,
  RotateCcw,
  Bot,
  Award
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import NextImage from "next/image";

type FlowStep =
  | "initial"
  | "diagnostic_challenge"
  | "diagnostic_details"
  | "generating"
  | "blueprint_done"
  | "regular_atendimento"
  | "regular_pagamento";

interface OptionItem {
  id: string;
  icon: any;
  title: string;
  subtitle: string;
  badge?: string;
}

const INITIAL_OPTIONS: OptionItem[] = [
  {
    id: "diagnostic",
    icon: Sparkles,
    title: "Diagnóstico de Arquitetura & Projetos",
    subtitle: "Mapeie os ecossistemas necessários para sua solução",
    badge: "Recomendado"
  },
  {
    id: "consultor",
    icon: PhoneCall,
    title: "Falar com Consultor de Negócios",
    subtitle: "Atendimento direto com nossa engenharia",
    badge: "Atendimento Direto"
  },
  {
    id: "suporte",
    icon: Network,
    title: "Suporte Técnico NOC & Redes 24/7",
    subtitle: "Atendimento para chamados operacionais e infra",
    badge: "NOC 24/7"
  }
];

const CHALLENGE_OPTIONS: OptionItem[] = [
  {
    id: "Software",
    icon: Code2,
    title: "Criar ou Evoluir Software & Plataforma SaaS",
    subtitle: "Sistemas sob medida, APIs e arquitetura distribuída",
    badge: "Software"
  },
  {
    id: "AI",
    icon: Cpu,
    title: "Implementar Agentes de IA & Automação",
    subtitle: "Modelos conversacionais privados, RAG e fluxos preditivos",
    badge: "IA"
  },
  {
    id: "Network",
    icon: Network,
    title: "Cabeamento, Redes & Suporte de TI",
    subtitle: "Cabeamento Cat6A/Fibra, servidores e monitoramento NOC",
    badge: "Infra & Redes"
  },
  {
    id: "Security",
    icon: Shield,
    title: "Cyber Security & Conformidade LGPD",
    subtitle: "Pentest, gestão Zero Trust e resposta a incidentes",
    badge: "Segurança"
  }
];

export default function GoldChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<FlowStep>("initial");

  // Chat History
  const [messages, setMessages] = useState<{
    id: string;
    from: "gold" | "user";
    text?: string;
    component?: React.ReactNode;
    timestamp: string;
  }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Diagnostic Data & Ref for Stale Closure Prevention
  const [diagnosticData, setDiagnosticData] = useState({ challenge: "", focus: "", name: "" });
  const currentFocusRef = useRef<string>("Software");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getTimestamp = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const escapeHtml = (value: string) =>
    (value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const renderBold = (text: string) =>
    escapeHtml(text).replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="text-cyan font-bold">$1</strong>'
    );

  const addMessage = (from: "gold" | "user", text?: string, component?: React.ReactNode) => {
    setMessages((prev) => [
      ...prev,
      { id: Math.random().toString(36).substring(7), from, text, component, timestamp: getTimestamp() }
    ]);
  };

  const restartChat = () => {
    setMessages([]);
    setStep("initial");
    setDiagnosticData({ challenge: "", focus: "", name: "" });
    currentFocusRef.current = "Software";
    bootSequence();
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (open && messages.length === 0) {
      bootSequence();
    }
  }, [open, messages.length]);

  const bootSequence = async () => {
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsTyping(false);

    addMessage("gold", "Olá! Sou o **Consultor Virtual** da **Nortech Inovação**.");
    await new Promise((r) => setTimeout(r, 400));

    addMessage(
      "gold",
      "Como posso acelerar e otimizar os projetos da sua empresa hoje? Escolha uma das opções abaixo:",
      (
        <div className="flex flex-col gap-2.5 mt-3">
          {INITIAL_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.id}
              icon={opt.icon}
              title={opt.title}
              subtitle={opt.subtitle}
              badge={opt.badge}
              onClick={() => handleInitialChoice(opt.id)}
            />
          ))}
        </div>
      )
    );
  };

  const handleInitialChoice = (id: string) => {
    if (id === "diagnostic") {
      startDiagnostic();
    } else if (id === "consultor") {
      startRegular("regular_atendimento", "Falar com Consultor de Negócios");
    } else {
      startRegular("regular_atendimento", "Suporte Técnico NOC & Redes 24/7");
    }
  };

  const startDiagnostic = async () => {
    addMessage("user", "Solicitar Diagnóstico de Arquitetura & Projetos");
    setStep("diagnostic_challenge");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsTyping(false);

    addMessage(
      "gold",
      "Perfeito. Para recomendar os ecossistemas ideais, qual é o **foco principal** da sua necessidade atual?",
      (
        <div className="flex flex-col gap-2.5 mt-3">
          {CHALLENGE_OPTIONS.map((opt) => (
            <OptionButton
              key={opt.id}
              icon={opt.icon}
              title={opt.title}
              subtitle={opt.subtitle}
              badge={opt.badge}
              onClick={() => handleChallenge(opt.id, opt.title)}
            />
          ))}
        </div>
      )
    );
  };

  const handleChallenge = async (focusKey: string, focusTitle: string) => {
    currentFocusRef.current = focusKey;
    addMessage("user", focusTitle);
    setDiagnosticData((prev) => ({ ...prev, focus: focusKey, challenge: focusTitle }));
    setStep("diagnostic_details");

    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsTyping(false);

    addMessage(
      "gold",
      `Excelente escolha para **${focusTitle}**.\n\nPor favor, digite seu **Nome** e o **Nome da sua Empresa** para gerarmos seu Blueprint preliminar:`
    );
  };

  const handleTextSubmit = async () => {
    if (!input.trim()) return;
    const text = input;
    setInput("");
    addMessage("user", text);

    if (step === "diagnostic_details") {
      setDiagnosticData((prev) => ({ ...prev, name: text }));
      setStep("generating");

      setIsTyping(true);
      await new Promise((r) => setTimeout(r, 1000));
      addMessage("gold", "Analisando requisitos com a matriz de ecossistemas Nortech...");

      await new Promise((r) => setTimeout(r, 1200));
      setIsTyping(false);

      generateBlueprint(currentFocusRef.current || diagnosticData.focus || "Software", text);
    } else {
      setIsTyping(true);
      await new Promise((r) => setTimeout(r, 800));
      setIsTyping(false);

      addMessage(
        "gold",
        "Obrigado pelas informações! Nossa equipe de engenharia analisará os dados e entrará em contato em breve."
      );
      setStep("initial");
    }
  };

  const generateBlueprint = (focus: string, name: string) => {
    setStep("blueprint_done");

    let title = "Arquitetura Corporativa de Software & Cloud";
    let ecosystems = ["Nortech Software", "Nortech Design Studio", "Nortech Cloud"];
    let tag = "Engenharia de Software";

    if (focus === "AI") {
      title = "Blueprint de Automação Inteligente & RAG";
      ecosystems = ["Nortech AI", "Nortech Data Analytics", "Nortech Software"];
      tag = "Inteligência Artificial";
    } else if (focus === "Network") {
      title = "Blueprint de Infraestrutura de TI & NOC 24/7";
      ecosystems = ["Nortech Network", "Nortech Cyber Security", "Nortech Cloud"];
      tag = "Infraestrutura & Redes";
    } else if (focus === "Security") {
      title = "Blueprint de Blindagem & Pentest LGPD";
      ecosystems = ["Nortech Cyber Security", "Trust Center", "Nortech Network"];
      tag = "Segurança da Informação";
    }

    addMessage("gold", "✅ **Diagnóstico preliminar gerado com sucesso!**");

    addMessage(
      "gold",
      "",
      (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mt-2 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan/30 p-5 space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(0,219,255,0.1)] relative overflow-hidden text-xs text-white"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center justify-between border-b border-cyan/20 pb-3">
            <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan" />
              {tag}
            </span>
            <span className="text-[10px] text-cyan/80 font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              Protocolo Ativo
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-white font-bold text-sm leading-snug">{title}</h4>
            <p className="text-slate-400 text-xs">
              Recomendado para: <strong className="text-cyan font-semibold">{name}</strong>
            </p>
          </div>

          <div className="space-y-2 pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Ecossistemas Envolvidos:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ecosystems.map((eco) => (
                <span
                  key={eco}
                  className="px-2.5 py-1 rounded-lg bg-slate-950/80 border border-cyan/20 text-[10px] font-semibold text-slate-200 flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                  {eco}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => (window.location.href = `/contatos?solucao=${encodeURIComponent(focus.toLowerCase())}`)}
            type="button"
            className="w-full py-3 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,219,255,0.3)] cursor-pointer group"
          >
            <span>Falar com Engenheiro do Projeto</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      )
    );

    setTimeout(() => {
      addMessage(
        "gold",
        "Você também pode enviar seus dados detalhados na página de **Contato** para receber uma proposta técnica sem compromisso."
      );
    }, 1200);
  };

  const startRegular = async (type: FlowStep, labelText: string) => {
    setStep(type);
    addMessage("user", labelText);
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 600));
    setIsTyping(false);

    addMessage(
      "gold",
      `Excelente. Como nossa equipe pode ajudar a sua empresa em **${labelText}**?\n\nDigite sua mensagem abaixo com seu **Nome e E-mail**:`
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute bottom-20 right-0 bg-slate-900/90 backdrop-blur-md border border-cyan/30 text-white text-[11px] font-bold px-4 py-2 rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.5)] whitespace-nowrap flex items-center gap-2 mb-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-500 absolute" />
            <span className="ml-1 text-slate-200">
              Fale com a <strong className="text-cyan">Nortech AI</strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {!open ? (
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          type="button"
          aria-label="Abrir assistente virtual Nortech"
          className="relative group p-1 rounded-full cursor-pointer"
        >
          {/* Pulsing Outer Ring */}
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-600 animate-pulse blur-sm opacity-70 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative w-16 h-16 rounded-full border-2 border-cyan/80 shadow-[0_0_25px_rgba(0,219,255,0.5)] overflow-hidden bg-slate-950 flex items-center justify-center">
            <NextImage
              src="/gold.jpg"
              alt="Nortech AI Assistant"
              width={64}
              height={64}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            {/* Status indicator */}
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full shadow-sm" />
          </div>
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="w-[calc(100vw-32px)] sm:w-[430px] h-[610px] bg-slate-950/95 backdrop-blur-2xl rounded-3xl border border-cyan/30 shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_30px_rgba(0,219,255,0.15)] flex flex-col overflow-hidden relative"
        >
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-cyan/20 flex items-center justify-between relative shadow-md">
            <div className="flex items-center gap-3">
              {/* Image Avatar */}
              <div className="relative w-11 h-11 rounded-full ring-2 ring-cyan/70 shadow-[0_0_15px_rgba(0,219,255,0.35)] overflow-hidden shrink-0 bg-slate-900">
                <NextImage
                  src="/gold.jpg"
                  alt="Nortech AI Avatar"
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-slate-950" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-white font-extrabold text-sm tracking-tight">Nortech AI</h3>
                  <span className="bg-cyan/10 border border-cyan/30 text-cyan text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" />
                    ONLINE
                  </span>
                </div>
                <p className="text-[10px] text-cyan/80 font-semibold tracking-wider uppercase mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Consultoria & Diagnóstico Live
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={restartChat}
                type="button"
                className="p-2 rounded-xl text-slate-400 hover:text-cyan hover:bg-cyan/10 transition-colors cursor-pointer"
                title="Reiniciar conversa"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                type="button"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
                title="Fechar chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 px-4 py-5 overflow-y-auto space-y-4 custom-scrollbar text-xs">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex w-full items-start gap-2.5 ${msg.from === "gold" ? "justify-start" : "justify-end"}`}
              >
                {/* AI Avatar inside message thread */}
                {msg.from === "gold" && (
                  <div className="w-7 h-7 rounded-full ring-1 ring-cyan/60 shadow-sm overflow-hidden shrink-0 mt-1 bg-slate-900">
                    <NextImage
                      src="/gold.jpg"
                      alt="Nortech AI Avatar"
                      width={28}
                      height={28}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-1 ${msg.from === "gold" ? "items-start" : "items-end"}`}>
                  {msg.text && (
                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed text-xs ${
                        msg.from === "gold"
                          ? "bg-slate-900/90 text-slate-200 border border-cyan/20 shadow-md rounded-tl-xs"
                          : "bg-cyan text-slate-950 font-bold rounded-tr-xs shadow-md shadow-cyan/20"
                      }`}
                    >
                      <p
                        className="whitespace-pre-line font-medium text-xs"
                        dangerouslySetInnerHTML={{ __html: renderBold(msg.text) }}
                      />
                    </div>
                  )}

                  {msg.component && <div className="w-full">{msg.component}</div>}

                  <span className="text-[9px] text-slate-500 font-semibold px-1 block text-right">
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <div className="flex justify-start items-center gap-2.5">
                <div className="w-7 h-7 rounded-full ring-1 ring-cyan/60 shadow-sm overflow-hidden shrink-0 bg-slate-900">
                  <NextImage
                    src="/gold.jpg"
                    alt="Nortech AI Avatar"
                    width={28}
                    height={28}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-slate-900/90 border border-cyan/20 rounded-2xl rounded-tl-xs px-4 py-3 flex gap-1.5 items-center shadow-md">
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Badges */}
          <div className="px-3 py-1.5 bg-slate-950 border-t border-cyan/10 flex items-center gap-1.5 overflow-x-auto custom-scrollbar text-[10px]">
            <button
              onClick={() => handleInitialChoice("diagnostic")}
              type="button"
              className="px-2.5 py-1 rounded-full bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-cyan font-semibold whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-cyan" />
              <span>Diagnóstico</span>
            </button>
            <button
              onClick={() => handleInitialChoice("consultor")}
              type="button"
              className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer"
            >
              <PhoneCall className="w-3 h-3 text-cyan" />
              <span>Consultor</span>
            </button>
            <button
              onClick={() => handleInitialChoice("suporte")}
              type="button"
              className="px-2.5 py-1 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Network className="w-3 h-3 text-cyan" />
              <span>Suporte NOC</span>
            </button>
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-slate-950 border-t border-cyan/20">
            <div className="flex items-center gap-2 bg-slate-900/90 rounded-2xl border border-cyan/20 p-1.5 focus-within:border-cyan/60 focus-within:ring-2 focus-within:ring-cyan/20 transition-all shadow-inner">
              <input
                type="text"
                placeholder="Escreva sua mensagem para a Nortech AI..."
                className="flex-1 bg-transparent text-white text-xs px-3 focus:outline-none placeholder:text-slate-500"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
              />
              <button
                onClick={handleTextSubmit}
                disabled={!input.trim()}
                type="button"
                aria-label="Enviar mensagem"
                className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                  input.trim()
                    ? "bg-cyan text-black hover:bg-cyan/90 font-bold shadow-[0_0_15px_rgba(0,219,255,0.4)]"
                    : "bg-slate-800 text-slate-600 cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Option Button Component
function OptionButton({
  icon: Icon,
  title,
  subtitle,
  badge,
  onClick
}: {
  icon?: any;
  title: string;
  subtitle: string;
  badge?: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.01, x: 4 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      className="w-full text-left p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-cyan/50 hover:bg-cyan-950/30 hover:shadow-[0_0_20px_rgba(0,219,255,0.15)] transition-all duration-300 flex items-center justify-between gap-3 group cursor-pointer backdrop-blur-sm"
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="w-9 h-9 rounded-xl bg-cyan/10 border border-cyan/30 flex items-center justify-center text-cyan shrink-0 group-hover:bg-cyan group-hover:text-slate-950 group-hover:shadow-[0_0_15px_rgba(0,219,255,0.4)] transition-all duration-300">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white group-hover:text-cyan transition-colors">{title}</span>
            {badge && (
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-cyan/10 text-cyan border border-cyan/30">
                {badge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 line-clamp-1 group-hover:text-slate-300 transition-colors">{subtitle}</p>
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan shrink-0 transition-colors group-hover:translate-x-1" />
    </motion.button>
  );
}

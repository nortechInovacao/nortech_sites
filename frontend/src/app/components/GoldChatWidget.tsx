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
  RotateCcw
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
    badge: "Direto"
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
    escapeHtml(text).replace(/\*\*(.*?)\*\*/g, '<strong class="text-cyan font-bold">$1</strong>');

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

    addMessage("gold", "Olá! Sou o consultor virtual da **Nortech Inovação**.");
    await new Promise((r) => setTimeout(r, 400));

    addMessage(
      "gold",
      "Como posso ajudar sua empresa hoje? Escolha uma das opções abaixo:",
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
        "Obrigado pelas informações! Nossa equipe de engenharia analisará os dados e entrará em contato em até 24 horas úteis."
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
          className="mt-2 rounded-2xl bg-slate-900 border border-slate-800 p-5 space-y-4 shadow-2xl relative overflow-hidden text-xs text-white"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan/10 text-cyan border border-cyan/20">
              {tag}
            </span>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Protocolo Ativo</span>
          </div>

          <div className="space-y-1">
            <h4 className="text-white font-bold text-sm leading-snug">{title}</h4>
            <p className="text-slate-400 text-xs">Recomendado para: <strong className="text-white">{name}</strong></p>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ecossistemas Envolvidos:</span>
            <div className="flex flex-wrap gap-1">
              {ecosystems.map((eco) => (
                <span key={eco} className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-[10px] font-bold text-white flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-cyan" />
                  {eco}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => (window.location.href = `/contatos?solucao=${encodeURIComponent(focus.toLowerCase())}`)}
            type="button"
            className="w-full py-3 rounded-xl bg-cyan hover:bg-cyan/90 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,219,255,0.2)] cursor-pointer"
          >
            <span>Falar com Engenheiro do Projeto</span>
            <ChevronRight className="w-4 h-4" />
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
            className="absolute bottom-16 right-0 bg-slate-900 border border-slate-800 text-white text-[11px] font-bold px-4 py-2 rounded-xl shadow-xl whitespace-nowrap flex items-center gap-2 mb-2"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Fale com a Nortech AI</span>
          </motion.div>
        )}
      </AnimatePresence>

      {!open ? (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          type="button"
          aria-label="Abrir assistente virtual Nortech"
          className="bg-slate-900 hover:bg-slate-800 text-cyan p-4 rounded-2xl shadow-2xl border border-slate-800 flex items-center justify-center group relative cursor-pointer"
        >
          <MessageSquare className="w-7 h-7 text-cyan group-hover:scale-110 transition-transform" />
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="w-[calc(100vw-32px)] sm:w-[420px] h-[580px] bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden relative"
        >
          {/* Header */}
          <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan shrink-0 relative">
                <Cpu className="w-5 h-5" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-900" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm leading-none flex items-center gap-1.5">
                  Nortech AI <Sparkles className="w-3.5 h-3.5 text-cyan" />
                </h3>
                <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-1">
                  Consultoria & Diagnóstico
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={restartChat}
                type="button"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Reiniciar conversa"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                type="button"
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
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
                className={`flex w-full ${msg.from === "gold" ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] space-y-1 ${msg.from === "gold" ? "items-start" : "items-end"}`}>
                  {msg.text && (
                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed ${
                        msg.from === "gold"
                          ? "bg-slate-900 text-slate-200 border border-slate-800 rounded-tl-xs"
                          : "bg-cyan text-black font-semibold rounded-tr-xs shadow-md"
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
              <div className="flex justify-start">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-xs px-4 py-3 flex gap-1.5 items-center">
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 bg-cyan rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-slate-900 border-t border-slate-800">
            <div className="flex items-center gap-2 bg-slate-950 rounded-xl border border-slate-800 p-1.5 focus-within:border-cyan transition-all">
              <input
                type="text"
                placeholder="Escreva sua dúvida ou mensagem..."
                className="flex-1 bg-transparent text-white text-xs px-3 focus:outline-none placeholder:text-slate-500"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTextSubmit()}
              />
              <button
                onClick={handleTextSubmit}
                disabled={!input.trim()}
                type="button"
                className={`p-2.5 rounded-lg transition-all cursor-pointer ${
                  input.trim()
                    ? "bg-cyan text-black hover:bg-cyan/90 font-bold"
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
      whileHover={{ scale: 1.01, x: 3 }}
      whileTap={{ scale: 0.99 }}
      type="button"
      className="w-full text-left p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan/50 transition-all flex items-center justify-between gap-3 group cursor-pointer"
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-cyan/10 border border-cyan/20 flex items-center justify-center text-cyan shrink-0 group-hover:bg-cyan group-hover:text-black transition-colors">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-white group-hover:text-cyan transition-colors">{title}</span>
            {badge && (
              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 border border-slate-700">
                {badge}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 line-clamp-1">{subtitle}</p>
        </div>
      </div>

      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan shrink-0 transition-colors" />
    </motion.button>
  );
}

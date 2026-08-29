"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft, Lock, FileText } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-slate-950 text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        
        {/* Navigation Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-cyan transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Site Institucional</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-cyan font-bold">
            <ShieldCheck className="w-4 h-4 text-cyan" />
            <span>LGPD Compliant</span>
          </div>
        </div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            <span>Governança & Privacidade</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Política de Privacidade
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm">
            Última atualização: {new Date().getFullYear()} — Nortech Inovação (São Luís — MA & Atendimento Nacional)
          </p>
        </motion.div>

        {/* Policy Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              1. Introdução e Compromisso
            </h2>
            <p>
              A Nortech Inovação leva a sua privacidade e a proteção dos seus dados pessoais a sério. Esta Política de Privacidade descreve como coletamos, utilizamos, armazenamos, tratamos e protegemos as informações fornecidas por clientes, parceiros e visitantes ao interagir com nossos canais digitais e ecossistemas de tecnologia.
            </p>
            <p>
              Nossa conduta é estritamente regida pela Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD) e pelas melhores práticas globais de segurança da informação.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              2. Coleta de Dados Pessoais
            </h2>
            <p>
              Coletamos apenas as informações estritamente necessárias para o atendimento de solicitações institucionais, diagnósticos técnicos e contratação de serviços:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-slate-300 marker:text-cyan">
              <li><strong>Dados fornecidos voluntariamente:</strong> Nome completo, endereço de e-mail profissional ou pessoal, número de telefone/WhatsApp, nome da empresa e descrição de projetos em formulários de contato ou ferramentas de diagnóstico.</li>
              <li><strong>Dados de navegação técnica:</strong> Endereço IP, tipo de navegador, sistema operacional, logs de acesso e métricas anônimas de usabilidade coletadas para segurança e prevenção contra fraudes.</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              3. Finalidade do Tratamento de Dados
            </h2>
            <p>Os dados coletados são utilizados exclusivamente para:</p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-slate-300 marker:text-cyan">
              <li>Processar solicitações de diagnóstico, propostas comerciais e blueprints arquiteturais.</li>
              <li>Prestar suporte técnico presencial e remoto associado às operações do NOC 24/7.</li>
              <li>Garantir a segurança perimetral, integridade de sistemas e controle de acesso a áreas restritas.</li>
              <li>Cumprir obrigações legais, contratuais e regulatórias vigentes no Brasil.</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              4. Segurança da Informação e Criptografia
            </h2>
            <p>
              Adotamos medidas técnicas e administrativas avançadas para proteger seus dados contra acessos não autorizados, vazamentos, destruição ou alterações acidentais. Nossos servidores utilizam protocolos de criptografia SSL/TLS em trânsito e criptografia AES em repouso, sob controle de acesso Zero Trust.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              5. Compartilhamento Restrito
            </h2>
            <p>
              A Nortech Inovação não comercializa, aluga ou compartilha dados pessoais com terceiros para fins de marketing. O compartilhamento ocorre apenas com fornecedores de infraestrutura indispensáveis (ex: provedores de hospedagem em nuvem seguros) sob estritos contratos de confidencialidade e obrigações da LGPD.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              6. Direitos do Titular de Dados
            </h2>
            <p>
              Você possui direito de confirmar a existência de tratamento, solicitar acesso, correção de dados incompletos, anonimização ou exclusão definitiva de informações da nossa base de dados.
            </p>
            <p className="text-xs text-slate-400">
              Para exercer seus direitos de titular, entre em contato diretamente através do nosso formulário na página de <Link href="/contatos" className="text-cyan font-bold hover:underline">Contato</Link>.
            </p>
          </section>

        </div>

      </div>
    </main>
  );
}

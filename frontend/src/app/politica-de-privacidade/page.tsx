"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowLeft,
  Lock,
  FileText,
  UserCheck,
  Database,
  Eye,
  Server,
  Mail,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import Link from "next/link";

const lgpdRights = [
  {
    title: "Confirmação e Acesso",
    desc: "Direito de confirmar a existência de tratamento e acessar todos os seus dados pessoais armazenados."
  },
  {
    title: "Correção de Dados",
    desc: "Solicitar a correção imediata de dados incompletos, inexatos ou desatualizados em nossas bases."
  },
  {
    title: "Anonimização ou Exclusão",
    desc: "Requerer a eliminação ou anonimização de dados desnecessários ou tratados em desconformidade com a LGPD."
  },
  {
    title: "Portabilidade de Dados",
    desc: "Solicitar a transferência dos seus dados a outro fornecedor de serviço ou produto, conforme regulamentação da ANPD."
  },
  {
    title: "Revogação do Consentimento",
    desc: "Revogar o consentimento a qualquer momento de forma expressa, fácil e gratuita."
  },
  {
    title: "Informação sobre Compartilhamento",
    desc: "Obter informações claras sobre com quais entidades públicas e privadas seus dados foram compartilhados."
  }
];

const securityPillars = [
  {
    icon: Lock,
    title: "Criptografia Ponta a Ponta",
    desc: "Dados em trânsito protegidos por TLS 1.3 e em repouso por criptografia AES-256."
  },
  {
    icon: Server,
    title: "Zero Trust Architecture",
    desc: "Nenhum usuário ou sistema possui acesso implícito sem autenticação contínua e MFA."
  },
  {
    icon: Database,
    title: "Backups Redundantes",
    desc: "Cópias de segurança criptografadas em múltiplas regiões geográficas isoladas."
  },
  {
    icon: Eye,
    title: "Auditoria Contínua (NOC/SOC)",
    desc: "Monitoramento 24/7 de acessos, logs de sistema e detecção preditiva de anomalias."
  }
];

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

          <div className="flex items-center gap-3">
            <Link
              href="/trust-center"
              className="text-xs font-bold text-slate-400 hover:text-cyan transition-colors hidden sm:inline-flex items-center gap-1"
            >
              <span>Trust Center Segurança</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <div className="flex items-center gap-2 text-xs text-cyan font-bold px-3 py-1 rounded-full bg-cyan/10 border border-cyan/20">
              <ShieldCheck className="w-4 h-4 text-cyan" />
              <span>LGPD & ANPD Compliant</span>
            </div>
          </div>
        </div>

        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/20 text-cyan text-xs font-bold uppercase tracking-wider">
            <Lock className="w-3.5 h-3.5" />
            <span>Governança, Privacidade & Segurança de Dados</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Política de Privacidade & Conformidade LGPD
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
            Última atualização: {new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" })} — Nortech Inovação (Lei Federal nº 13.709/2018)
          </p>
        </motion.div>

        {/* Summary Card */}
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 space-y-4 shadow-xl">
          <div className="flex items-center gap-3 text-cyan font-bold text-sm">
            <FileText className="w-5 h-5" />
            <span>Resumo Executivo da Proteção de Dados Nortech</span>
          </div>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            A Nortech Inovação assume o compromisso público com a transparência, privacidade e proteção irrestrita dos dados pessoais de nossos clientes, colaboradores e parceiros. Adotamos o conceito de <strong className="text-white">Privacy by Design</strong> e <strong className="text-white">Privacy by Default</strong> em todos os nossos ecossistemas digitais, agentes de IA, plataformas SaaS e soluções de infraestrutura NOC/SOC.
          </p>
        </div>

        {/* Policy Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 space-y-10 text-slate-300 text-sm sm:text-base leading-relaxed shadow-2xl">
          
          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              1. Base Legal e Aplicação da LGPD
            </h2>
            <p>
              Esta Política aplica-se a todas as plataformas, sites, APIs e serviços mantidos pela <strong className="text-white">Nortech Inovação</strong>. O tratamento de dados pessoais é realizado com fundamento estrito nas hipóteses previstas nos artigos 7º e 11 da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018), em especial:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-slate-300 marker:text-cyan">
              <li><strong>Cumprimento de Obrigação Legal ou Regulatória:</strong> Manutenção de logs de acesso nos termos do Marco Civil da Internet (Lei nº 12.965/2014).</li>
              <li><strong>Execução de Contrato:</strong> Processamento necessário para prestação de serviços de engenharia de software, redes e suporte técnico.</li>
              <li><strong>Legítimo Interesse:</strong> Prevenção a fraudes, garantia da segurança de redes corporativas e melhoria contínua dos nossos ecossistemas.</li>
              <li><strong>Consentimento do Titular:</strong> Coleta voluntária em formulários de contato, propostas e inscrições institucionais.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              2. Dados Coletados e Finalidades
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-cyan uppercase tracking-wider">Dados Cadastrais & Contato</h3>
                <p className="text-xs text-slate-300">Nome completo, e-mail corporativo, telefone/WhatsApp, cargo e empresa.</p>
                <p className="text-[11px] text-slate-400"><strong>Finalidade:</strong> Resposta a orçamentos, diagnósticos de projetos e atendimento comercial.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-cyan uppercase tracking-wider">Dados Operacionais e Técnicos</h3>
                <p className="text-xs text-slate-300">IP, user-agent, logs de acesso, cookies estritamente necessários e métricas de desempenho.</p>
                <p className="text-[11px] text-slate-400"><strong>Finalidade:</strong> Prevenção contra ataques cibernéticos e auditoria de acesso.</p>
              </div>
            </div>
          </section>

          {/* Section 3: Direitos do Titular */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              3. Direitos do Titular de Dados (Art. 18 da LGPD)
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Garantimos aos titulares o pleno exercício de todos os direitos previstos na legislação brasileira. Você pode solicitar a qualquer momento:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {lgpdRights.map((right, index) => (
                <div key={index} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white">{right.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-snug">{right.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Security Pillars */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              4. Medidas Técnicas de Segurança da Informação
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Implementamos salvaguardas técnicas e administrativas rigorosas para proteger os dados tratados contra acessos não autorizados, perda acidental ou destruição:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {securityPillars.map((pillar, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-cyan/10 border border-cyan/20 text-cyan shrink-0">
                    <pillar.icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-white">{pillar.title}</h4>
                    <p className="text-[11px] text-slate-400">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Retenção e Exclusão */}
          <section className="space-y-3 pt-6 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan" />
              5. Retenção e Exclusão Segura de Dados
            </h2>
            <p>
              Os dados pessoais serão retidos apenas pelo tempo necessário para cumprir as finalidades para as quais foram coletados, respeitando os prazos legais de guarda estipulados pelo Marco Civil da Internet (6 meses para logs de aplicação) e legislação tributária/societária (5 anos).
            </p>
            <p className="text-xs text-slate-400">
              Após o encerramento do período legal de guarda, os dados são descartados de forma segura mediante métodos de sobrescrita criptográfica irreversível.
            </p>
          </section>

          {/* Section 6: Encarregado de Proteção de Dados (DPO) */}
          <section className="space-y-4 pt-6 border-t border-slate-800">
            <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-cyan/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan uppercase tracking-wider">
                  <UserCheck className="w-4 h-4" />
                  <span>Canal do Encarregado de Dados (DPO)</span>
                </div>
                <h3 className="text-base font-bold text-white">Solicitações de Privacidade & LGPD</h3>
                <p className="text-xs text-slate-400">
                  Entre em contato com nossa equipe de privacidade para requisições relativas aos seus dados pessoais.
                </p>
              </div>

              <Link
                href="/contatos?assunto=lgpd"
                className="px-5 py-3 rounded-xl bg-cyan text-black font-extrabold text-xs uppercase tracking-wider hover:bg-cyan/90 transition-all shadow-[0_0_15px_rgba(0,219,255,0.3)] shrink-0 flex items-center gap-2"
              >
                <span>Falar com DPO Nortech</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

        </div>

        {/* Footer link to Trust Center */}
        <div className="text-center pt-4">
          <Link
            href="/trust-center"
            className="inline-flex items-center gap-2 text-xs font-bold text-cyan hover:underline"
          >
            <span>Conheça nossa arquitetura de segurança completa no Trust Center Nortech</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </main>
  );
}

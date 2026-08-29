"use client";

import { motion } from "framer-motion";
import { FileText, ArrowLeft, ShieldCheck, Scale } from "lucide-react";
import Link from "next/link";

export default function TermsOfUse() {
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
            <Scale className="w-4 h-4 text-cyan" />
            <span>Governança Institucional</span>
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
            <FileText className="w-3.5 h-3.5" />
            <span>Regras Institucionais</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Termos de Uso
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm">
            Última atualização: {new Date().getFullYear()} — Nortech Inovação (São Luís — MA & Atendimento Nacional)
          </p>
        </motion.div>

        {/* Terms Body */}
        <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 border border-slate-800 space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              1. Aceitação dos Termos
            </h2>
            <p>
              Ao navegar, acessar ou utilizar as ferramentas do site institucional da Nortech Inovação, você concorda expressamente com os presentes Termos de Uso e com a nossa Política de Privacidade. Caso não concorde com qualquer disposição aqui estabelecida, solicitamos que interrompa a utilização dos nossos canais.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              2. Objeto e Serviços Institucionais
            </h2>
            <p>
              Este site destina-se a apresentar o ecossistema tecnológico da Nortech Inovação, compreendendo informações institucionais sobre engenharia de software, inteligência artificial, infraestrutura de redes, cyber security, dados, consultoria e demais ecossistemas conectados.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              3. Uso Adequado e Conduta
            </h2>
            <p>Ao utilizar nosso portal, o usuário compromete-se a:</p>
            <ul className="list-disc pl-6 space-y-2 text-xs sm:text-sm text-slate-300 marker:text-cyan">
              <li>Não tentar violar mecanismos de segurança, realizar varreduras não autorizadas ou interferir na infraestrutura perimetral.</li>
              <li>Fornecer informações verdadeiras, exatas e atualizadas ao utilizar os formulários de diagnóstico ou agendamento de projetos.</li>
              <li>Não utilizar o conteúdo institucional para fins ilícitos, engenharia reversa desautorizada ou reprodução não autorizada de marcas registradas da Nortech.</li>
            </ul>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              4. Propriedade Intelectual
            </h2>
            <p>
              Todos os elementos visuais, códigos-fonte, arquiteturas de ecossistemas, nomes comerciais, logotipos, marcas e conteúdos informativos publicados neste site são de propriedade exclusiva da Nortech Inovação ou de seus parceiros devidamente licenciados, sendo protegidos pela legislação brasileira de direitos autorais e propriedade industrial.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              5. Limitação de Responsabilidade
            </h2>
            <p>
              A Nortech Inovação dedica continuados esforços técnicos para manter as informações do portal precisas e atualizadas. No entanto, o material disponibilizado possui caráter informativo e preliminar para fins de contratação sob medida, não substituindo propostas técnicas formais emitidas pela engenharia.
            </p>
          </section>

          <section className="space-y-3 pt-4 border-t border-slate-800">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan" />
              6. Foro e Legislação Aplicável
            </h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil. Fica eleito o Foro da Comarca de São Luís, Estado do Maranhão, para dirimir quaisquer controvérsias decorrentes da utilização deste portal.
            </p>
          </section>

        </div>

      </div>
    </main>
  );
}

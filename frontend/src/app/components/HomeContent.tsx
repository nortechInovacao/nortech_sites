"use client";

import AboutNortech from "./home/AboutNortech";
import TargetAudience from "./home/TargetAudience";
import SolutionFinder from "./home/SolutionFinder";
import EcosystemsGrid from "./home/EcosystemsGrid";
import EcosystemSynergy from "./home/EcosystemSynergy";
import BuildSolutionWizard from "./home/BuildSolutionWizard";
import CasesSection from "./home/CasesSection";
import BuildingStage from "./home/BuildingStage";
import InvestmentAndValueSection from "./home/InvestmentAndValueSection";
import ImpactMetricsAndSuccess from "./home/ImpactMetricsAndSuccess";
import InvestorPartnerHub from "./home/InvestorPartnerHub";
import NortechBrasilSection from "./home/NortechBrasilSection";
import PartnersSection from "./home/PartnersSection";
import CareersSection from "./home/CareersSection";
import TrustCenterSection from "./home/TrustCenterSection";
import FinalCTA from "./home/FinalCTA";

const HomeContent = () => {
  return (
    <div className="bg-slate-950 text-slate-100 overflow-x-hidden">
      {/* 1. O que é a Nortech? */}
      <AboutNortech />

      {/* 2. Para quem trabalhamos? */}
      <TargetAudience />

      {/* 3. Encontre uma solução (Diagnóstico Interativo) */}
      <SolutionFinder />

      {/* 4. Um ecossistema de especialidades (17 Ecossistemas) */}
      <EcosystemsGrid />

      {/* 5. Uma solução pode envolver várias especialidades */}
      <EcosystemSynergy />

      {/* 6. Monte sua solução (Diagnóstico em 3 Etapas) */}
      <BuildSolutionWizard />

      {/* 7. Tecnologia aplicada a problemas reais (Cases) */}
      <CasesSection />

      {/* 8. O futuro da Nortech está sendo construído agora */}
      <BuildingStage />

      {/* 9. Tese de Valor & Atração de Investidores/Clientes */}
      <InvestmentAndValueSection />

      {/* 10. Indicadores de Sucesso & Governança Operacional */}
      <ImpactMetricsAndSuccess />

      {/* 11. Hub de Investidores, Clientes Corporativos & Co-Investimento */}
      <InvestorPartnerHub />

      {/* 12. Do Maranhão para o Brasil */}
      <NortechBrasilSection />

      {/* 13. Parceiros */}
      <PartnersSection />

      {/* 14. Carreiras / Faça parte */}
      <CareersSection />

      {/* 15. Trust Center */}
      <TrustCenterSection />

      {/* 16. CTA Final */}
      <FinalCTA />
    </div>
  );
};

export default HomeContent;

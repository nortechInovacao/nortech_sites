import type { Translations } from './pt-BR';
import { es } from './es';

// Espanol Latino - variante regional de Latinoamerica
// Hereda todo de es.ts (Espana) y sobreescribe con usos latinoamericanos (ustedes).
export const esLA: Translations = {
  ...es,
  hero: {
    ...es.hero,
    badge: "Nortech Inovacao - Sao Luis, MA - Servicio Internacional",
    stat4Value: "Latinoamerica",
    stat4Label: "Presencia Regional",
  },
  about: {
    ...es.about,
    card4Desc: "Proteccion cibernetica, Pentest, cumplimiento LGPD y continuidad.",
  },
  synergy: {
    ...es.synergy,
    subtitle: "No necesitas contratar o gestionar cada area por separado. Nortech organiza y coordina la combinacion exacta de especialidades necesarias para resolver tu desafio.",
    footerTitle: "Tu empresa trata con un solo punto de contacto y un unico liderazgo tecnico.",
    footerCta: "Construye el blueprint de tu proyecto",
    steps: [
      { title: "Design Studio", desc: "Mapeo de experiencia, investigacion de usuarios y creacion del Design System de la plataforma." },
      { title: "Software", desc: "Ingenieria de arquitectura web/mobile, creacion de APIs robustas y microservicios." },
      { title: "AI", desc: "Integracion de inteligencia predictiva, automatizacion de flujos y agentes de datos." },
      { title: "Cloud", desc: "Orquestacion de entorno de alta disponibilidad con escalabilidad automatica." },
      { title: "Cyber Security", desc: "Blindaje de datos, Pentest, gestion Zero Trust y auditoria LGPD." },
      { title: "Data Analytics", desc: "Monitoreo en tiempo real de los KPIs del negocio con BI predictivo." },
    ]
  },
  wizard: {
    ...es.wizard,
    step1Label: "1. ¿Que quieres hacer?",
    step2Label: "2. ¿Cual es el tamano de la operacion?",
    step3Label: "3. ¿Que ya tienes?",
    resultTitle: "Posibles areas de Nortech para tu proyecto",
    resultNote: "Este diagnostico es un punto de partida para entender tu contexto tecnico y de negocio.",
    actions: [
      { id: "criar", label: "Crear", desc: "Nuevo sistema, portal o aplicacion" },
      { id: "melhorar", label: "Mejorar", desc: "Refactorizacion y evolucion de sistema existente" },
      { id: "automatizar", label: "Automatizar", desc: "Procesos manuales y robots operacionales" },
      { id: "proteger", label: "Proteger", desc: "Seguridad de datos y cumplimiento LGPD" },
      { id: "analisar", label: "Analizar", desc: "Inteligencia de datos y dashboards" },
      { id: "lancar", label: "Lanzar", desc: "Lanzar nuevo producto o MVP al mercado" },
    ],
  },
  cases: {
    ...es.cases,
    subtitle: "Conoce como nuestros equipos conectan infraestructura, codigo e inteligencia para resolver desafios concretos del mercado.",
  },
  building: {
    ...es.building,
    subtitle: "Expandimos nuestro ecosistema con transparencia. Sigue la madurez de nuestros frentes tecnologicos.",
  },
  investment: {
    ...es.investment,
    pillars: [
      { title: "Time-to-Market Acelerado", desc: "Aprovechamiento de modulos y componentes pre-estructurados de nuestros 17 ecosistemas, reduciendo el tiempo de desarrollo hasta en un 50%." },
      { title: "Eficiencia de Capital", desc: "Estructura bajo demanda que elimina costos fijos excesivos con contrataciones puntuales, optimizando la asignacion de inversiones." },
      { title: "Escalabilidad Modular", desc: "Arquitectura disenada para crecer continuamente: empieza con un MVP o modulo de red y expande hacia IA, Cloud y Cyber Security segun la demanda." },
      { title: "Gobernanza & Propiedad", desc: "Codigo de alta calidad, cumplimiento estricto con LGPD y documentacion tecnica completa entregada al cliente." },
    ]
  },
  impact: {
    ...es.impact,
    factors: [
      { title: "Servicio Multidisciplinario Unificado", desc: "Tu empresa dialoga con un unico liderazgo tecnico capaz de integrar ingenieria de software, infraestructura de redes, nube e IA sin tercerizacion fragmentada." },
      { title: "Sustentacion Continua NOC 24/7", desc: "Garantia de operacion con soporte tecnico dedicado, monitoreo preventivo de disponibilidad y plan de contingencia para infraestructuras criticas." },
      { title: "Origen Regional con Ambicion Nacional", desc: "Nacida en Maranhao con sede en Sao Luis, Nortech combina costos altamente competitivos con capacidad de atencion de estandar nacional." },
    ]
  },
  investors: {
    ...es.investors,
    title: "Crece e invierte junto a Nortech.",
    tracks: [
      { type: "Para Clientes Corporativos", action: "Squads Dedicados & Proyectos Turnkey", description: "Contratacion de equipos especializados y proyectos completos a medida con garantia de SLA y sustentacion continua.", cta: "Solicitar Propuesta Ejecutiva", href: "/contatos?tipo=corporativo" },
      { type: "Para Inversores & Fondos", action: "Co-Inversion & Expansion Hub", description: "Espacio para inversores angel, fondos de VC y socios estrategicos para participar en la expansion de los ecosistemas de Nortech.", cta: "Hablar con Liderazgo Ejecutivo", href: "/contatos?tipo=investidor" },
      { type: "Para Startups & Integradores", action: "Aceleracion & Co-Desarrollo", description: "Conexion de productos y soluciones de terceros a la arquitectura distribuida y catalogo de clientes de Nortech.", cta: "Conocer Programa de Alianza", href: "/contatos?tipo=parceria" },
    ]
  },
  brasil: {
    ...es.brasil,
    badge: "Origen & Alcance Nacional",
    title: "De Maranhao para Brasil.",
    subtitle: "Nortech nace en Maranhao con una vision nacional: construir soluciones, conectar talentos y participar de la evolucion tecnologica de empresas y organizaciones en diferentes regiones del pais.",
    step3Title: "Brasil",
    step3Sub: "Atencion & Alianzas Nacionales",
  },
  careers: {
    ...es.careers,
    badge: "Unete al Equipo",
    title: "Construye la proxima fase de Nortech con nosotros.",
    subtitle: "Buscamos profesionales y socios apasionados por ingenieria, productos de alta disponibilidad y soluciones reales.",
  },
  trust: {
    ...es.trust,
    dpoContact: "Hablar con Oficial de Datos (DPO)",
    pillars: [
      { title: "Cumplimiento LGPD", desc: "Tratamiento responsable de datos personales con directrices claras de privacidad y consentimiento." },
      { title: "Seguridad de la Informacion", desc: "Cifrado en transito y en reposo, politicas estrictas de control de acceso y rutinas defensivas." },
      { title: "Backup & Continuidad", desc: "Rutinas de copias de seguridad automatizadas y planes de contingencia tecnica operacional." },
      { title: "Gobernanza & Terminos", desc: "Transparencia en contratos, niveles de servicio (SLA) bien definidos y politicas de uso accesibles." },
    ]
  },
  cta: {
    ...es.cta,
    title: "¿Tienes un problema, una idea o un proyecto?",
    subtitle: "Entendamos que necesitas y encontremos el mejor camino tecnologico.",
  },
  footer: {
    ...es.footer,
    location: "Sao Luis - MA | Servicio para Latinoamerica",
  },
};

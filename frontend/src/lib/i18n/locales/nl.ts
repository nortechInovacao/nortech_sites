import type { Translations } from './pt-BR';

export const nl: Translations = {
  header: {
    nav: { home: "Home", about: "Over ons", services: "Diensten", ecosystems: "Ecosystemen", ecosystemsBadge: "17", ecosystemsSubtitle: "Nortech Business Units & Ecosystemen", ecosystemsCatalog: "Bekijk volledige catalogus →", network: "Nortech Netwerk", plans: "Pakketten", contact: "Contact", clientArea: "Klantenomgeving", openMenu: "Open menu" },
    mobile: { home: "Home", about: "Over Nortech", services: "Diensten", ecosystems: "Bekijk alle 17 Ecosystemen", network: "Nortech Netwerk (Infra & Support)", plans: "Zakelijke Pakketten", blog: "Blog & Nieuws", careers: "Vacatures", contact: "Neem contact op", clientPortal: "Toegang Klantenomgeving" },
  },
  hero: {
    badge: "Nortech Inovação · São Luís, MA & Landelijke Service",
    headline1: "Technologie om echte", headline2: "problemen om te zetten in oplossingen.",
    subtitle: "Nortech Inovação verbindt software, kunstmatige intelligentie, infrastructuur, data en beveiliging om technologische oplossingen voor bedrijven te ontwikkelen.",
    btnKnow: "Ontdek Nortech", btnContact: "Praat met Nortech",
    stat1Label: "Verbonden Specialismen", stat2Label: "Maatwerk Projecten", stat3Value: "Kritische SLA", stat3Label: "Support & NOC 24/7", stat4Value: "Brazilië", stat4Label: "Nationale Dekking",
  },
  about: {
    badge: "Institutionele Visie", title: "Wat is Nortech?",
    p1: "Nortech is een technologie- en innovatiebedrijf dat verschillende specialismen samenbrengt om digitale oplossingen te creëren.",
    p2: "In plaats van in één enkel vakgebied te werken, bouwen we een ecosysteem waarin software, AI, data, infrastructuur en beveiliging samenwerken.",
    highlight1: "We zijn niet zomaar een softwarehuis.", highlight2: "We zijn een technologische structuur gebouwd om mensen, kennis en oplossingen te verbinden.",
    card1Title: "Software Engineering", card1Desc: "Ontwikkeling van robuuste systemen, portalen, API's en microservices.",
    card2Title: "Intelligentie & Data", card2Desc: "Voorspellende modellen, conversationele agenten en data-engineering.",
    card3Title: "Infrastructuur & Netwerken", card3Desc: "Gestructureerde bekabeling, servers, IP-telefonie en NOC-ondersteuning.",
    card4Title: "Beveiliging & Governance", card4Desc: "Cyberbeveiliging, pentesten, LGPD/GDPR-naleving en continuïteit.",
  },
  audience: {
    badge: "Multisectorale Werking", title: "Technologie voor verschillende behoeften.", subtitle: "We structureren teams en oplossingen afgestemd op de schaal van elke operatie.",
    items: [
      { title: "Bedrijven", badge: "Corporatief", description: "Geïntegreerde systemen, procesautomatisering, veerkrachtige infrastructuur en cyberbeveiliging." },
      { title: "Startups", badge: "Innovatie & Schaal", description: "Snelle MVP-ontwikkeling, schaalbare digitale architectuur en groeiondersteuning." },
      { title: "Ondernemers", badge: "Nieuwe Ideeën", description: "Idee-validatie, bouw van functionele prototypen en advies." },
      { title: "Freelancers", badge: "Directe Oplossingen", description: "Hoogwaardige webportalen en routine-automatisering." },
      { title: "Organisaties", badge: "Publieke Sector", description: "Technologie voor sociale impact, WCAG-toegankelijkheid en slimme steden." },
    ]
  },
  ecosystems: { badge: "Specialismen Ecosysteem", title: "Een ecosysteem van specialismen.", subtitle: "Nortech brengt verschillende technologie-units samen.", learnMore: "Bekijk specialisme →" },
  synergy: {
    badge: "Specialismen Integratie", title: "Eén oplossing kan meerdere specialismen omvatten.", subtitle: "U hoeft niet elk vakgebied apart te beheren. Nortech coördineert het geheel.",
    exampleLabel: "Praktijkvoorbeeld", exampleTitle: "Ontwikkeling van een Intelligent Bedrijfsplatform", coordination: "Nortech Geünificeerde Coördinatie",
    footerTitle: "Uw bedrijf communiceert met één enkel technisch aanspreekpunt.", footerSub: "We elimineren communicatieruis tussen verschillende leveranciers.", footerCta: "Maak uw projectblauwdruk",
    steps: [
      { title: "Design Studio", desc: "User experience en Design System." },
      { title: "Software", desc: "Web/Mobiel architectuur en API's." },
      { title: "AI", desc: "Voorspellende intelligentie en automatisering." },
      { title: "Cloud", desc: "Hoogbeschikbare cloud-omgeving." },
      { title: "Cybersecurity", desc: "Databeveiliging en audits." },
      { title: "Data Analytics", desc: "Real-time KPI monitoring." },
    ]
  },
  wizard: {
    badge: "Diagnosetool", title: "Bouw uw oplossing", subtitle: "Kies uw scenario en ontdek de aanbevolen combinatie.",
    step1Label: "1. Wat wilt u doen?", step2Label: "2. Wat is de omvang?", step3Label: "3. Wat heeft u al?",
    resultLabel: "Analyse Resultaat", resultTitle: "Mogelijke Nortech-gebieden", resultNote: "Deze diagnose is het vertrekpunt om uw context te begrijpen.", resultCta: "Vraag een offerte aan",
    actions: [
      { id: "criar", label: "Maken", desc: "Nieuw systeem of app" },
      { id: "melhorar", label: "Verbeteren", desc: "Optimalisatie van bestaand systeem" },
      { id: "automatizar", label: "Automatiseren", desc: "Processen en robots" },
      { id: "proteger", label: "Beveiligen", desc: "Databeveiliging en privacy" },
      { id: "analisar", label: "Analyseren", desc: "Data-intelligentie en dashboards" },
      { id: "lançar", label: "Lanceren", desc: "Nieuw product op de markt brengen" },
    ],
    sizes: [
      { id: "autonomo", label: "Professional / Freelancer" },
      { id: "pequena", label: "Kleine Onderneming" },
      { id: "empresa", label: "Middelgroot / Groot Bedrijf" },
      { id: "organizacao", label: "Organisatie / Publieke Sector" },
    ],
    assets: [
      { id: "ideia", label: "Alleen een Idee" },
      { id: "prototipo", label: "Prototype of Ontwerp" },
      { id: "existente", label: "Werkend Systeem" },
      { id: "infraestrutura", label: "Netwerkinfrastructuur" },
      { id: "dados", label: "Opgebouwde Database" },
    ],
  },
  cases: {
    badge: "Echte Cases", title: "Technologie toegepast op echte problemen.", subtitle: "Ontdek hoe we code, infrastructuur en AI verbinden.",
    problemLabel: "Probleem:", solutionLabel: "Oplossing:", resultLabel: "Resultaat:", techLabel: "Gebruikte Technologieën:",
    items: [
      { title: "Herstructurering Industrieel Netwerk", client: "Industriële Sector", problema: "Instabiele communicatie in de fabriek.", solucao: "Cat6A bekabeling en glasvezel backbone.", resultado: "Stabiele netwerkverbinding." },
      { title: "Management Platform met AI Agent", client: "Logistiek & Transport", problema: "Moeizame handmatige afhandeling van tickets.", solucao: "SaaS-portaal met AI-assistent.", resultado: "Snellere responstijd en automatisering." },
    ]
  },
  building: {
    badge: "Continu Ontwikkeling", title: "De toekomst van Nortech wordt nu gebouwd.", subtitle: "Volg de volwassenheid van onze technologieën.",
    stages: ["Idee", "Onderzoek", "Prototype", "MVP", "Pilot", "In Operation"],
    items: [
      { name: "Netwerken & NOC 24/7", category: "Nortech Network", stage: "In Operation", description: "Infrastructuur en serverbeheer." },
      { name: "SaaS Software Engineering", category: "Nortech Software", stage: "In Operation", description: "Bedrijfsportalen en microservices." },
      { name: "AI Agenten & RAG", category: "Nortech AI", stage: "Pilot", description: "Conversationele AI-modellen." },
      { name: "Industriële Digital Twins", category: "Industry 4.0", stage: "MVP", description: "Virtuele modellering van productielijnen." },
      { name: "IoT in de Landbouw", category: "AgroTech", stage: "Prototype", description: "Bodem- en weersensoren." },
      { name: "Smart Cities", category: "Smart Cities", stage: "Onderzoek", description: "Slimme stadsbeheer oplossingen." },
    ]
  },
  investment: {
    badge: "Waarde-propositie", title: "Waarom bedrijven voor Nortech kiezen.", subtitle: "Gedisciplineerde engineering en flexibiliteit.",
    pillars: [
      { title: "Snellere Time-to-Market", desc: "Hergebruik van modules verkort de ontwikkeltijd met 50%." },
      { title: "Kapitaalefficiëntie", desc: "On-demand structuur die vaste kosten verlaagt." },
      { title: "Modulaire Schaalbaarheid", desc: "Architectuur ontworpen om mee te groeien." },
      { title: "Eigenaarschap", desc: "Hoge kwaliteit code met volledig eigendom voor de klant." },
    ]
  },
  impact: {
    badge: "Operationeel Succes", title: "Engineering die voorspelbare resultaten levert.", subtitle: "Strikte kwaliteitsbewaking en oplevering.",
    factors: [
      { title: "Eén Geïntegreerd Team", desc: "Eén technisch leider voor software, netwerk en AI." },
      { title: "24/7 Ondersteuning", desc: "Continue monitoring en ondersteuning." },
      { title: "Nationale Standaarden", desc: "Wereldklasse kwaliteit tegen concurrerende tarieven." },
    ]
  },
  investors: {
    badge: "Kansen", title: "Groei en investeer samen met Nortech.", subtitle: "Transparante samenwerkingsmodellen.",
    tracks: [
      { type: "Voor Bedrijven", action: "Toegewijde Squads & Turnkey Projecten", description: "Gespecialiseerde teams voor uw project.", cta: "Vraag voorstel aan", href: "/contatos?tipo=corporativo" },
      { type: "Voor Investeerders", action: "Co-Investeringen", description: "Neem deel aan onze groei.", cta: "Neem contact op", href: "/contatos?tipo=investidor" },
      { type: "Voor Startups", action: "Acceleratie", description: "Verbind uw product met onze architectuur.", cta: "Bekijk mogelijkheden", href: "/contatos?tipo=parceria" },
    ]
  },
  brasil: {
    badge: "Herkomst & Bereik", title: "Van Maranhão naar de Wereld.", subtitle: "Landelijke en internationale dekking.",
    locationTitle: "São Luís — Hoofdkantoor", locationDesc: "Ons hoofdkantoor is gevestigd in São Luís.",
    expansionLabel: "Groeipad", step1Title: "São Luís — MA", step1Sub: "Engineering Centrum", step2Title: "Regionaal", step2Sub: "Innovatie Hub", step3Title: "Landelijk & Wereldwijd", step3Sub: "Nationale & Internationale Partners",
  },
  careers: {
    badge: "Werken bij Nortech", title: "Bouw mee aan de toekomst van Nortech.", subtitle: "We zoeken gedreven engineers en specialisten.", cta: "Solliciteer direct",
    tracks: ["Developer / Engineer", "Designer / UX & UI", "Netwerk / IT Specialist", "Consultant"]
  },
  trust: {
    badge: "Trust Center", title: "Beveiliging en verantwoordelijkheid staan voorop.", subtitle: "Integriteit en privacy zijn ingebouwd.",
    privacyPolicy: "Privacybeleid", termsOfUse: "Algemene Voorwaarden", dpoContact: "Contact DPO",
    pillars: [
      { title: "GDPR / Privacy Compliance", desc: "Zorgvuldige omgang met persoonsgegevens." },
      { title: "Informatiebeveiliging", desc: "Versleuteling en strikte toegangscontrole." },
      { title: "Back-up & Continuïteit", desc: "Geautomatiseerde back-ups." },
      { title: "Transparante Voorwaarden", desc: "Duidelijke afspraken en SLA." },
    ]
  },
  cta: {
    title: "Heeft u een vraag, idee of project?", subtitle: "Laten we samen de beste technologische weg vinden.",
    btn1: "Praat met Nortech", btn2: "Ik heb een idee", btn3: "Word partner",
  },
  footer: {
    description: "Modulair enterprise technologieplatform. Software engineering, AI, netwerken en cybersecurity.",
    location: "São Luís — MA | Landelijke Service", noc: "NOC Centrum 24/7: 0800 591 0420", copyright: "Alle rechten voorbehouden.",
  },
};

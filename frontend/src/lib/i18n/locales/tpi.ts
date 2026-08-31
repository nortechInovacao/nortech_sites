import type { Translations } from './pt-BR';

export const tpi: Translations = {
  header: {
    nav: { home: "Ples Blong Stat", about: "Abaut Nortech", services: "Ol Sevis", ecosystems: "Ol Ekosistem", ecosystemsBadge: "17", ecosystemsSubtitle: "Nortech Bisnis Yunit & Ekosistem", ecosystemsCatalog: "Lukim olgeta samting →", network: "Nortech Netwok", plans: "Ol Plan", contact: "Kuntak", clientArea: "Ples Blong Kastoma", openMenu: "Opim Menyu" },
    mobile: { home: "Ples Blong Stat", about: "Abaut Nortech", services: "Ol Sevis", ecosystems: "Lukim olgeta 17 Ekosistem", network: "Nortech Netwok (Infra & Sapot)", plans: "Kompani Plan", blog: "Blog & Nius", careers: "Ol Wok", contact: "Kuntak Mipela", clientPortal: "Ples Blong Kastoma Portal" },
  },
  hero: {
    badge: "Nortech Inovação · São Luís, MA & Nasionel Sapot",
    headline1: "Teknolozi blong senisim",
    headline2: "ol samting i hat i go long gutpela rot.",
    subtitle: "Nortech Inovação i bungim softwe, ai, netwok, data, sekuriti na ol arapela gutpela samting blong mekim ol gutpela solusen blong ol kompani.",
    btnKnow: "Faindim Nortech", btnContact: "Stori Wantaim Nortech",
    stat1Label: "Ol Gutpela Wok", stat2Label: "Kastom Prozek", stat3Value: "Kritikol SLA", stat3Label: "Sapot & NOC 24/7", stat4Value: "Brasil", stat4Label: "MA As na Nasionel Lukluk",
  },
  about: {
    badge: "Kompani Lukluk", title: "Wanem emi Nortech?",
    p1: "Nortech emi wanpela teknolozi na inovesen kompani we i bungim kain kain save blong mekim ol nupela samting long kompiuta.",
    p2: "Mipela i no wok long wanpela eria tasol. Mipela i wokim wanpela sistem we softwe, AI, data, netwok, sekuriti na desain i wok hamamas wantaim.",
    highlight1: "Mipela i no softwe haus tasol.", highlight2: "Mipela emi wanpela teknolozi komunity blong bungim ol manmeri, save na solusen.",
    card1Title: "Softwe Enziniring", card1Desc: "Mekan ol strongpela sistem, portal, API na mikrosevis.",
    card2Title: "AI & Data", card2Desc: "Luksave pasin blong tumora, stori wantaim ai na data enziniring.",
    card3Title: "Netwok & Infra", card3Desc: "Kebol wok, seva, IP fon na NOC sapot.",
    card4Title: "Sekuriti & Lo", card4Desc: "Kompiuta banis, Pentest, LGPD lo na wok i no ken stop.",
  },
  audience: {
    badge: "Planti Sektas Wok", title: "Teknolozi blong olgeta kain taim na nid.", subtitle: "Mipela i mekim ol tim na solusen i stret wantaim hamas yu bikpela.",
    items: [
      { title: "Ol Kompani", badge: "Kompani", description: "Bungim ol sistem, mekim wok i go kwik, gutpela netwok na data sekuriti." },
      { title: "Nupela Kompani (Startups)", badge: "Inovesen & Kamap Bikpela", description: "Mekim MVP kwiktaim, gutpela kompiuta rot na sapotim gru." },
      { title: "Ol Bisnis Manmeri", badge: "Nupela Aidea", description: "Skelim aidea, mekim nambawan samting na kompiuta stori." },
      { title: "Ol Wokman Huset", badge: "Stretpela Solusen", description: "Gutpela веб-portal, otomesen na kastam kompiuta sevis." },
      { title: "Ol Sosiati / Gavman", badge: "Pablik Sektas", description: "Teknolozi blong halivim ol manmeri, WCAG isi lukluk na bikpela taun prozek." },
    ]
  },
  ecosystems: { badge: "Ekosistem Save", title: "Wanpela ekosistem blong save.", subtitle: "Nortech i bungim ol yunit blong wok hamamas wantaim o ol yet.", learnMore: "Lukim dispela save →" },
  synergy: {
    badge: "Bungim Ol Save", title: "Wanpela solusen i ken gat planti save insait.", subtitle: "Yu no mas peim planti arapela kompani. Nortech i stretim olgeta save yu nidim.",
    exampleLabel: "Eksampl Wok", exampleTitle: "Mekim Wanpela Gutpela Kompani Platform", coordination: "Nortech Wanpela Hetman",
    footerTitle: "Kompani blong yu i stori wantaim wanpela hetman tasol.", footerSub: "Mipela i rausim ol kros stori namel long planti arapela bisnis.", footerCta: "Mekim planti blong prozek blong yu",
    steps: [
      { title: "Desain Studio", desc: "Skelim yusa samting na mekim platform desain." },
      { title: "Softwe", desc: "Mekim веб/mofael rot, strongpela APIs." },
      { title: "AI", desc: "Bungim AI save na otomesen wok." },
      { title: "Klaud", desc: "Bosim gutpela klaud ples i no ken bagarap." },
      { title: "Kompiuta Banis", desc: "Banisim data, Pentest na lo tseka." },
      { title: "Data Analitiks", desc: "Lukim ol KPI namba long stretpela taim." },
    ]
  },
  wizard: {
    badge: "Mekim Luksave Zana", title: "Mekim Solusen Blong Yu", subtitle: "Makim rot blong yu na lukim wanem Nortech eria i gutpela.",
    step1Label: "1. Yu laik mekim wanem?", step2Label: "2. Hamas bikpela wok blong yu?", step3Label: "3. Yu gat wanem pasin pinis?",
    resultLabel: "Skelim Kamap", resultTitle: "Nortech eria blong prozek blong yu", resultNote: "Dispela luksave emi nambawan step blong mipela i savim yu.", resultCta: "Askim bilong teknolozi prais",
    actions: [
      { id: "criar", label: "Mekim Nupela", desc: "Nupela sistem, portal o app" },
      { id: "melhorar", label: "Mekim Gutpela", desc: "Stretim na mekim gutpela sistem bilong bipo" },
      { id: "automatizar", label: "Mekim Kwik (Otomet)", desc: "Mekim wok i no mas yusim han" },
      { id: "proteger", label: "Banisim", desc: "Data sekuriti na lo banis" },
      { id: "analisar", label: "Skelim", desc: "Data save na dashbodi" },
      { id: "lançar", label: "Kisim i go Aut", desc: "Putim nupela samting long maket" },
    ],
    sizes: [
      { id: "autonomo", label: "Wanpela Wokman" },
      { id: "pequena", label: "Likit Kompani" },
      { id: "empresa", label: "Bikpela Kompani" },
      { id: "organizacao", label: "Gavman / Pablik" },
    ],
    assets: [
      { id: "ideia", label: "Aidea Tasol" },
      { id: "prototipo", label: "Draft o Masta Lukluk" },
      { id: "existente", label: "Sistem i Wok i Stap" },
      { id: "infraestrutura", label: "Netwok Kebol & Seva" },
      { id: "dados", label: "Bikpela Data Hifap" },
    ],
  },
  cases: {
    badge: "Trupela Stori Wok", title: "Teknolozi i wok long trupela hevi.", subtitle: "Lukim olsem wanem tim blong mipela i bungim netwok, softwe na AI.",
    problemLabel: "Hevi:", solutionLabel: "Solusen:", resultLabel: "Kamap:", techLabel: "Yusim Teknolozi:",
    items: [
      { title: "Stretim Netwok Kebol long Indastri Ples", client: "Indastri & Simen Sektas", problema: "Faktori na ofis netwok i pundaun oltaim.", solucao: "Cat6A kebol, faba optik na Fluke sekitifiket.", resultado: "Gutpela netwok i no save pundaun moa." },
      { title: "Manezmen Platform wantaim AI Sapot", client: "Kargo Transport", problema: "Sapot tikit i hat long bungim na ol kar i lus rot.", solucao: "SaaS portal wantaim praivet AI blong halivim ol drayva.", resultado: "Wok i go kwik na tikit i stap long wanpela ples." },
    ]
  },
  building: {
    badge: "Wok i Go Mores", title: "Nortech tumora i kamap nau.", subtitle: "Mipela i mekim ekosistem i kamap bikpela Wantaim klia pasin.",
    stages: ["Aidea", "Risas", "Draft", "MVP", "Test Wok", "Wok i Stap"],
    items: [
      { name: "Netwok & NOC/SOC 24/7 Sapot", category: "Nortech Network", stage: "Wok i Stap", description: "Infra prozek, kebol wok na seva bosim." },
      { name: "SaaS Softwe Enziniring", category: "Nortech Software", stage: "Wok i Stap", description: "Kompani portal na mikrosevis." },
      { name: "AI Mawakala & RAG", category: "Nortech AI", stage: "Test Wok", description: "AI blong ridim praivet pepa na halivim wok." },
      { name: "Indastri Digitol Twins", category: "Industry 4.0", stage: "MVP", description: "Faktori mashin luksave piksa long kompiuta." },
      { name: "Gaden IoT Sensas", category: "AgroTech", stage: "Draft", description: "Gaden graun na sun/rain luksave blong gaden." },
      { name: "Taun Lait na Trafik Bosim", category: "Smart Cities", stage: "Risas", description: "Longwe bosim taun lait na trafik rot." },
    ]
  },
  investment: {
    badge: "Guisave & Bisnis", title: "Bilong wanem kompani i makim Nortech.", subtitle: "Mipela i bungim strongpela enziniring wantaim gutpela ekosistem.",
    pillars: [
      { title: "Kwik Kisim i Go Maket", desc: "Yusim ol redi modul blong pundaunim taim long 50%." },
      { title: "Moni Wok Gut", desc: "No mas peim nating fiksis kost." },
      { title: "Gru Olsem Yu Laik", desc: "Stat liklik na mekim kamap bikpela bihain." },
      { title: "Govenans & Papa Pasin", desc: "Gutpela kompiuta kod na masta pepa i go long kastoma." },
    ]
  },
  impact: {
    badge: "Wok Gut Masta Rot", title: "Enziniring i mekim gutpela kamap.", subtitle: "Mipela i gat strongpela kompiuta lo blong mekim wok i kamap stret.",
    factors: [
      { title: "Wanpela Wok Ples Tasol", desc: "Stori wantaim wanpela hetman bilong olgeta eria." },
      { title: "24/7 Sapot Ol Taim", desc: "Kompiuta banis na lukautim seva 24 ghanta." },
      { title: "Nasionel & VOS Maka", desc: "Likit moni tasol gutpela nasionel verson maka." },
    ]
  },
  investors: {
    badge: "Sansa & Kamap Bikpela", title: "Gru na putim moni wantaim Nortech.", subtitle: "Klia rot blong ol kompani na moni manmeri.",
    tracks: [
      { type: "Blong Kompani Kastoma", action: "Tim & Turnkey Prozek", description: "Kisim tim blong wokim olgeta samting blong yu.", cta: "Askim Executive Peper", href: "/contatos?tipo=corporativo" },
      { type: "Blong Moni Manmeri (Investors)", action: "Bung Moni & Expansion", description: "Bung wantaim long mekim Nortech i kamap bikpela.", cta: "Stori wantaim Hetman", href: "/contatos?tipo=investidor" },
      { type: "Blong Startups", action: "Mekim Kwik & Bung Wok", description: "Bungim samting blong yu i go insait long Nortech netwok.", cta: "Lukim Pasin Blong Bung", href: "/contatos?tipo=parceria" },
    ]
  },
  brasil: {
    badge: "As Ples & Nasionel Wok", title: "Kisim long Maranhão i go long Olgata Ples.", subtitle: "Nortech i kamap long Maranhão wantaim lukluk i go long olgeta hap.",
    locationTitle: "São Luís — Maranhão", locationDesc: "Het ofis i stap long São Luís, na mipela i wok long longwe rot tu.",
    expansionLabel: "Rot Blong Gru", step1Title: "São Luís — MA", step1Sub: "Het Ofis & Enziniring", step2Title: "Maranhão", step2Sub: "Inovesen Hub", step3Title: "Nasionel & World", step3Sub: "Olgeta Hap Sapota",
  },
  careers: {
    badge: "Kam Insait long Tim", title: "Wokim Nortech tumora wantaim mipela.", subtitle: "Mipela i painim ol wokmanmeri i laikim enziniring na trupela solusen.", cta: "Mi laik kam insait",
    tracks: ["Softwe Dev", "UX/UI Desaina", "Netwok IT Man", "Teknolozi Konsaltan"]
  },
  trust: {
    badge: "Trast Ples & Lo", title: "Sekuriti na lo emi haf blong samting blong mipela.", subtitle: "Mipela i lukautim data sekuriti na praivesi oltaim.",
    privacyPolicy: "Praivesi Lo", termsOfUse: "Matamut Lo", dpoContact: "Stori wantaim DPO Data Man",
    pillars: [
      { title: "LGPD/Praivesi Lo Compliance", desc: "Gutpela pasin long lukautim manmeri data." },
      { title: "Infomesen Sekuriti", desc: "Lokim data na lukautim pasin." },
      { title: "Bakup & Kontinuity", desc: "Otomet bakup kopi pepa." },
      { title: "Klia Kontrak Lo", desc: "Klia SLA na yusim lo." },
    ]
  },
  cta: {
    title: "Yu gat hevi, aidea o prozek?", subtitle: "Kam mipela i skelim na painim nambawan kompiuta rot.",
    btn1: "Stori Wantaim Nortech", btn2: "Mi gat Aidea", btn3: "Mi laik Bung Wok",
  },
  footer: {
    description: "Modula enterprise teknolozi platform. Softwe enziniring, AI, netwok na kompiuta banis.",
    location: "São Luís — MA | Nasionel Sapota", noc: "NOC Ofis 24/7: 0800 591 0420", copyright: "Olgeta raits i stap blong Nortech.",
  },
};

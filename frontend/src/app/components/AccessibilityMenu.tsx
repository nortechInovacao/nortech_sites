"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  Accessibility, 
  X, 
  Type, 
  Contrast, 
  Eye, 
  Megaphone, 
  Brain, 
  Sparkles,
  Search,
  Zap,
  RotateCcw,
  Navigation2,
  Volume2,
  VolumeX,
  SunMedium,
  Focus,
} from "lucide-react";
import Image from "next/image";
import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslation, LanguageCode } from "@/lib/i18n";

interface AccessibilityItem {
  icon: React.ReactNode;
  label: string;
  action: () => void;
  active?: boolean;
  danger?: boolean;
}

interface AccessibilityCategory {
  title: string;
  items: AccessibilityItem[];
}

// Translations map for the Accessibility Menu interface
const ACC_TRANSLATIONS: Record<string, {
  menuTitle: string;
  menuSubtitle: string;
  sosActive: string;
  catVision: string;
  catFilters: string;
  catAI: string;
  increaseText: string;
  decreaseText: string;
  dyslexiaFont: string;
  highContrast: string;
  invertColors: string;
  grayscale: string;
  readingGuide: string;
  highlightLinks: string;
  colorBlind: string;
  resetAll: string;
  narrativeOn: string;
  narrativeOff: string;
  zoomFocus: string;
  sosAlert: string;
  hoverNote: string;
  closeMenu: string;
  accessibilityLabel: string;
}> = {
  'pt-BR': {
    menuTitle: "Acessibilidade",
    menuSubtitle: "Tecnologia de Inclusão IA",
    sosActive: "🚨 MODO ALERTA ATIVO",
    catVision: "Visão & Tipografia",
    catFilters: "Filtros & Navegação",
    catAI: "IA & Funções Avançadas",
    increaseText: "Aumentar Texto",
    decreaseText: "Reduzir Texto",
    dyslexiaFont: "Modo Disléxico",
    highContrast: "Alto Contraste",
    invertColors: "Inverter Cores",
    grayscale: "Escala Cinza",
    readingGuide: "Guia Leitura",
    highlightLinks: "Destacar Links",
    colorBlind: "Deuteranopia",
    resetAll: "Resetar Tudo",
    narrativeOn: "IA Narrativa",
    narrativeOff: "Parar Voz IA",
    zoomFocus: "Zoom Focus",
    sosAlert: "ALERTA SOS",
    hoverNote: "Passe o mouse ou toque",
    closeMenu: "Fechar menu",
    accessibilityLabel: "Menu de Acessibilidade Nortech"
  },
  'en-US': {
    menuTitle: "Accessibility",
    menuSubtitle: "AI Inclusion Technology",
    sosActive: "🚨 SOS ALERT ACTIVE",
    catVision: "Vision & Typography",
    catFilters: "Filters & Navigation",
    catAI: "AI & Smart Tools",
    increaseText: "Increase Text",
    decreaseText: "Decrease Text",
    dyslexiaFont: "Dyslexia Mode",
    highContrast: "High Contrast",
    invertColors: "Invert Colors",
    grayscale: "Grayscale",
    readingGuide: "Reading Guide",
    highlightLinks: "Highlight Links",
    colorBlind: "Deuteranopia",
    resetAll: "Reset All",
    narrativeOn: "AI Voice Reader",
    narrativeOff: "Stop AI Voice",
    zoomFocus: "Zoom Magnifier",
    sosAlert: "SOS ALERT",
    hoverNote: "Hover or tap to open",
    closeMenu: "Close menu",
    accessibilityLabel: "Nortech Accessibility Menu"
  },
  'es': {
    menuTitle: "Accesibilidad",
    menuSubtitle: "Tecnología de Inclusión IA",
    sosActive: "🚨 ALERTA SOS ACTIVA",
    catVision: "Visión y Tipografía",
    catFilters: "Filtros y Navegación",
    catAI: "IA y Herramientas",
    increaseText: "Aumentar Texto",
    decreaseText: "Reducir Texto",
    dyslexiaFont: "Modo Disléxico",
    highContrast: "Alto Contraste",
    invertColors: "Invertir Colores",
    grayscale: "Escala de Grises",
    readingGuide: "Guía de Lectura",
    highlightLinks: "Resaltar Enlaces",
    colorBlind: "Deuteranopía",
    resetAll: "Restablecer Todo",
    narrativeOn: "Lector IA",
    narrativeOff: "Detener Voz IA",
    zoomFocus: "Lupa de Aumento",
    sosAlert: "ALERTA SOS",
    hoverNote: "Pase el ratón o toque",
    closeMenu: "Cerrar menú",
    accessibilityLabel: "Menú de Accesibilidad Nortech"
  },
  'es-LA': {
    menuTitle: "Accesibilidad",
    menuSubtitle: "Tecnología de Inclusión IA",
    sosActive: "🚨 ALERTA SOS ACTIVA",
    catVision: "Visión y Tipografía",
    catFilters: "Filtros y Navegación",
    catAI: "IA y Herramientas",
    increaseText: "Aumentar Texto",
    decreaseText: "Reducir Texto",
    dyslexiaFont: "Modo Disléxico",
    highContrast: "Alto Contraste",
    invertColors: "Invertir Colores",
    grayscale: "Escala de Grises",
    readingGuide: "Guía de Lectura",
    highlightLinks: "Resaltar Enlaces",
    colorBlind: "Deuteranopía",
    resetAll: "Restablecer Todo",
    narrativeOn: "Lector IA",
    narrativeOff: "Detener Voz IA",
    zoomFocus: "Lupa de Aumento",
    sosAlert: "ALERTA SOS",
    hoverNote: "Pase el cursor o toque",
    closeMenu: "Cerrar menú",
    accessibilityLabel: "Menú de Accesibilidad Nortech (Latinoamérica)"
  },
  'uk': {
    menuTitle: "Доступність",
    menuSubtitle: "Технологія Інклюзії ШІ",
    sosActive: "🚨 ТРИВОГА SOS АКТИВНА",
    catVision: "Зір та Типографіка",
    catFilters: "Фільтри та Навігація",
    catAI: "ШІ та Розумні Інструменти",
    increaseText: "Збільшити текст",
    decreaseText: "Зменшити текст",
    dyslexiaFont: "Режим для Дислексиків",
    highContrast: "Високий Контраст",
    invertColors: "Інверсія Кольорів",
    grayscale: "Відтінки Сірого",
    readingGuide: "Лінійка Читання",
    highlightLinks: "Підсвітити Посилання",
    colorBlind: "Дейтеранопія",
    resetAll: "Скинути Все",
    narrativeOn: "ШІ Озвучення",
    narrativeOff: "Зупинити ШІ",
    zoomFocus: "Екранна Лупа",
    sosAlert: "СИГНАЛ SOS",
    hoverNote: "Проведіть або натисніть",
    closeMenu: "Закрити меню",
    accessibilityLabel: "Меню Доступності Nortech"
  },
  'ru': {
    menuTitle: "Доступность",
    menuSubtitle: "Технология Инклюзии ИИ",
    sosActive: "🚨 ТРЕВОГА SOS АКТИВНА",
    catVision: "Зрение и Типографика",
    catFilters: "Фильтры и Навигация",
    catAI: "ИИ и Инструменты",
    increaseText: "Увеличить текст",
    decreaseText: "Уменьшить текст",
    dyslexiaFont: "Режим для Дислексиков",
    highContrast: "Высокий Контраст",
    invertColors: "Инверсия Цветов",
    grayscale: "Оттенки Серого",
    readingGuide: "Линейка Чтения",
    highlightLinks: "Подсветить Ссылки",
    colorBlind: "Дейтеранопия",
    resetAll: "Сбросить Все",
    narrativeOn: "ИИ Озвучка",
    narrativeOff: "Остановить ИИ",
    zoomFocus: "Экранная Лупа",
    sosAlert: "СИГНАЛ SOS",
    hoverNote: "Наведите или нажмите",
    closeMenu: "Закрыть меню",
    accessibilityLabel: "Меню Доступности Nortech"
  },
  'fr': {
    menuTitle: "Accessibilité",
    menuSubtitle: "Technologie d'Inclusion IA",
    sosActive: "🚨 ALERTE SOS ACTIVE",
    catVision: "Vision et Typographie",
    catFilters: "Filtres et Navigation",
    catAI: "IA et Outils Intelligents",
    increaseText: "Agrandir le Texte",
    decreaseText: "Réduire le Texte",
    dyslexiaFont: "Mode Dyslexique",
    highContrast: "Haut Constraste",
    invertColors: "Inverser les Couleurs",
    grayscale: "Niveaux de Gris",
    readingGuide: "Guide de Lecture",
    highlightLinks: "Surligner les Liens",
    colorBlind: "Deutéranopie",
    resetAll: "Tout Réinitialiser",
    narrativeOn: "Lecteur IA",
    narrativeOff: "Arrêter la Voix IA",
    zoomFocus: "Loupe Focus",
    sosAlert: "ALERTE SOS",
    hoverNote: "Survolez ou appuyez",
    closeMenu: "Fermer el menu",
    accessibilityLabel: "Menu d'Accessibilité Nortech"
  },
  'de': {
    menuTitle: "Barrierefreiheit",
    menuSubtitle: "KI-Inklusionstechnologie",
    sosActive: "🚨 SOS-ALARM AKTIV",
    catVision: "Sehen & Typografie",
    catFilters: "Filter & Navigation",
    catAI: "KI & Smart Tools",
    increaseText: "Text Vergrößern",
    decreaseText: "Text Verkleinern",
    dyslexiaFont: "Legasthenie-Modus",
    highContrast: "Hoher Kontrast",
    invertColors: "Farben Umkehren",
    grayscale: "Graustufen",
    readingGuide: "Lesehilfe",
    highlightLinks: "Links Hervorheben",
    colorBlind: "Deuteranopie",
    resetAll: "Alles Zurücksetzen",
    narrativeOn: "KI-Sprachleser",
    narrativeOff: "KI-Stimme Stoppen",
    zoomFocus: "Fokus-Lupe",
    sosAlert: "SOS-ALARM",
    hoverNote: "Berühren oder fahren",
    closeMenu: "Menü schließen",
    accessibilityLabel: "Nortech Barrierefreiheitsmenü"
  },
  'ro': {
    menuTitle: "Accesibilitate",
    menuSubtitle: "Tehnologie de Incluziune AI",
    sosActive: "🚨 MOD ALERTĂ ACTIV",
    catVision: "Viziune & Tipografie",
    catFilters: "Filtre & Navigație",
    catAI: "AI & Instrumente Inteligente",
    increaseText: "Mărește Textul",
    decreaseText: "Micșorează Textul",
    dyslexiaFont: "Mod Dislexic",
    highContrast: "Contrast Ridicat",
    invertColors: "Inversează Culorile",
    grayscale: "Scară de Gri",
    readingGuide: "Ghid de Lectură",
    highlightLinks: "Evidențiază Linkurile",
    colorBlind: "Deuteranopie",
    resetAll: "Resetează Tot",
    narrativeOn: "Narațiune AI",
    narrativeOff: "Oprește Vocea AI",
    zoomFocus: "Lupă Mărire",
    sosAlert: "ALERTĂ SOS",
    hoverNote: "Treceți cu cursorul",
    closeMenu: "Închide meniul",
    accessibilityLabel: "Meniu de Accesibilitate Nortech"
  },
  'pt-CV': {
    menuTitle: "Akesibilidadi",
    menuSubtitle: "Teknolojia di Inkluzon IA",
    sosActive: "🚨 MODO ALERTA ATIVU",
    catVision: "Vizon & Tipografia",
    catFilters: "Filtrus & Navegason",
    catAI: "IA & Ferramentas Intelijenti",
    increaseText: "Aumenta Testu",
    decreaseText: "Diminui Testu",
    dyslexiaFont: "Modo Disléxiku",
    highContrast: "Altu Kontrasti",
    invertColors: "Inverte Kores",
    grayscale: "Eskala Sinza",
    readingGuide: "Guia di Leitura",
    highlightLinks: "Destaka Links",
    colorBlind: "Deuteranopia",
    resetAll: "Reseta Tudu",
    narrativeOn: "IA Narativa",
    narrativeOff: "Para Voz IA",
    zoomFocus: "Zoom Lupa",
    sosAlert: "ALERTA SOS",
    hoverNote: "Pasa kursor ô toka",
    closeMenu: "Fetxa menu",
    accessibilityLabel: "Menu di Akesibilidadi Nortech"
  },
  'fil': {
    menuTitle: "Accessibilidad",
    menuSubtitle: "Teknolohiya ng Inklusyon ng AI",
    sosActive: "🚨 SOS ALERT AKTIBO",
    catVision: "Paningin at Tipograpiya",
    catFilters: "Mga Filter at Nabigasyon",
    catAI: "AI at Smart Tools",
    increaseText: "Lakihan ang Teksto",
    decreaseText: "Maliitin ang Teksto",
    dyslexiaFont: "Dyslexia Mode",
    highContrast: "Mataas na Kontras",
    invertColors: "I-invert ang Kulay",
    grayscale: "Grayscale",
    readingGuide: "Gabay sa Pagbasa",
    highlightLinks: "I-highlight ang Links",
    colorBlind: "Deuteranopia",
    resetAll: "I-reset Lahat",
    narrativeOn: "AI Tagapagsalita",
    narrativeOff: "Iparada ang AI Voice",
    zoomFocus: "Zoom Magnifier",
    sosAlert: "SOS ALERT",
    hoverNote: "I-hover o i-tap",
    closeMenu: "Isara ang menu",
    accessibilityLabel: "Menu ng Accessibility Nortech"
  },
  'th': {
    menuTitle: "การเข้าถึง",
    menuSubtitle: "เทคโนโลยีเพื่อความเท่าเทียมด้วย AI",
    sosActive: "🚨 โหมดแจ้งเตือน SOS ทำงาน",
    catVision: "การมองเห็นและตัวอักษร",
    catFilters: "ตัวกรองและการนำทาง",
    catAI: "AI และเครื่องมืออัจฉริยะ",
    increaseText: "ขยายขนาดข้อความ",
    decreaseText: "ลดขนาดข้อความ",
    dyslexiaFont: "โหมดอ่านสำหรับอ่านลำบาก",
    highContrast: "ความคมชัดสูง",
    invertColors: "สลับสี",
    grayscale: "โหมดสีเทา",
    readingGuide: "เส้นช่วยอ่าน",
    highlightLinks: "เน้นลิงก์และปุ่ม",
    colorBlind: "ตาบอดสี (Deuteranopia)",
    resetAll: "รีเซ็ตทั้งหมด",
    narrativeOn: "เสียงอ่าน AI",
    narrativeOff: "หยุดเสียง AI",
    zoomFocus: "แว่นขยาย",
    sosAlert: "แจ้งเตือน SOS",
    hoverNote: "วางเมาส์หรือแตะเพื่อเปิด",
    closeMenu: "ปิดเมนู",
    accessibilityLabel: "เมนูการเข้าถึง Nortech"
  },
  'hr': {
    menuTitle: "Pristupačnost",
    menuSubtitle: "Tehnologija AI Uključivosti",
    sosActive: "🚨 SOS UPOZORENJE AKTIVNO",
    catVision: "Vid i Tipografija",
    catFilters: "Filtri i Navigacija",
    catAI: "AI i Pametni Alati",
    increaseText: "Povećaj Tekst",
    decreaseText: "Smanji Tekst",
    dyslexiaFont: "Način za Disleksiju",
    highContrast: "Visoki Kontrast",
    invertColors: "Invertiraj Boje",
    grayscale: "Sive Tonovi",
    readingGuide: "Vodič za Čitanje",
    highlightLinks: "Istakni Veze",
    colorBlind: "Deuteranopija",
    resetAll: "Poništi Sve",
    narrativeOn: "AI Čitač Glasa",
    narrativeOff: "Zaustavi AI Glas",
    zoomFocus: "Povećalo Focus",
    sosAlert: "SOS UPOZORENJE",
    hoverNote: "Prijeđite mišem ili dodirnite",
    closeMenu: "Zatvori izbornik",
    accessibilityLabel: "Izbornik Pristupačnosti Nortech"
  },
  'bs': {
    menuTitle: "Pristupačnost",
    menuSubtitle: "Tehnologija AI Uključivosti",
    sosActive: "🚨 SOS UPOZORENJE AKTIVNO",
    catVision: "Vid i Tipografija",
    catFilters: "Filteri i Navigacija",
    catAI: "AI i Pametni Alati",
    increaseText: "Povećaj Tekst",
    decreaseText: "Smanji Tekst",
    dyslexiaFont: "Način za Disleksiju",
    highContrast: "Visoki Kontrast",
    invertColors: "Invertuj Boje",
    grayscale: "Sivi Tonovi",
    readingGuide: "Vodič za Čitanje",
    highlightLinks: "Istakni Linkove",
    colorBlind: "Deuteranopija",
    resetAll: "Poništi Sve",
    narrativeOn: "AI Glasovni Čitač",
    narrativeOff: "Zaustavi AI Glas",
    zoomFocus: "Lupa Focus",
    sosAlert: "SOS UPOZORENJE",
    hoverNote: "Pređite mišem ili dodirnite",
    closeMenu: "Zatvori meni",
    accessibilityLabel: "Meni Pristupačnosti Nortech"
  },
  'sr': {
    menuTitle: "Pristupačnost",
    menuSubtitle: "Tehnologija AI Uključivosti",
    sosActive: "🚨 SOS UPOZORENJE AKTIVNO",
    catVision: "Vid i Tipografija",
    catFilters: "Filteri i Navigacija",
    catAI: "AI i Pametni Alati",
    increaseText: "Povećaj Tekst",
    decreaseText: "Smanji Tekst",
    dyslexiaFont: "Režim za Disleksiju",
    highContrast: "Visoki Kontrast",
    invertColors: "Invertuj Boje",
    grayscale: "Sivi Tonovi",
    readingGuide: "Vodič za Čitanje",
    highlightLinks: "Istakni Linkove",
    colorBlind: "Deuteranopija",
    resetAll: "Poništi Sve",
    narrativeOn: "AI Glasovni Čitač",
    narrativeOff: "Zaustavi AI Glas",
    zoomFocus: "Lupa Focus",
    sosAlert: "SOS UPOZORENJE",
    hoverNote: "Pređite mišem ili dodirnite",
    closeMenu: "Zatvori meni",
    accessibilityLabel: "Meni Pristupačnosti Nortech"
  },
  'la': {
    menuTitle: "Accessibilitas",
    menuSubtitle: "Technologia Inclusionis AI",
    sosActive: "🚨 MONITIO SOS ACTIVATA",
    catVision: "Visio & Typographia",
    catFilters: "Filtra & Navigatio",
    catAI: "AI & Instrumenta Intellegentia",
    increaseText: "Auge Textum",
    decreaseText: "Minue Textum",
    dyslexiaFont: "Modus Dyslexiae",
    highContrast: "Altus Contrastus",
    invertColors: "Inverte Colores",
    grayscale: "Gradus Grisei",
    readingGuide: "Dux Legendi",
    highlightLinks: "Sublinea Nexus",
    colorBlind: "Deuteranopia",
    resetAll: "Zera Omnia",
    narrativeOn: "Lector Vocis AI",
    narrativeOff: "Siste Vocem AI",
    zoomFocus: "Lupa Focus",
    sosAlert: "MONITIO SOS",
    hoverNote: "Move murem vel tange",
    closeMenu: "Claude indicem",
    accessibilityLabel: "Index Accessibilitatis Nortech"
  },
  'pt-MO': {
    menuTitle: "Acessibilidade",
    menuSubtitle: "Tecnologia de Inclusão IA",
    sosActive: "🚨 MODO ALERTA ACTIVO",
    catVision: "Visão & Tipografia",
    catFilters: "Filtros & Navegação",
    catAI: "IA & Funções Avançadas",
    increaseText: "Aumentar Texto",
    decreaseText: "Reduzir Texto",
    dyslexiaFont: "Modo Disléxico",
    highContrast: "Alto Contraste",
    invertColors: "Inverter Cores",
    grayscale: "Escala Cinza",
    readingGuide: "Guia Leitura",
    highlightLinks: "Destacar Links",
    colorBlind: "Deuteranopia",
    resetAll: "Resetar Tudo",
    narrativeOn: "IA Narrativa",
    narrativeOff: "Parar Voz IA",
    zoomFocus: "Zoom Focus",
    sosAlert: "ALERTA SOS",
    hoverNote: "Passe o cursor ou toque",
    closeMenu: "Fechar menu",
    accessibilityLabel: "Menu de Acessibilidade Nortech Macau"
  }
};

const getLanguageTag = (lang: LanguageCode): string => {
  const map: Record<string, string> = {
    'pt-BR': 'pt-BR',
    'pt-PT': 'pt-PT',
    'pt-MO': 'pt-PT',
    'pt-CV': 'pt-PT',
    'en-US': 'en-US',
    'en-GB': 'en-GB',
    'en-AU': 'en-AU',
    'es': 'es-ES',
    'es-LA': 'es-419',
    'fr': 'fr-FR',
    'de': 'de-DE',
    'it': 'it-IT',
    'ru': 'ru-RU',
    'uk': 'uk-UA',
    'ro': 'ro-RO',
    'hr': 'hr-HR',
    'bs': 'bs-BA',
    'sr': 'sr-RS',
    'la': 'la',
    'fil': 'fil-PH',
    'th': 'th-TH',
    'tr': 'tr-TR',
    'nl': 'nl-NL',
    'zh-CN': 'zh-CN',
    'zh-TW': 'zh-TW',
    'ja': 'ja-JP',
    'ko': 'ko-KR',
    'ar': 'ar-SA',
    'hi': 'hi-IN',
    'he': 'he-IL',
    'sw': 'sw-KE',
  };
  return map[lang] || 'pt-BR';
};

const AccessibilityMenu = () => {
  const { language } = useTranslation();
  const t = ACC_TRANSLATIONS[language] || ACC_TRANSLATIONS['pt-BR'] || ACC_TRANSLATIONS['en-US'];

  const [isOpen, setIsOpen] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [invertColors, setInvertColors] = useState(false);
  const [dyslexiaFont, setDyslexiaFont] = useState(false);
  const [highlightLinks, setHighlightLinks] = useState(false);
  const [colorBlindMode, setColorBlindMode] = useState<string | null>(null);
  const [fontSize, setFontSize] = useState(100);
  const [isSirenActive, setIsSirenActive] = useState(false);
  const [isMenuFogo, setIsMenuFogo] = useState(false);
  
  // States for IA & Tools
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isReadingGuide, setIsReadingGuide] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isZoomActive, setIsZoomActive] = useState(false);

  // Hover timeout ref for smooth floating behavior
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 450);
  };

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Apply filters and styles to root
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    root.style.fontSize = `${fontSize}%`;

    if (dyslexiaFont) {
       body.classList.add('dyslexia-mode');
    } else {
       body.classList.remove('dyslexia-mode');
    }

    if (highlightLinks) {
      body.classList.add('focus-highlight-mode');
    } else {
      body.classList.remove('focus-highlight-mode');
    }

    let filter = "none";
    if (invertColors) filter = "invert(100%) hue-rotate(180deg)";
    else if (grayscale) filter = "grayscale(100%)";
    else if (highContrast) filter = "contrast(180%) brightness(110%) saturate(50%)";
    else if (colorBlindMode === 'deuteranopia') filter = "url('#deuteranopia')";
    else if (colorBlindMode === 'protanopia') filter = "url('#protanopia')";
    
    body.style.filter = filter;

    if (isMenuFogo) {
      body.classList.add('menu-fogo-active');
    } else {
      body.classList.remove('menu-fogo-active');
    }

    if (isZoomActive) {
      body.style.cursor = 'zoom-in';
    } else {
      body.style.cursor = '';
    }

  }, [grayscale, highContrast, invertColors, fontSize, dyslexiaFont, highlightLinks, colorBlindMode, isMenuFogo, isZoomActive]);

  // Mouse move tracking for guide and zoom
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // IA Narrativa (Text to Speech in active user language)
  const toggleNarrative = useCallback(() => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const mainContent = document.querySelector('main') || document.body;
    const textToRead = mainContent.innerText.slice(0, 5000);
    
    if (textToRead) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = getLanguageTag(language);
      utterance.rate = 1.05;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [isSpeaking, language]);

  // Siren / Emergency Alarm
  useEffect(() => {
    if (isSirenActive) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      const interval = setInterval(() => {
        const time = ctx.currentTime;
        osc.frequency.exponentialRampToValueAtTime(800, time + 0.4);
        osc.frequency.exponentialRampToValueAtTime(600, time + 0.8);
      }, 800);
      osc.start();
      return () => {
        clearInterval(interval);
        osc.stop();
        ctx.close();
      };
    }
  }, [isSirenActive]);

  const toggleSiren = () => {
    if (isSirenActive) {
      setIsSirenActive(false);
      setIsMenuFogo(false);
    } else {
      setIsSirenActive(true);
      setIsMenuFogo(true);
    }
  };

  const resetAll = () => {
    setGrayscale(false);
    setHighContrast(false);
    setInvertColors(false);
    setDyslexiaFont(false);
    setHighlightLinks(false);
    setColorBlindMode(null);
    setFontSize(100);
    setIsSirenActive(false);
    setIsMenuFogo(false);
    setIsSpeaking(false);
    setIsReadingGuide(false);
    setIsZoomActive(false);
    window.speechSynthesis.cancel();
  };

  const categories: AccessibilityCategory[] = [
    {
      title: t.catVision,
      items: [
        { icon: <Type className="w-4 h-4" />, label: t.increaseText, action: () => setFontSize(prev => Math.min(prev + 10, 150)) },
        { icon: <Type className="w-3.5 h-3.5" />, label: t.decreaseText, action: () => setFontSize(prev => Math.max(prev - 10, 80)) },
        { icon: <Brain className="w-4 h-4" />, label: t.dyslexiaFont, active: dyslexiaFont, action: () => setDyslexiaFont(!dyslexiaFont) },
        { icon: <Contrast className="w-4 h-4" />, label: t.highContrast, active: highContrast, action: () => { setHighContrast(!highContrast); setGrayscale(false); setInvertColors(false); setColorBlindMode(null); } },
        { icon: <SunMedium className="w-4 h-4" />, label: t.invertColors, active: invertColors, action: () => { setInvertColors(!invertColors); setHighContrast(false); setGrayscale(false); setColorBlindMode(null); } },
      ]
    },
    {
      title: t.catFilters,
      items: [
        { icon: <Eye className="w-4 h-4" />, label: t.grayscale, active: grayscale, action: () => { setGrayscale(!grayscale); setHighContrast(false); setInvertColors(false); } },
        { icon: <Navigation2 className="w-4 h-4" />, label: t.readingGuide, active: isReadingGuide, action: () => setIsReadingGuide(!isReadingGuide) },
        { icon: <Focus className="w-4 h-4" />, label: t.highlightLinks, active: highlightLinks, action: () => setHighlightLinks(!highlightLinks) },
        { icon: <Zap className="w-4 h-4" />, label: t.colorBlind, active: colorBlindMode === 'deuteranopia', action: () => setColorBlindMode(colorBlindMode === 'deuteranopia' ? null : 'deuteranopia') },
        { icon: <RotateCcw className="w-4 h-4 text-cyan" />, label: t.resetAll, action: resetAll },
      ]
    },
    {
      title: t.catAI,
      items: [
        { 
          icon: isSpeaking ? <VolumeX className="w-4 h-4 text-cyan animate-pulse" /> : <Volume2 className="w-4 h-4 text-cyan" />, 
          label: isSpeaking ? t.narrativeOff : t.narrativeOn, 
          action: toggleNarrative,
          active: isSpeaking
        },
        { 
          icon: <Search className="w-4 h-4" />, 
          label: t.zoomFocus, 
          action: () => setIsZoomActive(!isZoomActive),
          active: isZoomActive
        },
        { 
          icon: <Megaphone className={`w-4 h-4 ${isMenuFogo ? "animate-bounce text-white" : "text-amber-400"}`} />, 
          label: t.sosAlert, 
          action: toggleSiren,
          danger: true,
          active: isMenuFogo
        },
      ]
    }
  ];

  return (
    <>
      <svg style={{ position: 'absolute', height: 0, width: 0 }} aria-hidden="true">
        <filter id="deuteranopia">
          <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
        <filter id="protanopia">
          <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0" />
        </filter>
      </svg>

      <style dangerouslySetInnerHTML={{ __html: `
        .dyslexia-mode * {
          font-family: 'OpenDyslexic', 'Comic Sans MS', cursive, sans-serif !important;
          line-height: 1.8 !important;
          letter-spacing: 0.1em !important;
          word-spacing: 0.2em !important;
        }
        .focus-highlight-mode a, 
        .focus-highlight-mode button, 
        .focus-highlight-mode input, 
        .focus-highlight-mode [role="button"] {
          outline: 3px solid #00dbff !important;
          outline-offset: 3px !important;
        }
        .menu-fogo-active {
          animation: nortech-sos-pulse 1.5s infinite alternate;
        }
        @keyframes nortech-sos-pulse {
          from { border: 4px solid #ff4500; box-shadow: inset 0 0 40px rgba(255, 69, 0, 0.3); }
          to { border: 4px solid #ff0000; box-shadow: inset 0 0 80px rgba(255, 0, 0, 0.6); }
        }
        .reading-guide {
          position: fixed;
          left: 0;
          width: 100%;
          height: 1.8rem;
          background: rgba(0, 219, 255, 0.25);
          border-top: 2px solid rgba(0, 219, 255, 0.7);
          border-bottom: 2px solid rgba(0, 219, 255, 0.7);
          pointer-events: none;
          z-index: 99999;
          transform: translateY(-50%);
        }
        .zoom-overlay {
          position: fixed;
          pointer-events: none;
          z-index: 99998;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          border: 3px solid rgba(0,219,255,0.8);
          box-shadow: 0 0 30px rgba(0,219,255,0.4);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(8px) scale(1.4);
        }
      `}} />

      {/* Reading Guide Line */}
      {isReadingGuide && (
        <div 
          className="reading-guide" 
          style={{ top: mousePos.y }}
        />
      )}

      {/* Zoom Magnifier Lens */}
      {isZoomActive && (
        <div 
          className="zoom-overlay" 
          style={{ 
            left: mousePos.x - 90, 
            top: mousePos.y - 90 
          }}
        >
          <div className="w-1.5 h-1.5 bg-cyan rounded-full shadow-[0_0_10px_#00dbff]" />
        </div>
      )}

      {/* Floating Container: Wrapper for launcher + hover panel */}
      <div 
        className="fixed left-6 bottom-6 z-[9999] group/acc"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Floating Menu Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              role="dialog"
              aria-label={t.accessibilityLabel}
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`absolute bottom-20 left-0 w-[340px] sm:w-[380px] rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden border backdrop-blur-3xl transition-colors duration-500 ${
                isMenuFogo 
                  ? "bg-slate-950/95 border-red-500/80 shadow-[0_0_40px_rgba(239,68,68,0.4)]" 
                  : "bg-slate-950/95 border-cyan/30 shadow-[0_0_40px_rgba(0,219,255,0.25)]"
              }`}
            >
              {/* Premium Eye-Catching Header with Image */}
              <div className={`p-5 relative overflow-hidden flex items-center justify-between gap-4 border-b ${
                isMenuFogo 
                  ? "bg-gradient-to-r from-red-950 via-slate-900 to-red-900 border-red-500/30" 
                  : "bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border-slate-800"
              }`}>
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan/10 blur-2xl rounded-full pointer-events-none" />
                
                <div className="flex items-center gap-3.5 relative z-10">
                  {/* Brand Image Container with Glowing Ring */}
                  <div className={`relative w-12 h-12 rounded-2xl overflow-hidden border-2 shadow-lg shrink-0 p-0.5 transition-transform duration-300 hover:scale-105 ${
                    isMenuFogo ? "border-red-500 shadow-red-500/40" : "border-cyan shadow-cyan/40"
                  }`}>
                    <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-900">
                      <Image 
                        src="/Nortech Accessibility.png" 
                        alt="Nortech Accessibility" 
                        fill 
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
                      <h2 className="text-sm font-extrabold text-white tracking-tight">
                        Nortech <span className="text-cyan">{t.menuTitle}</span>
                      </h2>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {isMenuFogo ? t.sosActive : t.menuSubtitle}
                    </span>
                  </div>
                </div>
                
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors relative z-10"
                  aria-label={t.closeMenu}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Grid Content */}
              <div className="p-4 space-y-4 max-h-[380px] overflow-y-auto custom-scrollbar">
                {categories.map((cat, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan/80">
                        {cat.title}
                      </span>
                      <div className="h-px flex-1 bg-slate-800" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      {cat.items.map((item, itemIdx) => (
                        <button
                          key={itemIdx}
                          onClick={item.action}
                          aria-pressed={item.active}
                          className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all text-xs font-bold ${
                            item.active
                              ? isMenuFogo 
                                ? "bg-red-600 border-red-400 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]" 
                                : "bg-cyan/20 border-cyan text-cyan shadow-[0_0_15px_rgba(0,219,255,0.2)]"
                              : item.danger
                                ? "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
                                : "bg-slate-900/60 border-slate-800/80 hover:border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800/60"
                          }`}
                        >
                          <div className="shrink-0">{item.icon}</div>
                          <span className="truncate leading-tight text-[11px]">
                            {item.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Badge */}
              <div className="px-4 py-2.5 bg-slate-900/80 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-cyan" /> Nortech Inclusion Suite
                </span>
                <span className="text-cyan font-bold">{t.hoverNote}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Eye-Catching Launcher Button */}
        <motion.div
          role="button"
          aria-expanded={isOpen}
          aria-label={t.accessibilityLabel}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2.5 p-2 pr-4 rounded-2xl cursor-pointer shadow-2xl transition-all duration-300 backdrop-blur-xl border ${
            isMenuFogo 
              ? "bg-red-600 border-red-400 text-white shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse" 
              : "bg-slate-900/90 hover:bg-slate-900 border-cyan/40 text-white shadow-[0_0_30px_rgba(0,219,255,0.35)] hover:shadow-[0_0_40px_rgba(0,219,255,0.5)]"
          }`}
        >
          {/* Avatar Image with Glowing Pulsing Border */}
          <div className="relative w-10 h-10 rounded-xl overflow-hidden border-2 border-cyan shadow-[0_0_12px_rgba(0,219,255,0.6)] shrink-0">
            <Image 
              src="/Nortech Accessibility.png" 
              alt="Nortech Accessibility" 
              fill 
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col text-left">
            <span className="text-xs font-black tracking-tight text-white flex items-center gap-1">
              {t.menuTitle} <Accessibility className="w-3.5 h-3.5 text-cyan animate-bounce" />
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-wider text-cyan">
              {t.hoverNote}
            </span>
          </div>

          {/* Active Features Count Dot */}
          {(grayscale || highContrast || invertColors || dyslexiaFont || highlightLinks || colorBlindMode || fontSize !== 100 || isSpeaking || isReadingGuide || isZoomActive) && (
            <span className="w-2.5 h-2.5 rounded-full bg-cyan shadow-[0_0_8px_#00dbff] animate-ping" />
          )}
        </motion.div>
      </div>
    </>
  );
};

export default AccessibilityMenu;


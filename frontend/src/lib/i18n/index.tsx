"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ptBR, Translations } from './locales/pt-BR';
import { enUS } from './locales/en-US';
import { es } from './locales/es';
import { esLA } from './locales/es-LA';
import { fr } from './locales/fr';
import { de } from './locales/de';
import { it } from './locales/it';
import { ptPT } from './locales/pt-PT';
import { zhCN } from './locales/zh-CN';
import { zhTW } from './locales/zh-TW';
import { ja } from './locales/ja';
import { ko } from './locales/ko';
import { ar } from './locales/ar';
import { hi } from './locales/hi';
import { sw } from './locales/sw';
import { enAU } from './locales/en-AU';
import { tr } from './locales/tr';
import { ru } from './locales/ru';
import { uk } from './locales/uk';
import { tpi } from './locales/tpi';
import { nl } from './locales/nl';
import { he } from './locales/he';
import { ro } from './locales/ro';
import { ptCV } from './locales/pt-CV';
import { fil } from './locales/fil';
import { th } from './locales/th';
import { hr } from './locales/hr';
import { bs } from './locales/bs';
import { sr } from './locales/sr';
import { la } from './locales/la';
import { ptMO } from './locales/pt-MO';

export type LanguageCode = 
  | 'pt-BR' | 'en-US' | 'es' | 'es-LA'
  | 'en-GB' | 'fr' | 'de' | 'it' | 'pt-PT' | 'tr' | 'ru' | 'uk' | 'nl' | 'ro'
  | 'hr' | 'bs' | 'sr' | 'la'
  | 'zh-CN' | 'zh-TW' | 'ja' | 'ko' | 'ar' | 'hi' | 'he' | 'fil' | 'th' | 'pt-MO'
  | 'sw' | 'fr-AF' | 'en-ZA' | 'ar-EG' | 'pt-CV'
  | 'en-AU' | 'tpi';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  nativeName: string;
  flag: string;
  continent: 'americas' | 'europa' | 'asia' | 'africa' | 'oceania';
  isRtl?: boolean;
}

export const CONTINENTS = [
  { id: 'americas', label: 'Américas', icon: '🌎' },
  { id: 'europa', label: 'Europa', icon: '🌍' },
  { id: 'asia', label: 'Ásia', icon: '🌏' },
  { id: 'africa', label: 'África', icon: '🌍' },
  { id: 'oceania', label: 'Oceania', icon: '🌏' },
] as const;

export const LANGUAGES: LanguageOption[] = [
  // Américas
  { code: 'pt-BR', name: 'Português (Brasil)', nativeName: 'Português (BR)', flag: '🇧🇷', continent: 'americas' },
  { code: 'en-US', name: 'English (US)', nativeName: 'English (US)', flag: '🇺🇸', continent: 'americas' },
  { code: 'es', name: 'Espanhol (Espanha)', nativeName: 'Español (España)', flag: '🇪🇸', continent: 'europa' },
  { code: 'es-LA', name: 'Español (Latinoamérica)', nativeName: 'Español (LA)', flag: '🌎', continent: 'americas' },

  // Europa
  { code: 'en-GB', name: 'English (UK)', nativeName: 'English (UK)', flag: '🇬🇧', continent: 'europa' },
  { code: 'fr', name: 'Francês', nativeName: 'Français', flag: '🇫🇷', continent: 'europa' },
  { code: 'de', name: 'Alemão', nativeName: 'Deutsch', flag: '🇩🇪', continent: 'europa' },
  { code: 'it', name: 'Italiano', nativeName: 'Italiano', flag: '🇮🇹', continent: 'europa' },
  { code: 'pt-PT', name: 'Português (Portugal)', nativeName: 'Português (PT)', flag: '🇵🇹', continent: 'europa' },
  { code: 'nl', name: 'Holandês', nativeName: 'Nederlands', flag: '🇳🇱', continent: 'europa' },
  { code: 'ro', name: 'Romeno', nativeName: 'Română', flag: '🇷🇴', continent: 'europa' },
  { code: 'hr', name: 'Croata', nativeName: 'Hrvatski', flag: '🇭🇷', continent: 'europa' },
  { code: 'bs', name: 'Bósnio', nativeName: 'Bosanski', flag: '🇧🇦', continent: 'europa' },
  { code: 'sr', name: 'Sérvio', nativeName: 'Srpski', flag: '🇷🇸', continent: 'europa' },
  { code: 'la', name: 'Latim (Clássico / Não falado)', nativeName: 'Lingua Latina', flag: '🏛️', continent: 'europa' },
  { code: 'tr', name: 'Turco', nativeName: 'Türkçe', flag: '🇹🇷', continent: 'europa' },
  { code: 'ru', name: 'Russo', nativeName: 'Русский', flag: '🇷🇺', continent: 'europa' },
  { code: 'uk', name: 'Ucraniano', nativeName: 'Українська', flag: '🇺🇦', continent: 'europa' },

  // Ásia
  { code: 'zh-CN', name: 'Mandarim (China)', nativeName: '中文 (简体)', flag: '🇨🇳', continent: 'asia' },
  { code: 'zh-TW', name: 'Mandarim (Taiwan)', nativeName: '中文 (繁體)', flag: '🇹🇼', continent: 'asia' },
  { code: 'pt-MO', name: 'Português (Macau)', nativeName: 'Português (Macau)', flag: '🇲🇴', continent: 'asia' },
  { code: 'ja', name: 'Japonês', nativeName: '日本語', flag: '🇯🇵', continent: 'asia' },
  { code: 'ko', name: 'Coreano', nativeName: '한국어', flag: '🇰🇷', continent: 'asia' },
  { code: 'fil', name: 'Filipino (Tagalog)', nativeName: 'Filipino', flag: '🇵🇭', continent: 'asia' },
  { code: 'th', name: 'Tailandês', nativeName: 'ไทย', flag: '🇹🇭', continent: 'asia' },
  { code: 'ar', name: 'Árabe', nativeName: 'العربية', flag: '🇸🇦', continent: 'asia', isRtl: true },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳', continent: 'asia' },
  { code: 'he', name: 'Hebraico', nativeName: 'עברית', flag: '🇮🇱', continent: 'asia', isRtl: true },

  // África
  { code: 'pt-CV', name: 'Cabo-Verdiano', nativeName: 'Kabuverdianu', flag: '🇨🇻', continent: 'africa' },
  { code: 'sw', name: 'Suaíli', nativeName: 'Kiswahili', flag: '🇰🇪', continent: 'africa' },
  { code: 'fr-AF', name: 'Francês (África)', nativeName: 'Français (Afrique)', flag: '🇨🇮', continent: 'africa' },
  { code: 'en-ZA', name: 'Inglês (África do Sul)', nativeName: 'English (ZA)', flag: '🇿🇦', continent: 'africa' },
  { code: 'ar-EG', name: 'Árabe (Egito)', nativeName: 'العربية (مصر)', flag: '🇪🇬', continent: 'africa', isRtl: true },

  // Oceania
  { code: 'en-AU', name: 'Inglês (Austrália)', nativeName: 'English (AU)', flag: '🇦🇺', continent: 'oceania' },
  { code: 'tpi', name: 'Tok Pisin (Papua-Nova Guiné)', nativeName: 'Tok Pisin (PNG)', flag: '🇵🇬', continent: 'oceania' },
];

const TRANSLATION_MAP: Record<LanguageCode, Translations> = {
  'pt-BR': ptBR,
  'en-US': enUS,
  'es': es,
  'es-LA': esLA,
  'en-GB': enUS,
  'fr': fr,
  'de': de,
  'it': it,
  'pt-PT': ptPT,
  'pt-MO': ptMO,
  'nl': nl,
  'ro': ro,
  'hr': hr,
  'bs': bs,
  'sr': sr,
  'la': la,
  'tr': tr,
  'ru': ru,
  'uk': uk,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'ja': ja,
  'ko': ko,
  'fil': fil,
  'th': th,
  'ar': ar,
  'hi': hi,
  'he': he,
  'sw': sw,
  'fr-AF': fr,
  'en-ZA': enUS,
  'ar-EG': ar,
  'pt-CV': ptCV,
  'en-AU': enAU,
  'tpi': tpi,
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: Translations;
  currentLanguageOption: LanguageOption;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'pt-BR',
  setLanguage: () => {},
  t: ptBR,
  currentLanguageOption: LANGUAGES[0],
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>('pt-BR');

  useEffect(() => {
    const saved = localStorage.getItem('nortech_language') as LanguageCode;
    if (saved && TRANSLATION_MAP[saved]) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem('nortech_language', lang);
    const option = LANGUAGES.find(l => l.code === lang);
    if (option?.isRtl) {
      document.documentElement.dir = 'rtl';
    } else {
      document.documentElement.dir = 'ltr';
    }
  };

  const currentOption = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];
  const t = TRANSLATION_MAP[language] || ptBR;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, currentLanguageOption: currentOption }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);

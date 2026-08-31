"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation, LANGUAGES, CONTINENTS, LanguageCode } from "@/lib/i18n";

export const LanguageSelector: React.FC = () => {
  const { language, setLanguage, currentLanguageOption } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeContinent, setActiveContinent] = useState<string>("americas");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Set active continent tab based on current language
  useEffect(() => {
    if (currentLanguageOption) {
      setActiveContinent(currentLanguageOption.continent);
    }
  }, [currentLanguageOption]);

  const filteredLanguages = LANGUAGES.filter(
    (lang) => lang.continent === activeContinent
  );

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Selector Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all shadow-sm group"
        aria-label="Selecionar Idioma"
      >
        <Globe className="w-3.5 h-3.5 text-cyan group-hover:rotate-45 transition-transform duration-300" />
        <span className="text-sm">{currentLanguageOption.flag}</span>
        <span className="hidden sm:inline uppercase text-[11px] font-extrabold tracking-wider">
          {currentLanguageOption.code.split("-")[0]}
        </span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-cyan" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-[340px] sm:w-[380px] z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-3"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan" />
                <span>Idioma & Região</span>
              </span>
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                {LANGUAGES.length} Idiomas
              </span>
            </div>

            {/* Continent Tabs */}
            <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl mb-3">
              {CONTINENTS.map((cont) => {
                const isActive = activeContinent === cont.id;
                return (
                  <button
                    key={cont.id}
                    onClick={() => setActiveContinent(cont.id)}
                    className={`flex flex-col items-center py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all ${
                      isActive
                        ? "bg-cyan text-slate-950 shadow-sm font-extrabold"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800"
                    }`}
                  >
                    <span className="text-xs">{cont.icon}</span>
                    <span className="truncate w-full text-center tracking-tighter">
                      {cont.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Languages Grid for Active Continent */}
            <div className="grid grid-cols-1 gap-1 max-h-[260px] overflow-y-auto pr-1">
              {filteredLanguages.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as LanguageCode);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2 rounded-xl text-xs transition-all ${
                      isSelected
                        ? "bg-cyan/10 border border-cyan/30 text-cyan font-bold"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-base leading-none">{lang.flag}</span>
                      <div className="flex flex-col text-left">
                        <span className="font-bold text-slate-900 dark:text-white leading-tight">
                          {lang.nativeName}
                        </span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                          {lang.name}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-cyan shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

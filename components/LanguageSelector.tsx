"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface Language {
  code: string;
  label: string;
  flag: string;
}

interface LanguageSelectorProps {
  currentLang: string;
  onLanguageChange: (lang: string) => void;
  languages?: Language[];
  className?: string;
}

const defaultLanguages: Language[] = [
  { code: "EN", label: "English", flag: "🇺🇸" },
  { code: "ID", label: "Indonesian", flag: "🇮🇩" },
];

export default function LanguageSelector({
  currentLang,
  onLanguageChange,
  languages = defaultLanguages,
  className = "",
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedLanguage = languages.find((lang) => lang.code === currentLang) || languages[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: string) => {
    onLanguageChange(code);
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
        aria-label="Select Language"
      >
        <span className="text-xl">{selectedLanguage.flag}</span>
        <span className="font-medium text-gray-900">{selectedLanguage.code}</span>
        <ChevronDown
          size={16}
          className={`text-gray-600 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg border border-gray-200 min-w-[160px] py-2 z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors ${
                currentLang === lang.code ? "bg-blue-50" : ""
              }`}
            >
              <span className="text-xl">{lang.flag}</span>
              <div className="flex flex-col items-start">
                <span className="text-sm font-medium text-gray-900">{lang.code}</span>
                <span className="text-xs text-gray-500">{lang.label}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

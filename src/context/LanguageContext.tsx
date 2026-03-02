import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { translations, type Language } from '@/lib/i18n';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>(() => {
        const saved = localStorage.getItem('vaonix-language');
        if (saved === 'fr' || saved === 'en') return saved as Language;

        const browserLang = navigator.language.toLowerCase();
        return browserLang.startsWith('fr') ? 'fr' : 'en';
    });

    const setLanguage = useCallback((lang: Language) => {
        setLanguageState(lang);
        localStorage.setItem('vaonix-language', lang);
    }, []);

    const t = useCallback((path: string): string => {
        // Sécurité contre les erreurs de type t(undefined) ou t(null)
        if (!path) return '';

        // Si l'application essaie de traduire la variable 'language' elle-même
        if (path === 'fr' || path === 'en' || path === 'language') return path;

        const keys = path.split('.');
        let value: any = translations[language];

        for (const key of keys) {
            if (value && typeof value === 'object' && key in value) {
                value = value[key];
            } else {
                // En cas de clé manquante, on affiche la clé mais on évite de spammer la console
                // si c'est une clé connue pour être problématique
                if (!path.includes('language')) {
                    console.warn(`[i18n] Missing: ${path} in ${language}`);
                }
                return path;
            }
        }

        return typeof value === 'string' ? value : path;
    }, [language]);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
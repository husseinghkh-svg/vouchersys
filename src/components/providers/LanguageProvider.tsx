"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { translations, Language, TranslationKey } from "@/lib/i18n"

type LanguageContextType = {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: TranslationKey) => string
    dir: "rtl" | "ltr"
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguageState] = useState<Language>("ar")

    useEffect(() => {
        const stored = localStorage.getItem("language") as Language
        if (stored === "en" || stored === "ar") {
            setLanguageState(stored)
        }
    }, [])

    const setLanguage = (lang: Language) => {
        localStorage.setItem("language", lang)
        setLanguageState(lang)
    }

    const t = (key: TranslationKey): string => {
        return translations[language][key] || key
    }

    const dir = language === "ar" ? "rtl" : "ltr"

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (!context) {
        throw new Error("useLanguage must be used within a LanguageProvider")
    }
    return context
}

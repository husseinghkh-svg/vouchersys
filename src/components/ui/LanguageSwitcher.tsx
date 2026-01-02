"use client"

import { useLanguage } from "@/components/providers/LanguageProvider"
import { Globe } from "lucide-react"

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage()

    return (
        <button
            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-sm font-bold text-slate-600"
            title={language === "ar" ? "Switch to English" : "التبديل للعربية"}
        >
            <Globe size={16} />
            {language === "ar" ? "EN" : "عربي"}
        </button>
    )
}

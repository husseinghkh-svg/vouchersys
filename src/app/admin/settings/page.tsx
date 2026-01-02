"use client"

import { useState } from "react"
import { useLanguage } from "@/components/providers/LanguageProvider"
import { Globe, User, Bell, Shield, Palette, Save, Check } from "lucide-react"

const content = {
    en: {
        title: "Settings",
        subtitle: "Manage your account and preferences",
        language: "Language",
        languageDesc: "Choose your preferred language",
        english: "English",
        arabic: "Arabic",
        notifications: "Notifications",
        notificationsDesc: "Manage your notification preferences",
        emailNotifications: "Email Notifications",
        emailNotificationsDesc: "Receive updates via email",
        smsNotifications: "SMS Notifications",
        smsNotificationsDesc: "Receive updates via SMS",
        account: "Account",
        accountDesc: "Manage your account details",
        changePassword: "Change Password",
        deleteAccount: "Delete Account",
        appearance: "Appearance",
        appearanceDesc: "Customize the look and feel",
        darkMode: "Dark Mode",
        darkModeDesc: "Use dark theme (coming soon)",
        saved: "Settings saved!",
    },
    ar: {
        title: "الإعدادات",
        subtitle: "إدارة حسابك وتفضيلاتك",
        language: "اللغة",
        languageDesc: "اختر لغتك المفضلة",
        english: "English",
        arabic: "العربية",
        notifications: "الإشعارات",
        notificationsDesc: "إدارة تفضيلات الإشعارات",
        emailNotifications: "إشعارات البريد",
        emailNotificationsDesc: "استلام التحديثات عبر البريد",
        smsNotifications: "إشعارات SMS",
        smsNotificationsDesc: "استلام التحديثات عبر الرسائل",
        account: "الحساب",
        accountDesc: "إدارة تفاصيل حسابك",
        changePassword: "تغيير كلمة المرور",
        deleteAccount: "حذف الحساب",
        appearance: "المظهر",
        appearanceDesc: "تخصيص شكل الواجهة",
        darkMode: "الوضع الداكن",
        darkModeDesc: "استخدام الثيم الداكن (قريباً)",
        saved: "تم حفظ الإعدادات!",
    }
}

export default function SettingsPage() {
    const { language, setLanguage } = useLanguage()
    const t = content[language]
    const [saved, setSaved] = useState(false)
    const [emailNotif, setEmailNotif] = useState(true)
    const [smsNotif, setSmsNotif] = useState(false)

    const handleLanguageChange = (lang: "en" | "ar") => {
        setLanguage(lang)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
    }

    return (
        <div className="space-y-8 max-w-3xl">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-slate-900">{t.title}</h1>
                <p className="text-slate-500 mt-1">{t.subtitle}</p>
            </div>

            {/* Saved Toast */}
            {saved && (
                <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg z-50 animate-pulse">
                    <Check size={18} />
                    {t.saved}
                </div>
            )}

            {/* Language Settings */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                        <Globe size={24} className="text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">{t.language}</h2>
                        <p className="text-slate-500 text-sm">{t.languageDesc}</p>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => handleLanguageChange("en")}
                        className={`p-4 rounded-xl border-2 font-bold transition-all ${language === "en"
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-slate-200 hover:border-slate-300 text-slate-600"
                            }`}
                    >
                        🇬🇧 {t.english}
                    </button>
                    <button
                        onClick={() => handleLanguageChange("ar")}
                        className={`p-4 rounded-xl border-2 font-bold transition-all ${language === "ar"
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-slate-200 hover:border-slate-300 text-slate-600"
                            }`}
                    >
                        🇸🇦 {t.arabic}
                    </button>
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                        <Bell size={24} className="text-amber-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">{t.notifications}</h2>
                        <p className="text-slate-500 text-sm">{t.notificationsDesc}</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer">
                        <div>
                            <p className="font-bold text-slate-900">{t.emailNotifications}</p>
                            <p className="text-sm text-slate-500">{t.emailNotificationsDesc}</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={emailNotif}
                            onChange={(e) => setEmailNotif(e.target.checked)}
                            className="w-5 h-5 accent-blue-600"
                        />
                    </label>
                    <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-pointer">
                        <div>
                            <p className="font-bold text-slate-900">{t.smsNotifications}</p>
                            <p className="text-sm text-slate-500">{t.smsNotificationsDesc}</p>
                        </div>
                        <input
                            type="checkbox"
                            checked={smsNotif}
                            onChange={(e) => setSmsNotif(e.target.checked)}
                            className="w-5 h-5 accent-blue-600"
                        />
                    </label>
                </div>
            </div>

            {/* Account */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                        <Shield size={24} className="text-indigo-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">{t.account}</h2>
                        <p className="text-slate-500 text-sm">{t.accountDesc}</p>
                    </div>
                </div>
                <div className="space-y-3">
                    <button className="w-full p-4 bg-slate-50 rounded-xl font-bold text-slate-700 hover:bg-slate-100 transition-colors text-right">
                        {t.changePassword}
                    </button>
                    <button className="w-full p-4 bg-red-50 rounded-xl font-bold text-red-600 hover:bg-red-100 transition-colors text-right">
                        {t.deleteAccount}
                    </button>
                </div>
            </div>

            {/* Appearance */}
            <div className="bg-white rounded-2xl border border-slate-100 p-6 opacity-60">
                <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                        <Palette size={24} className="text-purple-600" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">{t.appearance}</h2>
                        <p className="text-slate-500 text-sm">{t.appearanceDesc}</p>
                    </div>
                </div>
                <label className="flex items-center justify-between p-4 bg-slate-50 rounded-xl cursor-not-allowed">
                    <div>
                        <p className="font-bold text-slate-900">{t.darkMode}</p>
                        <p className="text-sm text-slate-500">{t.darkModeDesc}</p>
                    </div>
                    <input
                        type="checkbox"
                        disabled
                        className="w-5 h-5 accent-blue-600"
                    />
                </label>
            </div>
        </div>
    )
}

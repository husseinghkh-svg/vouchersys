"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Globe } from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        brand: "VoucherPlus",
        features: "Features",
        howItWorks: "How it Works",
        pricing: "Pricing",
        login: "Login",
        startFree: "Start Free",
    },
    ar: {
        brand: "فواتشر بلس",
        features: "المميزات",
        howItWorks: "كيف يعمل",
        pricing: "الأسعار",
        login: "دخول",
        startFree: "ابدأ مجاناً",
    }
}

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const { language, setLanguage, dir } = useLanguage()
    const t = content[language]

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: t.features, href: "#features" },
        { name: t.howItWorks, href: "/how-it-works" },
        { name: t.pricing, href: "/pricing" },
    ]

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b ${scrolled
                    ? "bg-white/80 backdrop-blur-md border-slate-200 shadow-sm py-3"
                    : "bg-transparent border-transparent py-5"
                    }`}
            >
                <div className="container mx-auto px-6 h-16 flex justify-between items-center relative">
                    {/* Logo */}
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
                            V
                        </div>
                        <span className={`text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 ${!scrolled && "md:text-slate-800"}`}>
                            {t.brand}
                        </span>
                    </div>

                    {/* Desktop Links - Centered & Larger */}
                    <div className="hidden md:flex items-center gap-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-lg font-bold transition-colors hover:text-blue-600 relative group ${scrolled ? "text-slate-600" : "text-slate-700"}`}
                            >
                                {link.name}
                                <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-right" />
                            </Link>
                        ))}
                    </div>

                    {/* Left Side: Language Switcher & CTA Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={() => setLanguage(language === "ar" ? "en" : "ar")}
                            className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-bold transition-colors hover:bg-slate-100 ${scrolled ? "text-slate-600" : "text-slate-700"}`}
                        >
                            <Globe size={16} />
                            {language === "ar" ? "EN" : "عربي"}
                        </button>
                        <Link
                            href="/login"
                            className={`text-sm font-bold transition-colors hover:text-blue-600 ${scrolled ? "text-slate-700" : "text-slate-800"}`}
                        >
                            {t.login}
                        </Link>
                        <Link
                            href="/register"
                            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg hover:-translate-y-0.5 ${scrolled
                                ? "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/20"
                                : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-600/30"
                                }`}
                        >
                            {t.startFree}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-slate-700"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed inset-x-0 top-[60px] z-40 bg-white border-b border-slate-100 shadow-xl md:hidden overflow-hidden"
                    >
                        <div className="p-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium text-slate-700 py-2 border-b border-slate-50"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            {/* Language Switcher Mobile */}
                            <button
                                onClick={() => {
                                    setLanguage(language === "ar" ? "en" : "ar")
                                    setMobileMenuOpen(false)
                                }}
                                className="flex items-center gap-2 text-lg font-medium text-slate-700 py-2 border-b border-slate-50"
                            >
                                <Globe size={18} />
                                {language === "ar" ? "English" : "العربية"}
                            </button>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <Link
                                    href="/login"
                                    className="flex items-center justify-center p-3 rounded-xl bg-slate-50 text-slate-900 font-bold"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {t.login}
                                </Link>
                                <Link
                                    href="/register"
                                    className="flex items-center justify-center p-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/20"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {t.startFree}
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

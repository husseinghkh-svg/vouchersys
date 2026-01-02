"use client"

import Link from "next/link"
import {
    UserPlus,
    Coins,
    Sparkles,
    QrCode,
    Send,
    ScanLine,
    CheckCircle,
    ArrowLeft,
    ArrowRight,
    Zap,
    Shield,
    Clock,
    Users
} from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        badge: "Smart & Integrated Voucher System",
        title: "How",
        titleBrand: "VoucherSys",
        titleEnd: "Works?",
        subtitle: "In 6 simple steps, transform your business with smart digital vouchers",
        steps: [
            { number: "01", title: "Create Account", desc: "Register for free and get 5 trial points to start immediately", color: "blue" },
            { number: "02", title: "Buy Points", desc: "Choose the package that fits your needs. Each point = 1 voucher", color: "amber" },
            { number: "03", title: "Create Vouchers", desc: "Design custom discount vouchers with fixed values or percentages", color: "purple" },
            { number: "04", title: "Get QR Code", desc: "A unique QR code is automatically generated for each voucher", color: "indigo" },
            { number: "05", title: "Send to Customers", desc: "Share vouchers via WhatsApp or print them directly", color: "emerald" },
            { number: "06", title: "Scan & Redeem", desc: "Scan QR at purchase to activate discount and track usage", color: "rose" }
        ],
        whyTitle: "Why VoucherSys?",
        whySubtitle: "Features that make voucher management easier than ever",
        features: [
            { title: "Fast & Easy", desc: "Create vouchers in seconds without technical expertise" },
            { title: "Secure", desc: "Each voucher is unique and cannot be forged" },
            { title: "Instant Tracking", desc: "Know who used the voucher and when" },
            { title: "Easy Management", desc: "Full control over your campaigns and vouchers" }
        ],
        ctaTitle: "Ready to Start?",
        ctaDesc: "Join thousands of merchants using VoucherSys to increase their sales",
        startFree: "Start Free",
        viewPricing: "View Pricing",
        backToHome: "Back to Home",
    },
    ar: {
        badge: "نظام قسائم ذكي ومتكامل",
        title: "كيف يعمل",
        titleBrand: "VoucherSys",
        titleEnd: "؟",
        subtitle: "في 6 خطوات بسيطة، حوّل عملك إلى تجربة تسويقية ذكية مع قسائم خصم رقمية احترافية",
        steps: [
            { number: "01", title: "أنشئ حسابك", desc: "سجّل حسابك مجاناً واحصل على 5 نقاط تجريبية لتبدأ فوراً", color: "blue" },
            { number: "02", title: "اشترِ النقاط", desc: "اختر الباقة المناسبة لاحتياجاتك. كل نقطة = قسيمة واحدة", color: "amber" },
            { number: "03", title: "أنشئ القسائم", desc: "صمم قسائم خصم مخصصة بقيم ثابتة أو نسب مئوية", color: "purple" },
            { number: "04", title: "احصل على QR Code", desc: "يتم إنشاء كود QR فريد لكل قسيمة تلقائياً", color: "indigo" },
            { number: "05", title: "أرسل لعملائك", desc: "شارك القسائم عبر واتساب أو اطبعها مباشرة", color: "emerald" },
            { number: "06", title: "امسح واستبدل", desc: "امسح الـ QR عند الشراء لتفعيل الخصم وتتبع الاستخدام", color: "rose" }
        ],
        whyTitle: "لماذا VoucherSys؟",
        whySubtitle: "مميزات تجعل إدارة القسائم أسهل من أي وقت",
        features: [
            { title: "سريع وسهل", desc: "أنشئ قسائم في ثوانٍ بدون خبرة تقنية" },
            { title: "آمن ومحمي", desc: "كل قسيمة فريدة ولا يمكن تزويرها" },
            { title: "تتبع فوري", desc: "اعرف من استخدم القسيمة ومتى" },
            { title: "إدارة سهلة", desc: "تحكم كامل في حملاتك وقسائمك" }
        ],
        ctaTitle: "جاهز للبدء؟",
        ctaDesc: "انضم إلى آلاف التجار الذين يستخدمون VoucherSys لزيادة مبيعاتهم",
        startFree: "ابدأ مجاناً",
        viewPricing: "عرض الأسعار",
        backToHome: "العودة للرئيسية",
    }
}

const stepIcons = [UserPlus, Coins, Sparkles, QrCode, Send, ScanLine]
const featureIcons = [Zap, Shield, Clock, Users]

export default function HowItWorksPage() {
    const { language, dir } = useLanguage()
    const t = content[language]
    const ArrowIcon = language === "ar" ? ArrowLeft : ArrowRight

    return (
        <div className="min-h-screen bg-white" dir={dir}>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-24 overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}></div>
                </div>

                <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold mb-8 border border-white/20">
                        <Sparkles size={16} />
                        {t.badge}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                        {t.title}
                        <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-indigo-400"> {t.titleBrand}</span>{t.titleEnd}
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        {t.subtitle}
                    </p>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-24 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {t.steps.map((step, index) => {
                            const Icon = stepIcons[index]
                            return (
                                <div
                                    key={index}
                                    className="group relative bg-white rounded-3xl p-8 border border-slate-100 hover:border-slate-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
                                >
                                    <div className={`absolute -top-4 ${language === "ar" ? "-right-4" : "-left-4"} w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-lg shadow-lg`}>
                                        {step.number}
                                    </div>

                                    <div className={`w-16 h-16 rounded-2xl bg-${step.color}-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                        <Icon size={32} className={`text-${step.color}-600`} />
                                    </div>

                                    <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                                    <p className="text-slate-500 leading-relaxed">{step.desc}</p>

                                    {index < t.steps.length - 1 && (
                                        <div className={`hidden lg:block absolute ${language === "ar" ? "-left-4" : "-right-4"} top-1/2 -translate-y-1/2`}>
                                            <ArrowIcon size={24} className="text-slate-300" />
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-4 bg-slate-50">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4">{t.whyTitle}</h2>
                        <p className="text-xl text-slate-500">{t.whySubtitle}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {t.features.map((feature, index) => {
                            const Icon = featureIcons[index]
                            return (
                                <div
                                    key={index}
                                    className="bg-white rounded-2xl p-6 text-center hover:shadow-xl transition-shadow duration-300"
                                >
                                    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-4">
                                        <Icon size={28} className="text-blue-600" />
                                    </div>
                                    <h3 className="font-bold text-slate-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-slate-500">{feature.desc}</p>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-12 text-white relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>

                        <div className="relative z-10">
                            <CheckCircle size={48} className="mx-auto mb-6 opacity-80" />
                            <h2 className="text-3xl md:text-4xl font-black mb-4">{t.ctaTitle}</h2>
                            <p className="text-xl text-blue-100 mb-8 max-w-lg mx-auto">
                                {t.ctaDesc}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    href="/register"
                                    className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg"
                                >
                                    {t.startFree}
                                </Link>
                                <Link
                                    href="/pricing"
                                    className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold hover:bg-white/30 transition-colors border border-white/30"
                                >
                                    {t.viewPricing}
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Back to Home */}
            <div className="text-center pb-12">
                <Link href="/" className="text-blue-600 font-bold hover:underline">
                    {language === "ar" ? "→" : "←"} {t.backToHome}
                </Link>
            </div>
        </div>
    )
}

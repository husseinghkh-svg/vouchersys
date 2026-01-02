"use client"

import { POINTS_PACKAGES } from "@/lib/packages"
import { APP_CONFIG } from "@/lib/config"
import { Check, Sparkles, Zap } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        badge: "Buy points and start creating vouchers",
        title: "Choose the right plan for you",
        subtitle: "Each point = one voucher. Buy what you need and start immediately",
        points: "points",
        free: "Free",
        startFree: "Start Free",
        buyNow: "Buy Now",
        mostPopular: "Most Popular",
        footer: "Points never expire • Secure payment • 24/7 support",
        backToHome: "Back to Home",
        packages: {
            free: { name: "Free Trial", features: ["5 vouchers", "Never expires", "Try the system"] },
            starter: { name: "Starter", features: ["100 vouchers", "Never expires", "Technical support"] },
            pro: { name: "Professional", features: ["300 vouchers", "Never expires", "Priority support", "Advanced reports"] },
            business: { name: "Business", features: ["500 vouchers", "Never expires", "Dedicated support", "Advanced reports"] },
            enterprise: { name: "Enterprise", features: ["1000 vouchers", "Never expires", "VIP support", "Custom reports", "API"] },
        }
    },
    ar: {
        badge: "اشترِ نقاط وابدأ إنشاء قسائمك",
        title: "اختر الباقة المناسبة لك",
        subtitle: "كل نقطة = قسيمة واحدة. اشترِ النقاط التي تحتاجها وابدأ فوراً",
        points: "نقطة",
        free: "مجاناً",
        startFree: "ابدأ مجاناً",
        buyNow: "اشترِ الآن",
        mostPopular: "الأكثر شعبية",
        footer: "النقاط لا تنتهي صلاحيتها • الدفع آمن ومشفر • دعم فني على مدار الساعة",
        backToHome: "العودة للرئيسية",
        packages: {
            free: { name: "تجربة مجانية", features: ["5 قسائم", "صلاحية دائمة", "تجربة النظام"] },
            starter: { name: "المبتدئ", features: ["100 قسيمة", "صلاحية دائمة", "دعم فني"] },
            pro: { name: "الاحترافي", features: ["300 قسيمة", "صلاحية دائمة", "دعم أولوية", "تقارير متقدمة"] },
            business: { name: "الأعمال", features: ["500 قسيمة", "صلاحية دائمة", "دعم مخصص", "تقارير متقدمة"] },
            enterprise: { name: "المؤسسات", features: ["1000 قسيمة", "صلاحية دائمة", "دعم VIP", "تقارير مخصصة", "API"] },
        }
    }
}

export default function PricingPage() {
    const { language, dir } = useLanguage()
    const t = content[language]

    const getPackageTranslation = (pkgId: string) => {
        return t.packages[pkgId as keyof typeof t.packages] || { name: pkgId, features: [] }
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-20 px-4" dir={dir}>
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                        <Sparkles size={16} />
                        {t.badge}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">
                        {t.title}
                    </h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {POINTS_PACKAGES.map((pkg) => {
                        const pkgT = getPackageTranslation(pkg.id)
                        return (
                            <div
                                key={pkg.id}
                                className={`relative bg-white rounded-3xl p-6 border-2 transition-all hover:shadow-xl ${pkg.popular
                                    ? "border-blue-500 shadow-lg shadow-blue-500/20 scale-105"
                                    : "border-slate-100 hover:border-slate-200"
                                    }`}
                            >
                                {/* Popular Badge */}
                                {pkg.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                        <Zap size={12} />
                                        {t.mostPopular}
                                    </div>
                                )}

                                {/* Package Name */}
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{pkgT.name}</h3>

                                {/* Points */}
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-4xl font-black text-slate-900">{pkg.points}</span>
                                    <span className="text-slate-500 font-bold">{t.points}</span>
                                </div>

                                {/* Price */}
                                <div className="mb-6">
                                    {pkg.price === 0 ? (
                                        <span className="text-2xl font-black text-emerald-600">{t.free}</span>
                                    ) : (
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-2xl font-black text-slate-900">{pkg.price}</span>
                                            <span className="text-slate-500">{APP_CONFIG.currency.symbol}</span>
                                        </div>
                                    )}
                                </div>

                                {/* Features */}
                                <ul className="space-y-3 mb-6">
                                    {pkgT.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                                            <Check size={16} className="text-emerald-500 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* CTA Button */}
                                <Link
                                    href={pkg.price === 0 ? "/register" : `/checkout?package=${pkg.id}`}
                                    className={`block w-full text-center py-3 rounded-xl font-bold transition-all ${pkg.popular
                                        ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30"
                                        : pkg.price === 0
                                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                        }`}
                                >
                                    {pkg.price === 0 ? t.startFree : t.buyNow}
                                </Link>
                            </div>
                        )
                    })}
                </div>

                {/* Footer Note */}
                <div className="text-center mt-12 text-slate-400 text-sm">
                    <p>{t.footer}</p>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-8">
                    <Link href="/" className="text-blue-600 font-bold hover:underline">
                        {language === "ar" ? "→" : "←"} {t.backToHome}
                    </Link>
                </div>
            </div>
        </div>
    )
}

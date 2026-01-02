"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import {
    CreditCard,
    Lock,
    Check,
    ArrowLeft,
    ArrowRight,
    Coins,
    Shield,
    Zap
} from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"
import { POINTS_PACKAGES } from "@/lib/packages"
import { APP_CONFIG } from "@/lib/config"
import { createOrder, completeOrder } from "@/actions/payment-actions"

const content = {
    en: {
        title: "Complete Your Purchase",
        orderSummary: "Order Summary",
        package: "Package",
        points: "Points",
        total: "Total",
        paymentMethod: "Payment Method",
        cardNumber: "Card Number",
        cardHolder: "Card Holder Name",
        expiry: "Expiry Date",
        cvv: "CVV",
        securePayment: "Secure Payment",
        secureDesc: "Your payment information is encrypted and secure",
        payNow: "Pay Now",
        processing: "Processing...",
        success: "Payment Successful!",
        successDesc: "Points have been added to your account",
        goToDashboard: "Go to Dashboard",
        cancel: "Cancel",
        backToPricing: "Back to Pricing",
        features: "What you get",
    },
    ar: {
        title: "إتمام عملية الشراء",
        orderSummary: "ملخص الطلب",
        package: "الباقة",
        points: "النقاط",
        total: "الإجمالي",
        paymentMethod: "طريقة الدفع",
        cardNumber: "رقم البطاقة",
        cardHolder: "اسم حامل البطاقة",
        expiry: "تاريخ الانتهاء",
        cvv: "CVV",
        securePayment: "دفع آمن",
        secureDesc: "معلومات الدفع الخاصة بك مشفرة وآمنة",
        payNow: "ادفع الآن",
        processing: "جاري المعالجة...",
        success: "تم الدفع بنجاح!",
        successDesc: "تمت إضافة النقاط إلى حسابك",
        goToDashboard: "الذهاب للوحة التحكم",
        cancel: "إلغاء",
        backToPricing: "العودة للأسعار",
        features: "ما ستحصل عليه",
    }
}

const packageTranslations = {
    en: {
        starter: "Starter",
        pro: "Professional",
        business: "Business",
        enterprise: "Enterprise"
    },
    ar: {
        starter: "المبتدئ",
        pro: "الاحترافي",
        business: "الأعمال",
        enterprise: "المؤسسات"
    }
}

export default function CheckoutPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const packageId = searchParams.get("package") || "starter"
    const { language, dir } = useLanguage()
    const t = content[language]

    const pkg = POINTS_PACKAGES.find(p => p.id === packageId)

    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [cardNumber, setCardNumber] = useState("")
    const [cardHolder, setCardHolder] = useState("")
    const [expiry, setExpiry] = useState("")
    const [cvv, setCvv] = useState("")

    if (!pkg || pkg.price === 0) {
        router.push("/pricing")
        return null
    }

    const formatCardNumber = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
        const matches = v.match(/\d{4,16}/g)
        const match = (matches && matches[0]) || ""
        const parts = []
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4))
        }
        return parts.length ? parts.join(" ") : value
    }

    const formatExpiry = (value: string) => {
        const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
        if (v.length >= 2) {
            return v.substring(0, 2) + "/" + v.substring(2, 4)
        }
        return v
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Create order
        const orderResult = await createOrder(packageId)
        if (!orderResult.success || !orderResult.orderId) {
            alert(orderResult.error)
            setLoading(false)
            return
        }

        // Simulate payment processing (in production, integrate with Stripe/PayPal)
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Complete order
        const completeResult = await completeOrder(orderResult.orderId, "card")
        if (!completeResult.success) {
            alert(completeResult.error)
            setLoading(false)
            return
        }

        setSuccess(true)
        setLoading(false)
    }

    if (success) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4" dir={dir}>
                <div className="bg-white rounded-3xl shadow-xl p-8 max-w-md w-full text-center">
                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check size={40} className="text-emerald-600" />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900 mb-2">{t.success}</h1>
                    <p className="text-slate-500 mb-6">{t.successDesc}</p>
                    <div className="bg-emerald-50 rounded-2xl p-4 mb-6">
                        <div className="flex items-center justify-center gap-2 text-emerald-600">
                            <Coins size={24} />
                            <span className="text-3xl font-black">+{pkg.points}</span>
                            <span className="text-lg">{t.points}</span>
                        </div>
                    </div>
                    <Link
                        href="/admin"
                        className="block w-full bg-emerald-600 text-white p-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                    >
                        {t.goToDashboard}
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-12 px-4" dir={dir}>
            <div className="max-w-4xl mx-auto">
                {/* Back Button */}
                <Link href="/pricing" className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-8">
                    {language === "ar" ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
                    {t.backToPricing}
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="bg-white rounded-3xl shadow-xl p-8">
                        <h2 className="text-xl font-bold text-slate-900 mb-6">{t.orderSummary}</h2>

                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white mb-6">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <Zap size={24} />
                                </div>
                                <div>
                                    <div className="font-bold text-lg">
                                        {packageTranslations[language][pkg.id as keyof typeof packageTranslations["en"]] || pkg.name}
                                    </div>
                                    <div className="text-blue-200 text-sm">{t.package}</div>
                                </div>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-black">{pkg.points}</span>
                                <span className="text-blue-200">{t.points}</span>
                            </div>
                        </div>

                        <div className="space-y-3 mb-6">
                            <h3 className="font-bold text-slate-700">{t.features}:</h3>
                            {pkg.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-2 text-slate-600">
                                    <Check size={16} className="text-emerald-500" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-slate-100 pt-4">
                            <div className="flex justify-between items-center text-lg">
                                <span className="font-bold text-slate-700">{t.total}:</span>
                                <span className="text-2xl font-black text-slate-900">
                                    {APP_CONFIG.currency.symbol}{pkg.price}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="bg-white rounded-3xl shadow-xl p-8">
                        <h2 className="text-xl font-bold text-slate-900 mb-6">{t.paymentMethod}</h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Card Number */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">{t.cardNumber}</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={cardNumber}
                                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                        placeholder="4242 4242 4242 4242"
                                        maxLength={19}
                                        required
                                        className="w-full p-4 pr-12 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                        dir="ltr"
                                    />
                                    <CreditCard size={20} className="absolute right-4 top-4 text-slate-400" />
                                </div>
                            </div>

                            {/* Card Holder */}
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">{t.cardHolder}</label>
                                <input
                                    type="text"
                                    value={cardHolder}
                                    onChange={(e) => setCardHolder(e.target.value)}
                                    placeholder="JOHN DOE"
                                    required
                                    className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                                />
                            </div>

                            {/* Expiry & CVV */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.expiry}</label>
                                    <input
                                        type="text"
                                        value={expiry}
                                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                                        placeholder="MM/YY"
                                        maxLength={5}
                                        required
                                        className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                        dir="ltr"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">{t.cvv}</label>
                                    <input
                                        type="text"
                                        value={cvv}
                                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))}
                                        placeholder="123"
                                        maxLength={4}
                                        required
                                        className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                                        dir="ltr"
                                    />
                                </div>
                            </div>

                            {/* Security Notice */}
                            <div className="flex items-start gap-3 bg-slate-50 rounded-xl p-4">
                                <Shield size={20} className="text-slate-400 flex-shrink-0 mt-0.5" />
                                <div>
                                    <div className="font-bold text-slate-700 text-sm">{t.securePayment}</div>
                                    <div className="text-slate-500 text-xs">{t.secureDesc}</div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        {t.processing}
                                    </>
                                ) : (
                                    <>
                                        <Lock size={18} />
                                        {t.payNow} - {APP_CONFIG.currency.symbol}{pkg.price}
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

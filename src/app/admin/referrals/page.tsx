"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
    Users,
    Link as LinkIcon,
    Copy,
    Check,
    Gift,
    ArrowRight,
    Coins,
    Clock,
    CheckCircle,
    Share2
} from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"
import { getUserReferralCode, getReferralStats, redeemReferralPoints } from "@/actions/referral-actions"
import { APP_CONFIG } from "@/lib/config"

const content = {
    en: {
        title: "Refer Friends & Earn",
        subtitle: "Invite friends and earn points when they make their first purchase",
        yourLink: "Your Referral Link",
        copyLink: "Copy Link",
        copied: "Copied!",
        shareWhatsApp: "Share on WhatsApp",
        howItWorks: "How It Works",
        step1: "Share your unique referral link with friends",
        step2: "They sign up using your link",
        step3: "When they make a purchase, you earn 5 points",
        step4: "Redeem points for vouchers or discounts",
        stats: "Your Referral Stats",
        totalReferrals: "Total Referrals",
        pending: "Pending",
        completed: "Completed",
        pointsEarned: "Points Earned",
        redeemPoints: "Redeem Points",
        redeeming: "Redeeming...",
        redeemSuccess: "Points redeemed successfully!",
        noReferrals: "No referrals yet. Start sharing your link!",
        referralHistory: "Referral History",
        status: "Status",
        earnedPoints: "Earned",
        statusPending: "Pending",
        statusCompleted: "Completed",
        statusRewarded: "Rewarded",
    },
    ar: {
        title: "أحِل أصدقاءك واربح",
        subtitle: "ادعُ أصدقاءك واربح نقاط عندما يقومون بأول عملية شراء",
        yourLink: "رابط الإحالة الخاص بك",
        copyLink: "نسخ الرابط",
        copied: "تم النسخ!",
        shareWhatsApp: "مشاركة عبر واتساب",
        howItWorks: "كيف يعمل؟",
        step1: "شارك رابط الإحالة مع أصدقائك",
        step2: "يسجلون باستخدام رابطك",
        step3: "عند أول عملية شراء، تربح 5 نقاط",
        step4: "استبدل النقاط بقسائم أو خصومات",
        stats: "إحصائيات الإحالات",
        totalReferrals: "إجمالي الإحالات",
        pending: "في الانتظار",
        completed: "مكتملة",
        pointsEarned: "النقاط المكتسبة",
        redeemPoints: "استبدال النقاط",
        redeeming: "جاري الاستبدال...",
        redeemSuccess: "تم استبدال النقاط بنجاح!",
        noReferrals: "لا توجد إحالات حتى الآن. ابدأ بمشاركة رابطك!",
        referralHistory: "سجل الإحالات",
        status: "الحالة",
        earnedPoints: "النقاط",
        statusPending: "في الانتظار",
        statusCompleted: "مكتمل",
        statusRewarded: "تم المكافأة",
    }
}

interface ReferralStats {
    referralCode: string | null
    referralPoints: number
    totalReferrals: number
    pendingReferrals: number
    completedReferrals: number
    referrals: {
        id: string
        status: string
        pointsEarned: number
        createdAt: Date
        referred: {
            name: string
            email: string
        }
    }[]
}

export default function ReferralsPage() {
    const router = useRouter()
    const { language, dir } = useLanguage()
    const t = content[language]

    const [stats, setStats] = useState<ReferralStats | null>(null)
    const [referralLink, setReferralLink] = useState("")
    const [copied, setCopied] = useState(false)
    const [redeeming, setRedeeming] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadData()
    }, [])

    const loadData = async () => {
        const [codeResult, statsResult] = await Promise.all([
            getUserReferralCode(),
            getReferralStats()
        ])

        if (codeResult.code) {
            setReferralLink(`${APP_CONFIG.appUrl}/register?ref=${codeResult.code}`)
        }

        if (statsResult) {
            setStats(statsResult as ReferralStats)
        }

        setLoading(false)
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleShare = () => {
        const message = language === "ar"
            ? `سجّل في VoucherSys واحصل على 5 نقاط مجانية! استخدم رابط الإحالة: ${referralLink}`
            : `Sign up for VoucherSys and get 5 free points! Use my referral link: ${referralLink}`
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank")
    }

    const handleRedeem = async () => {
        if (!stats || stats.referralPoints < 1) return

        setRedeeming(true)
        const result = await redeemReferralPoints(stats.referralPoints)
        setRedeeming(false)

        if (result.success) {
            alert(t.redeemSuccess)
            loadData()
            router.refresh()
        } else {
            alert(result.error)
        }
    }

    const getStatusLabel = (status: string) => {
        switch (status) {
            case "PENDING": return t.statusPending
            case "COMPLETED": return t.statusCompleted
            case "REWARDED": return t.statusRewarded
            default: return status
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "PENDING": return "bg-amber-50 text-amber-600"
            case "COMPLETED": return "bg-blue-50 text-blue-600"
            case "REWARDED": return "bg-emerald-50 text-emerald-600"
            default: return "bg-slate-50 text-slate-600"
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full"></div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Gift size={32} className="text-white" />
                </div>
                <h1 className="text-3xl font-black text-slate-900">{t.title}</h1>
                <p className="text-slate-500 mt-2">{t.subtitle}</p>
            </div>

            {/* Referral Link Card */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white">
                <div className="flex items-center gap-2 mb-4">
                    <LinkIcon size={20} />
                    <span className="font-bold">{t.yourLink}</span>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex items-center gap-4">
                    <input
                        type="text"
                        value={referralLink}
                        readOnly
                        className="flex-1 bg-transparent border-none outline-none font-mono text-sm"
                        dir="ltr"
                    />
                    <button
                        onClick={handleCopy}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition-all ${copied ? "bg-emerald-500" : "bg-white/20 hover:bg-white/30"
                            }`}
                    >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                        {copied ? t.copied : t.copyLink}
                    </button>
                </div>
                <button
                    onClick={handleShare}
                    className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                >
                    <Share2 size={20} />
                    {t.shareWhatsApp}
                </button>
            </div>

            {/* How It Works */}
            <div className="bg-white rounded-3xl border border-slate-100 p-8">
                <h2 className="text-xl font-bold text-slate-900 mb-6">{t.howItWorks}</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[t.step1, t.step2, t.step3, t.step4].map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold flex-shrink-0">
                                {i + 1}
                            </div>
                            <p className="text-slate-600 text-sm">{step}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center">
                    <Users size={24} className="text-blue-600 mx-auto mb-2" />
                    <div className="text-3xl font-black text-slate-900">{stats?.totalReferrals || 0}</div>
                    <div className="text-sm text-slate-500">{t.totalReferrals}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center">
                    <Clock size={24} className="text-amber-600 mx-auto mb-2" />
                    <div className="text-3xl font-black text-slate-900">{stats?.pendingReferrals || 0}</div>
                    <div className="text-sm text-slate-500">{t.pending}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center">
                    <CheckCircle size={24} className="text-emerald-600 mx-auto mb-2" />
                    <div className="text-3xl font-black text-slate-900">{stats?.completedReferrals || 0}</div>
                    <div className="text-sm text-slate-500">{t.completed}</div>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-6 text-center">
                    <Coins size={24} className="text-indigo-600 mx-auto mb-2" />
                    <div className="text-3xl font-black text-slate-900">{stats?.referralPoints || 0}</div>
                    <div className="text-sm text-slate-500">{t.pointsEarned}</div>
                </div>
            </div>

            {/* Redeem Button */}
            {stats && stats.referralPoints > 0 && (
                <button
                    onClick={handleRedeem}
                    disabled={redeeming}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:from-emerald-700 hover:to-teal-700 transition-all disabled:opacity-50"
                >
                    <Gift size={20} />
                    {redeeming ? t.redeeming : `${t.redeemPoints} (${stats.referralPoints} ${language === "ar" ? "نقطة" : "points"})`}
                </button>
            )}

            {/* Referral History */}
            {stats && stats.referrals.length > 0 && (
                <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900">{t.referralHistory}</h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {stats.referrals.map((referral) => (
                            <div key={referral.id} className="p-4 flex items-center justify-between">
                                <div>
                                    <div className="font-bold text-slate-900">{referral.referred.name}</div>
                                    <div className="text-sm text-slate-500">{referral.referred.email}</div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(referral.status)}`}>
                                        {getStatusLabel(referral.status)}
                                    </span>
                                    {referral.pointsEarned > 0 && (
                                        <span className="text-emerald-600 font-bold">+{referral.pointsEarned}</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Empty State */}
            {stats && stats.referrals.length === 0 && (
                <div className="bg-slate-50 rounded-2xl p-12 text-center text-slate-500">
                    <Users size={48} className="mx-auto mb-4 opacity-50" />
                    <p>{t.noReferrals}</p>
                </div>
            )}
        </div>
    )
}

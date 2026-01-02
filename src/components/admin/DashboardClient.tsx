"use client"

import { Ticket, Users, PieChart, Plus, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        title: "Dashboard",
        subtitle: "Overview of your voucher system performance.",
        newVoucher: "New Voucher",
        activeVouchers: "Active Vouchers",
        redeemed: "Redeemed",
        totalCampaigns: "Total Campaigns",
        noActivity: "No Recent Activity",
        noActivityDesc: "No vouchers created or redeemed recently. Start by creating a new campaign or distributing vouchers.",
        createNow: "Create Voucher Now",
    },
    ar: {
        title: "لوحة التحكم",
        subtitle: "نظرة عامة على أداء نظام القسائم لديك.",
        newVoucher: "قسيمة جديدة",
        activeVouchers: "القسائم النشطة",
        redeemed: "تم استردادها",
        totalCampaigns: "إجمالي الحملات",
        noActivity: "لا يوجد نشاط حديث",
        noActivityDesc: "لم يتم إنشاء أو استرداد أي قسائم مؤخراً. ابدأ بإنشاء حملة جديدة أو توزيع القسائم.",
        createNow: "إنشاء قسيمة الآن",
    }
}

interface DashboardClientProps {
    stats: {
        activeVouchers: number
        redeemedVouchers: number
        totalCampaigns: number
    }
}

export default function DashboardClient({ stats }: DashboardClientProps) {
    const { language } = useLanguage()
    const t = content[language]

    const cards = [
        { label: t.activeVouchers, value: stats.activeVouchers, icon: Ticket, color: "text-blue-600", bg: "bg-blue-50" },
        { label: t.redeemed, value: stats.redeemedVouchers, icon: Users, color: "text-emerald-600", bg: "bg-emerald-50" },
        { label: t.totalCampaigns, value: stats.totalCampaigns, icon: PieChart, color: "text-indigo-600", bg: "bg-indigo-50" },
    ]

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.title}</h1>
                    <p className="text-slate-500 mt-1">{t.subtitle}</p>
                </div>
                <div className="flex gap-3">
                    <Link href="/admin/vouchers/new" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
                        <Plus size={18} />
                        {t.newVoucher}
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center ${card.color}`}>
                                <card.icon size={24} />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                +12% <ArrowUpRight size={12} />
                            </span>
                        </div>
                        <div className="text-4xl font-black text-slate-900 mb-1">{card.value}</div>
                        <div className="text-sm font-medium text-slate-500">{card.label}</div>
                    </div>
                ))}
            </div>

            {/* Recent Activity Placeholder */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8 text-center py-20">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <Ticket size={32} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{t.noActivity}</h3>
                <p className="text-slate-500 max-w-md mx-auto mb-6">
                    {t.noActivityDesc}
                </p>
                <Link href="/admin/vouchers/new" className="inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700">
                    {t.createNow} {language === "ar" ? "←" : "→"}
                </Link>
            </div>
        </div>
    )
}

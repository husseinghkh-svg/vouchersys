"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Ticket, WalletCards, Settings, LogOut, ScanLine, Coins, Users } from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        brand: "VoucherSys",
        dashboard: "Dashboard",
        vouchers: "Vouchers",
        campaigns: "Campaigns",
        scanQR: "Scan QR",
        points: "Points",
        referrals: "Referrals",
        settings: "Settings",
        logout: "Logout",
    },
    ar: {
        brand: "VoucherSys",
        dashboard: "لوحة التحكم",
        vouchers: "القسائم",
        campaigns: "الحملات",
        scanQR: "مسح QR",
        points: "النقاط",
        referrals: "الإحالات",
        settings: "الإعدادات",
        logout: "تسجيل الخروج",
    }
}

export default function AdminSidebar() {
    const pathname = usePathname()
    const { language } = useLanguage()
    const t = content[language]

    const items = [
        { name: t.dashboard, href: "/admin", icon: LayoutDashboard },
        { name: t.vouchers, href: "/admin/vouchers", icon: Ticket },
        { name: t.campaigns, href: "/admin/campaigns", icon: WalletCards },
        { name: t.scanQR, href: "/admin/scan", icon: ScanLine },
        { name: t.points, href: "/admin/subscription", icon: Coins },
        { name: t.referrals, href: "/admin/referrals", icon: Users },
        { name: t.settings, href: "/admin/settings", icon: Settings },
    ]

    return (
        <aside className="w-72 bg-white border-l border-slate-100 flex flex-col h-screen sticky top-0 shadow-xl shadow-slate-200/50 z-40 hidden md:flex">
            <div className="p-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
                    V
                </div>
                <span className="text-xl font-black text-slate-900">{t.brand}</span>
            </div>

            <nav className="flex-1 px-6 space-y-2">
                {items.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href))
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${isActive
                                ? "bg-blue-50 text-blue-700"
                                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                                }`}
                        >
                            <item.icon size={18} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-6 border-t border-slate-100">
                <Link
                    href="/api/auth/signout"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 transition-all"
                >
                    <LogOut size={18} />
                    {t.logout}
                </Link>
            </div>
        </aside>
    )
}

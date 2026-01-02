import { auth } from "@/auth"
import { redirect } from "next/navigation"
import AdminSidebar from "@/components/layout/AdminSidebar"
import prisma from "@/lib/prisma"
import { Coins, Globe } from "lucide-react"
import LanguageSwitcher from "@/components/ui/LanguageSwitcher"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    // Fetch user with points
    const user = await prisma.user.findUnique({
        where: { email: session.user.email! },
        select: { name: true, points: true }
    })

    return (
        <div className="flex min-h-screen bg-slate-50/50" dir="rtl">
            <AdminSidebar />
            <main className="flex-1 overflow-auto">
                {/* Desktop Header with Welcome */}
                <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-30 border-b border-slate-100 px-8 py-4 hidden md:flex justify-between items-center">
                    <div className="font-bold text-slate-700">
                        أهلاً بك، <span className="text-slate-900">{user?.name || "مستخدم"}</span> 👋
                    </div>
                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />
                        <div className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 px-4 py-2 rounded-xl border border-amber-100">
                            <Coins size={18} className="text-amber-600" />
                            <span className="text-sm font-bold text-amber-700">
                                {user?.points || 0} نقطة
                            </span>
                        </div>
                    </div>
                </header>

                {/* Mobile Header */}
                <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-30 border-b border-slate-100 px-4 py-3 flex justify-between items-center md:hidden">
                    <div className="font-bold text-slate-900 text-sm">VoucherSys</div>
                    <div className="flex items-center gap-2">
                        <LanguageSwitcher />
                        <div className="flex items-center gap-1 bg-amber-50 px-3 py-1.5 rounded-lg">
                            <Coins size={14} className="text-amber-600" />
                            <span className="text-xs font-bold text-amber-700">{user?.points || 0}</span>
                        </div>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}

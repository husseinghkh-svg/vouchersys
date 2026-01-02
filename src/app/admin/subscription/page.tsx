import { auth } from "@/auth"
import { redirect } from "next/navigation"
import prisma from "@/lib/prisma"
import { POINTS_PACKAGES } from "@/lib/packages"
import { APP_CONFIG } from "@/lib/config"
import { Coins, Plus, Check, Zap } from "lucide-react"
import Link from "next/link"

export default async function SubscriptionPage() {
    const session = await auth()
    if (!session?.user?.email) redirect("/login")

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { name: true, points: true }
    })

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black text-slate-900">إدارة النقاط</h1>
                <p className="text-slate-500 mt-1">اشترِ نقاط إضافية لإنشاء المزيد من القسائم</p>
            </div>

            {/* Current Balance */}
            <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 border border-amber-100">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-bold text-amber-600 mb-2">رصيدك الحالي</p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-5xl font-black text-amber-700">{user?.points || 0}</span>
                            <span className="text-xl font-bold text-amber-600">نقطة</span>
                        </div>
                        <p className="text-sm text-amber-500 mt-2">كل نقطة = قسيمة واحدة</p>
                    </div>
                    <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center">
                        <Coins size={40} className="text-amber-600" />
                    </div>
                </div>
            </div>

            {/* Packages */}
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-6">اشترِ نقاط إضافية</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {POINTS_PACKAGES.filter(p => p.price > 0).map((pkg) => (
                        <div
                            key={pkg.id}
                            className={`relative bg-white rounded-2xl p-6 border-2 transition-all hover:shadow-lg ${pkg.popular
                                ? "border-blue-500 shadow-md"
                                : "border-slate-100 hover:border-blue-200"
                                }`}
                        >
                            {pkg.popular && (
                                <div className="absolute -top-3 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                    <Zap size={12} />
                                    الأفضل قيمة
                                </div>
                            )}

                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-slate-900">{pkg.name}</h3>
                                    <p className="text-3xl font-black text-slate-900 mt-1">
                                        {pkg.points} <span className="text-base font-bold text-slate-500">نقطة</span>
                                    </p>
                                </div>
                                <div className="text-left">
                                    <span className="text-2xl font-black text-blue-600">{pkg.price}</span>
                                    <span className="text-sm text-slate-500 mr-1">{APP_CONFIG.currency.symbol}</span>
                                </div>
                            </div>

                            <ul className="space-y-2 mb-4">
                                {pkg.features.slice(0, 3).map((f, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                                        <Check size={14} className="text-emerald-500" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href={`/checkout?package=${pkg.id}`}
                                className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${pkg.popular
                                    ? "bg-blue-600 text-white hover:bg-blue-700"
                                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                                    }`}>
                                <Plus size={16} />
                                شراء
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* All Plans Link */}
            <div className="text-center pt-4">
                <Link href="/pricing" className="text-blue-600 font-bold hover:underline">
                    عرض جميع الباقات والتفاصيل &larr;
                </Link>
            </div>
        </div>
    )
}

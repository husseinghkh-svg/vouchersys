import Link from "next/link"
import prisma from "@/lib/prisma"
import { Plus } from "lucide-react"
import CampaignsGrid from "@/components/campaigns/CampaignsGrid"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function CampaignsPage() {
    const session = await auth()
    if (!session?.user?.email) redirect("/login")

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true }
    })

    if (!user) redirect("/login")

    const campaigns = await prisma.campaign.findMany({
        where: { userId: user.id }, // Filter by current user
        orderBy: { startDate: "desc" },
        include: { _count: { select: { vouchers: true } } }
    })

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">سجل الحملات</h1>
                    <p className="text-slate-500 mt-1">إدارة حملات القسائم وعرض التقارير.</p>
                </div>
                <Link href="/admin/campaigns/new" className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20">
                    <Plus size={18} />
                    حملة جديدة
                </Link>
            </div>

            <CampaignsGrid campaigns={campaigns} />
        </div>
    )
}

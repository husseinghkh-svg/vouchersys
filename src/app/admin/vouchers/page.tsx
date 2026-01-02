import Link from "next/link"
import prisma from "@/lib/prisma"
import { Plus } from "lucide-react"
import VouchersTable from "@/components/vouchers/VouchersTable"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export default async function VouchersPage() {
    const session = await auth()
    if (!session?.user?.email) redirect("/login")

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true }
    })

    if (!user) redirect("/login")

    const vouchers = await prisma.voucher.findMany({
        where: { userId: user.id }, // Filter by current user
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            code: true,
            value: true,
            type: true,
            status: true,
            currentUses: true,
            maxUses: true,
            customerName: true,
            customerPhone: true,
            logs: {
                orderBy: { redeemedAt: "desc" },
                take: 1
            }
        }
    })

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-black text-slate-900">سجل القسائم</h1>
                <Link href="/admin/vouchers/new" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-blue-700 transition">
                    <Plus size={16} />
                    جديد
                </Link>
            </div>

            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <VouchersTable vouchers={vouchers} />
            </div>
        </div>
    )
}

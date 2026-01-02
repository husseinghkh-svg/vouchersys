"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function deleteVoucher(id: string) {
    // Delete related redemption logs first
    await prisma.redemptionLog.deleteMany({
        where: { voucherId: id }
    })

    // Delete the voucher
    await prisma.voucher.delete({
        where: { id }
    })

    revalidatePath("/admin/vouchers")
}

export async function bulkDeleteVouchers(ids: string[]) {
    await prisma.redemptionLog.deleteMany({
        where: { voucherId: { in: ids } }
    })

    await prisma.voucher.deleteMany({
        where: { id: { in: ids } }
    })

    revalidatePath("/admin/vouchers")
}

export async function updateVoucher(id: string, formData: FormData) {
    const value = Number(formData.get("value"))
    const type = formData.get("type") as "FIXED" | "PERCENTAGE"
    const status = formData.get("status") as string
    const maxUses = Number(formData.get("maxUses"))
    const customerName = formData.get("customerName") as string
    const customerPhone = formData.get("customerPhone") as string

    await prisma.voucher.update({
        where: { id },
        data: {
            value,
            type,
            status,
            maxUses,
            customerName: customerName || null,
            customerPhone: customerPhone || null,
        }
    })

    revalidatePath("/admin/vouchers")
    redirect("/admin/vouchers")
}

export async function getVoucher(id: string) {
    return prisma.voucher.findUnique({
        where: { id },
        include: { campaign: true }
    })
}

"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function deleteCampaign(id: string) {
    // Delete related vouchers' redemption logs first
    const vouchers = await prisma.voucher.findMany({
        where: { campaignId: id },
        select: { id: true }
    })

    for (const voucher of vouchers) {
        await prisma.redemptionLog.deleteMany({
            where: { voucherId: voucher.id }
        })
    }

    // Delete vouchers
    await prisma.voucher.deleteMany({
        where: { campaignId: id }
    })

    // Delete the campaign
    await prisma.campaign.delete({
        where: { id }
    })

    revalidatePath("/admin/campaigns")
}

export async function bulkDeleteCampaigns(ids: string[]) {
    for (const id of ids) {
        const vouchers = await prisma.voucher.findMany({
            where: { campaignId: id },
            select: { id: true }
        })

        const voucherIds = vouchers.map(v => v.id)

        await prisma.redemptionLog.deleteMany({
            where: { voucherId: { in: voucherIds } }
        })

        await prisma.voucher.deleteMany({
            where: { campaignId: id }
        })
    }

    await prisma.campaign.deleteMany({
        where: { id: { in: ids } }
    })

    revalidatePath("/admin/campaigns")
}

export async function updateCampaign(id: string, formData: FormData) {
    const name = formData.get("name") as string
    const description = formData.get("description") as string

    await prisma.campaign.update({
        where: { id },
        data: {
            name,
            description: description || null,
        }
    })

    revalidatePath("/admin/campaigns")
    redirect("/admin/campaigns")
}

export async function getCampaign(id: string) {
    return prisma.campaign.findUnique({
        where: { id },
        include: { vouchers: true }
    })
}

"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

// Update campaign details
export async function updateCampaign(id: string, data: { name: string; description?: string }) {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    try {
        await prisma.campaign.update({
            where: { id },
            data: {
                name: data.name,
                description: data.description || null,
            }
        })

        revalidatePath(`/admin/campaigns/${id}`)
        return { success: true }
    } catch (error) {
        console.error("Failed to update campaign:", error)
        return { success: false, error: "فشل في تحديث الحملة" }
    }
}

// Add voucher to campaign
export async function addVoucherToCampaign(
    campaignId: string,
    data: { customerName: string; customerPhone: string; value: number; type: "FIXED" | "PERCENTAGE" }
) {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true, points: true }
    })

    if (!user) {
        return { success: false, error: "المستخدم غير موجود" }
    }

    if (user.points < 1) {
        return { success: false, error: "لا تملك نقاط كافية لإضافة قسيمة" }
    }

    try {
        const code = `VOU-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`

        await prisma.$transaction([
            prisma.voucher.create({
                data: {
                    code,
                    value: data.value,
                    type: data.type,
                    maxUses: 1,
                    status: "ACTIVE",
                    campaignId,
                    userId: user.id,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                }
            }),
            prisma.user.update({
                where: { id: user.id },
                data: { points: { decrement: 1 } }
            })
        ])

        revalidatePath(`/admin/campaigns/${campaignId}`)
        revalidatePath("/admin")
        return { success: true }
    } catch (error) {
        console.error("Failed to add voucher:", error)
        return { success: false, error: "فشل في إضافة القسيمة" }
    }
}

// Remove voucher from campaign
export async function removeVoucherFromCampaign(voucherId: string, campaignId: string) {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    try {
        // Delete redemption logs first
        await prisma.redemptionLog.deleteMany({
            where: { voucherId }
        })

        // Delete voucher
        await prisma.voucher.delete({
            where: { id: voucherId }
        })

        revalidatePath(`/admin/campaigns/${campaignId}`)
        revalidatePath("/admin/vouchers")
        return { success: true }
    } catch (error) {
        console.error("Failed to remove voucher:", error)
        return { success: false, error: "فشل في حذف القسيمة" }
    }
}

// Delete campaign
export async function deleteCampaign(id: string) {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    try {
        // Get all vouchers
        const vouchers = await prisma.voucher.findMany({
            where: { campaignId: id },
            select: { id: true }
        })

        const voucherIds = vouchers.map(v => v.id)

        // Delete redemption logs
        await prisma.redemptionLog.deleteMany({
            where: { voucherId: { in: voucherIds } }
        })

        // Delete vouchers
        await prisma.voucher.deleteMany({
            where: { campaignId: id }
        })

        // Delete campaign
        await prisma.campaign.delete({
            where: { id }
        })

        revalidatePath("/admin/campaigns")
        return { success: true }
    } catch (error) {
        console.error("Failed to delete campaign:", error)
        return { success: false, error: "فشل في حذف الحملة" }
    }
}

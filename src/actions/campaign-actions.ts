"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"

export type CustomerInput = {
    name: string
    phone: string
}

export type CreateCampaignInput = {
    name: string
    description?: string
    voucherCount: number
    voucherValue: number
    voucherType: "FIXED" | "PERCENTAGE"
    customers: CustomerInput[]
}

export async function createCampaignWithVouchers(data: CreateCampaignInput) {
    try {
        // Check authentication
        const session = await auth()
        if (!session?.user?.email) {
            return { success: false, error: "يجب تسجيل الدخول" }
        }

        const voucherCount = data.customers.length

        // Check user points
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true, points: true }
        })

        if (!user) {
            return { success: false, error: "المستخدم غير موجود" }
        }

        if (user.points < voucherCount) {
            return {
                success: false,
                error: `لا تملك نقاط كافية. تحتاج ${voucherCount} نقطة ولديك ${user.points} فقط`
            }
        }

        console.log("Creating campaign with data:", data)

        // Use transaction to create campaign, vouchers, and deduct points
        const result = await prisma.$transaction(async (tx) => {
            // 1. Create Campaign with userId
            const campaign = await tx.campaign.create({
                data: {
                    name: data.name,
                    description: data.description,
                    startDate: new Date(),
                    userId: user.id, // Link to current user
                }
            })

            // 2. Generate Vouchers with userId
            const vouchersData = data.customers.map((customer) => {
                const code = `VOU-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`
                return {
                    code,
                    value: data.voucherValue,
                    type: data.voucherType,
                    maxUses: 1,
                    status: "ACTIVE",
                    campaignId: campaign.id,
                    userId: user.id, // Link to current user
                    customerName: customer.name,
                    customerPhone: customer.phone
                }
            })

            await tx.voucher.createMany({
                data: vouchersData
            })

            // 3. Deduct points
            await tx.user.update({
                where: { id: user.id },
                data: { points: { decrement: voucherCount } }
            })

            return campaign
        })

        revalidatePath("/admin/campaigns")
        revalidatePath("/admin")
        return { success: true, campaignId: result.id }

    } catch (error) {
        console.error("Failed to create campaign:", error)
        return { success: false, error: "حدث خطأ أثناء إنشاء الحملة" }
    }
}

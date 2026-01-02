"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export type RedeemResult = {
    success: boolean
    message: string
    voucher?: {
        code: string
        value: number
        type: string
        customerName: string | null
    }
}

export async function redeemVoucher(code: string): Promise<RedeemResult> {
    try {
        const voucher = await prisma.voucher.findUnique({
            where: { code },
            include: { campaign: true }
        })

        if (!voucher) {
            return { success: false, message: "القسيمة غير موجودة" }
        }

        if (voucher.status !== "ACTIVE") {
            return { success: false, message: "القسيمة مستخدمة أو منتهية الصلاحية" }
        }

        if (voucher.expiryDate && new Date() > voucher.expiryDate) {
            // Mark as expired
            await prisma.voucher.update({
                where: { id: voucher.id },
                data: { status: "EXPIRED" }
            })
            return { success: false, message: "القسيمة منتهية الصلاحية" }
        }

        if (voucher.currentUses >= voucher.maxUses) {
            await prisma.voucher.update({
                where: { id: voucher.id },
                data: { status: "REDEEMED" }
            })
            return { success: false, message: "تم استخدام القسيمة بالكامل" }
        }

        // Redeem the voucher
        const newUses = voucher.currentUses + 1
        const newStatus = newUses >= voucher.maxUses ? "REDEEMED" : "ACTIVE"

        await prisma.voucher.update({
            where: { id: voucher.id },
            data: {
                currentUses: newUses,
                status: newStatus
            }
        })

        // Log the redemption
        await prisma.redemptionLog.create({
            data: {
                voucherId: voucher.id,
                deviceInfo: "Admin Scanner"
            }
        })

        revalidatePath("/admin/vouchers")
        revalidatePath("/admin/scan")

        return {
            success: true,
            message: "تم استرداد القسيمة بنجاح!",
            voucher: {
                code: voucher.code,
                value: voucher.value,
                type: voucher.type,
                customerName: voucher.customerName
            }
        }

    } catch (error) {
        console.error("Redeem error:", error)
        return { success: false, message: "حدث خطأ أثناء الاسترداد" }
    }
}

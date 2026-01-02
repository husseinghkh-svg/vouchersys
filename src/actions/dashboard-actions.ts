"use server"

import prisma from "@/lib/prisma"
import { auth } from "@/auth"

export async function getDashboardStats() {
    try {
        const session = await auth()
        if (!session?.user?.email) {
            return {
                totalVouchers: 0,
                activeVouchers: 0,
                redeemedVouchers: 0,
                totalCampaigns: 0
            }
        }

        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true }
        })

        if (!user) {
            return {
                totalVouchers: 0,
                activeVouchers: 0,
                redeemedVouchers: 0,
                totalCampaigns: 0
            }
        }

        const [totalVouchers, activeVouchers, redeemedVouchers, totalCampaigns] = await Promise.all([
            prisma.voucher.count({ where: { userId: user.id } }),
            prisma.voucher.count({ where: { userId: user.id, status: "ACTIVE" } }),
            prisma.voucher.count({ where: { userId: user.id, status: "REDEEMED" } }),
            prisma.campaign.count({ where: { userId: user.id } }),
        ])

        return {
            totalVouchers,
            activeVouchers,
            redeemedVouchers,
            totalCampaigns
        }
    } catch (error) {
        console.error("Error fetching stats:", error)
        return {
            totalVouchers: 0,
            activeVouchers: 0,
            redeemedVouchers: 0,
            totalCampaigns: 0
        }
    }
}

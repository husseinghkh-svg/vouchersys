"use server"

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"

// Generate unique referral code
function generateReferralCode(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    let code = ""
    for (let i = 0; i < 8; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return code
}

// Get or create user's referral code
export async function getUserReferralCode(): Promise<{ code: string | null; error?: string }> {
    const session = await auth()
    if (!session?.user?.email) {
        return { code: null, error: "يجب تسجيل الدخول" }
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true, referralCode: true }
    })

    if (!user) {
        return { code: null, error: "المستخدم غير موجود" }
    }

    // If user doesn't have a referral code, generate one
    if (!user.referralCode) {
        let code = generateReferralCode()
        let exists = await prisma.user.findUnique({ where: { referralCode: code } })
        while (exists) {
            code = generateReferralCode()
            exists = await prisma.user.findUnique({ where: { referralCode: code } })
        }

        await prisma.user.update({
            where: { id: user.id },
            data: { referralCode: code }
        })

        return { code }
    }

    return { code: user.referralCode }
}

// Get referral stats for current user
export async function getReferralStats() {
    const session = await auth()
    if (!session?.user?.email) {
        return null
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: {
            id: true,
            referralCode: true,
            referralPoints: true,
            referralsMade: {
                include: {
                    referred: {
                        select: { name: true, email: true }
                    }
                },
                orderBy: { createdAt: "desc" }
            }
        }
    })

    if (!user) return null

    const totalReferrals = user.referralsMade.length
    const pendingReferrals = user.referralsMade.filter(r => r.status === "PENDING").length
    const completedReferrals = user.referralsMade.filter(r => r.status === "COMPLETED" || r.status === "REWARDED").length

    return {
        referralCode: user.referralCode,
        referralPoints: user.referralPoints,
        totalReferrals,
        pendingReferrals,
        completedReferrals,
        referrals: user.referralsMade
    }
}

// Complete a referral when referred user makes a purchase
export async function completeReferral(userId: string) {
    const referral = await prisma.referral.findFirst({
        where: {
            referredId: userId,
            status: "PENDING"
        }
    })

    if (!referral) return

    // Mark as completed and reward referrer with 5 points
    const pointsToEarn = 5

    await prisma.$transaction([
        prisma.referral.update({
            where: { id: referral.id },
            data: {
                status: "REWARDED",
                pointsEarned: pointsToEarn,
                completedAt: new Date(),
                rewardedAt: new Date()
            }
        }),
        prisma.user.update({
            where: { id: referral.referrerId },
            data: {
                referralPoints: { increment: pointsToEarn }
            }
        })
    ])
}

// Redeem referral points for main points
export async function redeemReferralPoints(pointsToRedeem: number): Promise<{ success: boolean; error?: string }> {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true, referralPoints: true }
    })

    if (!user) {
        return { success: false, error: "المستخدم غير موجود" }
    }

    if (user.referralPoints < pointsToRedeem) {
        return { success: false, error: "لا تملك نقاط إحالة كافية" }
    }

    await prisma.user.update({
        where: { id: user.id },
        data: {
            referralPoints: { decrement: pointsToRedeem },
            points: { increment: pointsToRedeem }
        }
    })

    revalidatePath("/admin/referrals")
    revalidatePath("/admin")
    return { success: true }
}

// Process referral code during registration
export async function processReferralCode(referralCode: string, newUserId: string): Promise<boolean> {
    if (!referralCode) return false

    const referrer = await prisma.user.findUnique({
        where: { referralCode: referralCode.toUpperCase() }
    })

    if (!referrer) return false

    // Create referral record
    await prisma.$transaction([
        prisma.referral.create({
            data: {
                referrerId: referrer.id,
                referredId: newUserId,
                status: "PENDING"
            }
        }),
        prisma.user.update({
            where: { id: newUserId },
            data: { referredById: referrer.id }
        })
    ])

    return true
}

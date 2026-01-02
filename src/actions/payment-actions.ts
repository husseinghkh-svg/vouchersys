"use server"

import prisma from "@/lib/prisma"
import { auth } from "@/auth"
import { revalidatePath } from "next/cache"
import { POINTS_PACKAGES } from "@/lib/packages"
import { completeReferral } from "./referral-actions"

// Create a new order
export async function createOrder(packageId: string): Promise<{ success: boolean; orderId?: string; error?: string }> {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true }
    })

    if (!user) {
        return { success: false, error: "المستخدم غير موجود" }
    }

    const pkg = POINTS_PACKAGES.find(p => p.id === packageId)
    if (!pkg) {
        return { success: false, error: "الباقة غير موجودة" }
    }

    if (pkg.price === 0) {
        return { success: false, error: "هذه الباقة مجانية" }
    }

    try {
        const order = await prisma.order.create({
            data: {
                userId: user.id,
                packageId: pkg.id,
                packageName: pkg.name,
                points: pkg.points,
                amount: pkg.price,
                currency: "USD",
                status: "PENDING"
            }
        })

        return { success: true, orderId: order.id }
    } catch (error) {
        console.error("Failed to create order:", error)
        return { success: false, error: "فشل في إنشاء الطلب" }
    }
}

// Get order by ID
export async function getOrder(orderId: string) {
    const session = await auth()
    if (!session?.user?.email) {
        return null
    }

    const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { user: { select: { email: true } } }
    })

    if (!order || order.user.email !== session.user.email) {
        return null
    }

    return order
}

// Complete order (simulate payment success)
export async function completeOrder(orderId: string, paymentMethod: string = "card"): Promise<{ success: boolean; error?: string }> {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { user: true }
    })

    if (!order || order.user.email !== session.user.email) {
        return { success: false, error: "الطلب غير موجود" }
    }

    if (order.status !== "PENDING") {
        return { success: false, error: "تم معالجة هذا الطلب مسبقاً" }
    }

    try {
        await prisma.$transaction([
            // Update order status
            prisma.order.update({
                where: { id: orderId },
                data: {
                    status: "COMPLETED",
                    paymentMethod,
                    paymentId: `PAY-${Date.now()}`,
                    completedAt: new Date()
                }
            }),
            // Add points to user
            prisma.user.update({
                where: { id: order.userId },
                data: {
                    points: { increment: order.points }
                }
            })
        ])

        // Complete referral if this is user's first purchase
        await completeReferral(order.userId)

        revalidatePath("/admin")
        revalidatePath("/admin/subscription")
        return { success: true }
    } catch (error) {
        console.error("Failed to complete order:", error)
        return { success: false, error: "فشل في إتمام الطلب" }
    }
}

// Get user's order history
export async function getOrderHistory() {
    const session = await auth()
    if (!session?.user?.email) {
        return []
    }

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        select: { id: true }
    })

    if (!user) return []

    const orders = await prisma.order.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" }
    })

    return orders
}

// Cancel pending order
export async function cancelOrder(orderId: string): Promise<{ success: boolean; error?: string }> {
    const session = await auth()
    if (!session?.user?.email) {
        return { success: false, error: "يجب تسجيل الدخول" }
    }

    const order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { user: { select: { email: true } } }
    })

    if (!order || order.user.email !== session.user.email) {
        return { success: false, error: "الطلب غير موجود" }
    }

    if (order.status !== "PENDING") {
        return { success: false, error: "لا يمكن إلغاء هذا الطلب" }
    }

    await prisma.order.update({
        where: { id: orderId },
        data: { status: "FAILED" }
    })

    return { success: true }
}

"use server"

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { auth } from "@/auth"

const createVoucherSchema = z.object({
    value: z.coerce.number().min(1, "القيمة يجب أن تكون أكبر من 0"),
    type: z.enum(["FIXED", "PERCENTAGE"]),
    maxUses: z.coerce.number().min(1, "عدد المرات يجب أن يكون 1 على الأقل"),
    expiryDate: z.coerce.date().optional(),
    customerName: z.string().optional(),
    customerPhone: z.string().optional(),
})

export async function createVoucher(prevState: any, formData: FormData) {
    try {
        // Check authentication
        const session = await auth()
        if (!session?.user?.email) {
            return { error: "يجب تسجيل الدخول" }
        }

        // Get user with points
        const user = await prisma.user.findUnique({
            where: { email: session.user.email },
            select: { id: true, points: true }
        })

        if (!user) {
            return { error: "المستخدم غير موجود" }
        }

        if (user.points < 1) {
            return { error: "لا تملك نقاط كافية لإنشاء قسيمة. رصيدك: 0 نقطة" }
        }

        const rawData = {
            value: formData.get("value"),
            type: formData.get("type"),
            maxUses: formData.get("maxUses"),
            expiryDate: formData.get("expiryDate") ? new Date(formData.get("expiryDate") as string) : undefined,
            customerName: formData.get("customerName") || undefined,
            customerPhone: formData.get("customerPhone") || undefined,
        }

        const validatedFields = createVoucherSchema.safeParse(rawData)

        if (!validatedFields.success) {
            return {
                error: "يرجى التحقق من المدخلات",
                fieldErrors: validatedFields.error.flatten().fieldErrors,
            }
        }

        const { value, type, maxUses, expiryDate, customerName, customerPhone } = validatedFields.data

        // Generate a random unique code
        const code = `VOU-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`

        // Create voucher and deduct 1 point in a transaction
        await prisma.$transaction([
            prisma.voucher.create({
                data: {
                    code,
                    value,
                    type,
                    maxUses,
                    expiryDate,
                    customerName: customerName || null,
                    customerPhone: customerPhone || null,
                    currentUses: 0,
                    status: "ACTIVE",
                    userId: user.id, // Link to current user
                },
            }),
            prisma.user.update({
                where: { id: user.id },
                data: { points: { decrement: 1 } }
            })
        ])

        revalidatePath("/admin")
        revalidatePath("/admin/vouchers")

    } catch (error) {
        console.error("Failed to create voucher:", error)
        return { error: "حدث خطأ أثناء إنشاء القسيمة" }
    }

    redirect("/admin/vouchers")
}

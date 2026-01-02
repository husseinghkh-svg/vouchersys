"use server"

import prisma from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { z } from "zod"
import { generateVerificationCode, getVerificationExpiry, sendVerificationEmail, sendVerificationSMS } from "@/lib/verification"
import { processReferralCode } from "./referral-actions"

const registerSchema = z.object({
    name: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
    username: z.string().min(3, "اسم المستخدم يجب أن يكون 3 أحرف على الأقل").regex(/^[a-zA-Z0-9_]+$/, "اسم المستخدم يقبل أحرف إنجليزية وأرقام فقط"),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    phone: z.string().optional(),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
    confirmPassword: z.string(),
    referralCode: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور غير متطابقة",
    path: ["confirmPassword"],
})

export async function registerAction(_prevState: unknown, formData: FormData) {
    const rawData = {
        name: formData.get("name"),
        username: formData.get("username"),
        email: formData.get("email"),
        phone: formData.get("phone") || undefined,
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
        referralCode: formData.get("referralCode") || undefined,
    }

    const validatedFields = registerSchema.safeParse(rawData)

    if (!validatedFields.success) {
        return {
            error: "يرجى التحقق من المدخلات",
            fieldErrors: validatedFields.error.flatten().fieldErrors,
        }
    }

    const { name, username, email, phone, password, referralCode } = validatedFields.data

    // Check if email already exists
    const existingEmail = await prisma.user.findUnique({
        where: { email }
    })

    if (existingEmail) {
        return { error: "البريد الإلكتروني مستخدم بالفعل" }
    }

    // Check if username already exists
    const existingUsername = await prisma.user.findUnique({
        where: { username }
    })

    if (existingUsername) {
        return { error: "اسم المستخدم مستخدم بالفعل" }
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    // Generate verification code
    const verificationCode = generateVerificationCode()
    const verificationExpiry = getVerificationExpiry()

    // Create user with verification code
    const user = await prisma.user.create({
        data: {
            name,
            username,
            email,
            phone: phone || null,
            passwordHash,
            points: 5,
            role: "ADMIN",
            emailVerified: null,
            phoneVerified: false,
            verificationCode,
            verificationExpiry,
        }
    })

    // Process referral code if provided
    if (referralCode) {
        await processReferralCode(referralCode, user.id)
    }

    // Send verification email
    await sendVerificationEmail(email, verificationCode, name)

    // Send verification SMS if phone provided
    if (phone) {
        await sendVerificationSMS(phone, verificationCode)
    }

    // Redirect to verification page
    redirect(`/verify?email=${encodeURIComponent(email)}`)
}

// Resend verification code
export async function resendVerificationCode(email: string): Promise<{ success: boolean; error?: string }> {
    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        return { success: false, error: "المستخدم غير موجود" }
    }

    if (user.emailVerified) {
        return { success: false, error: "البريد الإلكتروني مُفعّل بالفعل" }
    }

    const verificationCode = generateVerificationCode()
    const verificationExpiry = getVerificationExpiry()

    await prisma.user.update({
        where: { email },
        data: { verificationCode, verificationExpiry }
    })

    await sendVerificationEmail(email, verificationCode, user.name)

    if (user.phone) {
        await sendVerificationSMS(user.phone, verificationCode)
    }

    return { success: true }
}

// Verify code action
export async function verifyCodeAction(email: string, code: string): Promise<{ success: boolean; error?: string }> {
    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        return { success: false, error: "المستخدم غير موجود" }
    }

    if (user.emailVerified) {
        return { success: true }
    }

    if (!user.verificationCode || !user.verificationExpiry) {
        return { success: false, error: "لا يوجد كود تحقق" }
    }

    if (new Date() > user.verificationExpiry) {
        return { success: false, error: "انتهت صلاحية الكود. اطلب كود جديد" }
    }

    if (user.verificationCode !== code) {
        return { success: false, error: "الكود غير صحيح" }
    }

    // Mark as verified
    await prisma.user.update({
        where: { email },
        data: {
            emailVerified: new Date(),
            phoneVerified: user.phone ? true : false,
            verificationCode: null,
            verificationExpiry: null,
        }
    })

    return { success: true }
}

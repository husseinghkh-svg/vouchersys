// Email and SMS verification services
// Using Resend for email (Free: 3,000 emails/month)
// SMS: Console log for development (use Twilio for production)

import { Resend } from "resend"

// Initialize Resend (get API key from https://resend.com)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

// Generate 6-digit verification code
export function generateVerificationCode(): string {
    return Math.floor(100000 + Math.random() * 900000).toString()
}

// Get expiry time (15 minutes from now)
export function getVerificationExpiry(): Date {
    return new Date(Date.now() + 15 * 60 * 1000)
}

// Send verification email using Resend
export async function sendVerificationEmail(email: string, code: string, name: string): Promise<boolean> {
    console.log(`📧 Sending verification email to ${email} with code: ${code}`)

    // If no API key, just log (development mode)
    if (!resend) {
        console.log(`
        ========================================
        📧 VERIFICATION EMAIL (Dev Mode)
        ========================================
        To: ${email}
        Name: ${name}
        Code: ${code}
        ========================================
        
        ⚠️ Set RESEND_API_KEY in .env to send real emails
        Get free API key at: https://resend.com
        `)
        return true
    }

    try {
        await resend.emails.send({
            from: "VoucherSys <onboarding@resend.dev>", // Use resend.dev for testing, or your verified domain
            to: email,
            subject: "🔐 كود التحقق - VoucherSys",
            html: `
                <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px;">
                    <div style="text-align: center; margin-bottom: 30px;">
                        <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #3B82F6, #6366F1); border-radius: 16px; display: inline-flex; align-items: center; justify-content: center; color: white; font-size: 24px; font-weight: bold;">V</div>
                    </div>
                    
                    <h1 style="color: #1E293B; font-size: 24px; margin-bottom: 10px; text-align: center;">مرحباً ${name}! 👋</h1>
                    
                    <p style="color: #64748B; font-size: 16px; text-align: center; margin-bottom: 30px;">
                        استخدم الكود التالي لتفعيل حسابك في VoucherSys
                    </p>
                    
                    <div style="background: #F1F5F9; border-radius: 16px; padding: 30px; text-align: center; margin-bottom: 30px;">
                        <div style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #1E293B; font-family: monospace;">
                            ${code}
                        </div>
                        <p style="color: #94A3B8; font-size: 14px; margin-top: 15px;">
                            صالح لمدة 15 دقيقة
                        </p>
                    </div>
                    
                    <p style="color: #94A3B8; font-size: 14px; text-align: center;">
                        إذا لم تطلب هذا الكود، يمكنك تجاهل هذه الرسالة بأمان.
                    </p>
                    
                    <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 30px 0;">
                    
                    <p style="color: #CBD5E1; font-size: 12px; text-align: center;">
                        © VoucherSys - نظام إدارة القسائم الذكي
                    </p>
                </div>
            `
        })
        console.log(`✅ Email sent successfully to ${email}`)
        return true
    } catch (error) {
        console.error("❌ Failed to send email:", error)
        return false
    }
}

// Send verification SMS (mock for development)
export async function sendVerificationSMS(phone: string, code: string): Promise<boolean> {
    console.log(`
    ========================================
    📱 VERIFICATION SMS
    ========================================
    To: ${phone}
    Code: ${code}
    Message: كود التحقق الخاص بك في VoucherSys هو: ${code}
    ========================================
    
    ⚠️ For production, integrate with Twilio or MessageBird
    `)

    // For production with Twilio:
    // const client = require('twilio')(process.env.TWILIO_SID, process.env.TWILIO_AUTH_TOKEN)
    // await client.messages.create({
    //     body: `كود التحقق الخاص بك في VoucherSys هو: ${code}`,
    //     from: process.env.TWILIO_PHONE_NUMBER,
    //     to: phone
    // })

    return true
}

// Verify code
export function isCodeValid(storedCode: string | null, inputCode: string, expiry: Date | null): boolean {
    if (!storedCode || !expiry) return false
    if (new Date() > expiry) return false
    return storedCode === inputCode
}

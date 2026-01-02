"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Mail, RefreshCw, CheckCircle, Shield } from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"
import { verifyCodeAction, resendVerificationCode } from "@/actions/register-actions"

const content = {
    en: {
        title: "Verify Your Account",
        subtitle: "Enter the verification code sent to your email",
        codeLabel: "Verification Code",
        codePlaceholder: "Enter 6-digit code",
        verifyButton: "Verify",
        verifying: "Verifying...",
        resend: "Didn't receive code?",
        resendButton: "Resend Code",
        resending: "Sending...",
        resent: "Code sent!",
        success: "Account Verified!",
        successDesc: "Your account has been verified successfully. You can now login.",
        loginButton: "Go to Login",
        backToRegister: "Back to Register",
        codeExpired: "Code expired. Please request a new one.",
        invalidCode: "Invalid code. Please try again.",
    },
    ar: {
        title: "تفعيل حسابك",
        subtitle: "أدخل كود التحقق المرسل إلى بريدك الإلكتروني",
        codeLabel: "كود التحقق",
        codePlaceholder: "أدخل الكود المكون من 6 أرقام",
        verifyButton: "تحقق",
        verifying: "جاري التحقق...",
        resend: "لم تستلم الكود؟",
        resendButton: "إعادة إرسال",
        resending: "جاري الإرسال...",
        resent: "تم إرسال الكود!",
        success: "تم تفعيل الحساب!",
        successDesc: "تم تفعيل حسابك بنجاح. يمكنك الآن تسجيل الدخول.",
        loginButton: "الذهاب لتسجيل الدخول",
        backToRegister: "العودة للتسجيل",
        codeExpired: "انتهت صلاحية الكود. اطلب كود جديد.",
        invalidCode: "الكود غير صحيح. حاول مرة أخرى.",
    }
}

export default function VerifyPage() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const email = searchParams.get("email") || ""
    const { language, dir } = useLanguage()
    const t = content[language]

    const [code, setCode] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [resending, setResending] = useState(false)
    const [resent, setResent] = useState(false)
    const [verified, setVerified] = useState(false)

    const handleVerify = async () => {
        if (code.length !== 6) {
            setError(t.invalidCode)
            return
        }

        setLoading(true)
        setError("")

        const result = await verifyCodeAction(email, code)

        if (result.success) {
            setVerified(true)
        } else {
            setError(result.error || t.invalidCode)
        }

        setLoading(false)
    }

    const handleResend = async () => {
        setResending(true)
        setError("")

        const result = await resendVerificationCode(email)

        if (result.success) {
            setResent(true)
            setTimeout(() => setResent(false), 3000)
        } else {
            setError(result.error || "")
        }

        setResending(false)
    }

    if (verified) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 to-teal-50 p-4" dir={dir}>
                <div className="w-full max-w-md text-center">
                    <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                            <CheckCircle size={40} className="text-emerald-600" />
                        </div>
                        <h1 className="text-2xl font-black text-slate-900">{t.success}</h1>
                        <p className="text-slate-500">{t.successDesc}</p>
                        <Link
                            href="/login"
                            className="block w-full bg-emerald-600 text-white p-4 rounded-xl font-bold hover:bg-emerald-700 transition-colors"
                        >
                            {t.loginButton}
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-4" dir={dir}>
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Shield size={32} className="text-blue-600" />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900">{t.title}</h1>
                    <p className="text-slate-500 mt-2">{t.subtitle}</p>
                    <p className="text-blue-600 font-mono text-sm mt-2" dir="ltr">{email}</p>
                </div>

                {/* Form */}
                <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold text-center border border-red-100">
                            {error}
                        </div>
                    )}

                    {resent && (
                        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl text-sm font-bold text-center border border-emerald-100">
                            {t.resent}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">{t.codeLabel}</label>
                        <input
                            type="text"
                            value={code}
                            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                            placeholder={t.codePlaceholder}
                            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-2xl text-center tracking-[0.5em]"
                            dir="ltr"
                            maxLength={6}
                        />
                    </div>

                    <button
                        onClick={handleVerify}
                        disabled={loading || code.length !== 6}
                        className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? t.verifying : t.verifyButton}
                    </button>

                    <div className="text-center">
                        <p className="text-slate-500 text-sm mb-2">{t.resend}</p>
                        <button
                            onClick={handleResend}
                            disabled={resending}
                            className="text-blue-600 font-bold hover:underline flex items-center gap-2 mx-auto"
                        >
                            <RefreshCw size={16} className={resending ? "animate-spin" : ""} />
                            {resending ? t.resending : t.resendButton}
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6">
                    <Link href="/register" className="text-slate-500 hover:text-slate-700 text-sm">
                        {t.backToRegister}
                    </Link>
                </div>
            </div>
        </div>
    )
}

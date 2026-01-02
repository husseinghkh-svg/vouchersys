"use client"

import { loginAction } from "@/actions/auth-actions"
import { useActionState } from "react"
import Link from "next/link"
import { Mail, Lock, Sparkles } from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        title: "Login to your account",
        subtitle: "Welcome back! Enter your credentials",
        email: "Email",
        password: "Password",
        loginButton: "Login",
        loggingIn: "Logging in...",
        noAccount: "Don't have an account?",
        register: "Create Account",
        forgotPassword: "Forgot password?",
        pricing: "Pricing",
        howItWorks: "How it Works",
        home: "Home",
        invalidCredentials: "Invalid credentials",
        registered: "Account created successfully! Please login.",
    },
    ar: {
        title: "تسجيل الدخول لحسابك",
        subtitle: "مرحباً بعودتك! أدخل بياناتك",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        loginButton: "تسجيل الدخول",
        loggingIn: "جاري الدخول...",
        noAccount: "ليس لديك حساب؟",
        register: "إنشاء حساب",
        forgotPassword: "نسيت كلمة المرور؟",
        pricing: "الأسعار",
        howItWorks: "كيف يعمل",
        home: "الرئيسية",
        invalidCredentials: "بيانات الدخول غير صحيحة",
        registered: "تم إنشاء الحساب بنجاح! يرجى تسجيل الدخول.",
    }
}

export default function LoginPage() {
    const [state, formAction, pending] = useActionState(loginAction, null)
    const { language, dir } = useLanguage()
    const t = content[language]

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-4" dir={dir}>
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">
                            V
                        </div>
                    </Link>
                    <h1 className="text-2xl font-black text-slate-900">{t.title}</h1>
                    <p className="text-slate-500 mt-2">{t.subtitle}</p>
                </div>

                {/* Form */}
                <form action={formAction} className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
                    {state?.error && (
                        <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold text-center border border-red-100">
                            {t.invalidCredentials}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">{t.email}</label>
                        <div className="relative">
                            <input
                                name="email"
                                type="email"
                                required
                                placeholder="example@email.com"
                                className={`w-full p-4 ${language === "ar" ? "pr-12" : "pl-12"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium`}
                                dir="ltr"
                            />
                            <div className={`absolute ${language === "ar" ? "right-4" : "left-4"} top-4 text-slate-400`}>
                                <Mail size={20} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700">{t.password}</label>
                        <div className="relative">
                            <input
                                name="password"
                                type="password"
                                required
                                placeholder="••••••••"
                                className={`w-full p-4 ${language === "ar" ? "pr-12" : "pl-12"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500`}
                                dir="ltr"
                            />
                            <div className={`absolute ${language === "ar" ? "right-4" : "left-4"} top-4 text-slate-400`}>
                                <Lock size={20} />
                            </div>
                        </div>
                    </div>

                    <button
                        disabled={pending}
                        className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {pending ? t.loggingIn : t.loginButton}
                    </button>

                    <div className="text-center text-sm text-slate-500">
                        {t.noAccount}{" "}
                        <Link href="/register" className="text-blue-600 font-bold hover:underline">
                            {t.register}
                        </Link>
                    </div>
                </form>

                {/* Footer Links */}
                <div className="text-center mt-6 text-sm text-slate-400">
                    <Link href="/pricing" className="hover:text-slate-600">{t.pricing}</Link>
                    <span className="mx-2">•</span>
                    <Link href="/how-it-works" className="hover:text-slate-600">{t.howItWorks}</Link>
                    <span className="mx-2">•</span>
                    <Link href="/" className="hover:text-slate-600">{t.home}</Link>
                </div>
            </div>
        </div>
    )
}

"use client"

import { registerAction } from "@/actions/register-actions"
import { useActionState } from "react"
import Link from "next/link"
import { User, Mail, Lock, Sparkles, AtSign } from "lucide-react"
import { useLanguage } from "@/components/providers/LanguageProvider"

const content = {
    en: {
        title: "Create new account",
        subtitle: "Get 5 free points to start",
        freeOffer: "Register now and get 5 free vouchers!",
        fullName: "Full Name",
        username: "Username",
        usernameHint: "English letters and numbers only",
        email: "Email",
        password: "Password",
        passwordHint: "Minimum 6 characters",
        confirmPassword: "Confirm Password",
        registerButton: "Create Account",
        registering: "Creating account...",
        haveAccount: "Already have an account?",
        login: "Login",
        orWithEmail: "or with email",
        registerWithGoogle: "Sign up with Google",
        registerWithFacebook: "Sign up with Facebook",
        pricing: "Pricing",
        howItWorks: "How it Works",
        home: "Home",
    },
    ar: {
        title: "إنشاء حساب جديد",
        subtitle: "احصل على 5 نقاط مجانية للبدء",
        freeOffer: "سجّل الآن واحصل على 5 قسائم مجانية!",
        fullName: "الاسم الكامل",
        username: "اسم المستخدم",
        usernameHint: "أحرف إنجليزية وأرقام فقط",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        passwordHint: "6 أحرف على الأقل",
        confirmPassword: "تأكيد كلمة المرور",
        registerButton: "إنشاء حساب",
        registering: "جاري إنشاء الحساب...",
        haveAccount: "لديك حساب بالفعل؟",
        login: "تسجيل الدخول",
        orWithEmail: "أو بالبريد الإلكتروني",
        registerWithGoogle: "التسجيل بحساب Google",
        registerWithFacebook: "التسجيل بحساب Facebook",
        pricing: "الأسعار",
        howItWorks: "كيف يعمل",
        home: "الرئيسية",
    }
}

export default function RegisterPage() {
    const [state, formAction, pending] = useActionState(registerAction, null)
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
                <div className="bg-white rounded-3xl shadow-xl p-8 space-y-6">
                    {/* Social Login Buttons */}
                    <div className="space-y-3">
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-3 p-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all font-bold text-slate-700"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            {t.registerWithGoogle}
                        </button>
                        <button
                            type="button"
                            className="w-full flex items-center justify-center gap-3 p-3 rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all font-bold text-slate-700"
                        >
                            <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            {t.registerWithFacebook}
                        </button>
                    </div>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-slate-400 font-medium">{t.orWithEmail}</span>
                        </div>
                    </div>

                    {/* Free Points Banner */}
                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-xl p-3 flex items-center gap-3">
                        <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                            <Sparkles size={16} className="text-emerald-600" />
                        </div>
                        <p className="text-emerald-700 text-sm font-bold">{t.freeOffer}</p>
                    </div>

                    <form action={formAction} className="space-y-4">
                        {state?.error && (
                            <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold text-center border border-red-100">
                                {state.error}
                            </div>
                        )}

                        {/* Full Name */}
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-slate-700">{t.fullName}</label>
                            <div className="relative">
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    placeholder={language === "ar" ? "أحمد محمد" : "John Doe"}
                                    className={`w-full p-3 ${language === "ar" ? "pr-10" : "pl-10"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm`}
                                />
                                <div className={`absolute ${language === "ar" ? "right-3" : "left-3"} top-3 text-slate-400`}>
                                    <User size={18} />
                                </div>
                            </div>
                        </div>

                        {/* Username */}
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-slate-700">{t.username}</label>
                            <div className="relative">
                                <input
                                    name="username"
                                    type="text"
                                    required
                                    placeholder="ahmed_123"
                                    className={`w-full p-3 ${language === "ar" ? "pr-10" : "pl-10"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm`}
                                    dir="ltr"
                                />
                                <div className={`absolute ${language === "ar" ? "right-3" : "left-3"} top-3 text-slate-400`}>
                                    <AtSign size={18} />
                                </div>
                            </div>
                            <p className="text-xs text-slate-400">{t.usernameHint}</p>
                        </div>

                        {/* Email */}
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-slate-700">{t.email}</label>
                            <div className="relative">
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="example@email.com"
                                    className={`w-full p-3 ${language === "ar" ? "pr-10" : "pl-10"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-sm`}
                                    dir="ltr"
                                />
                                <div className={`absolute ${language === "ar" ? "right-3" : "left-3"} top-3 text-slate-400`}>
                                    <Mail size={18} />
                                </div>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-slate-700">{t.password}</label>
                            <div className="relative">
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className={`w-full p-3 ${language === "ar" ? "pr-10" : "pl-10"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm`}
                                    dir="ltr"
                                />
                                <div className={`absolute ${language === "ar" ? "right-3" : "left-3"} top-3 text-slate-400`}>
                                    <Lock size={18} />
                                </div>
                            </div>
                            <p className="text-xs text-slate-400">{t.passwordHint}</p>
                        </div>

                        {/* Confirm Password */}
                        <div className="space-y-1">
                            <label className="text-sm font-bold text-slate-700">{t.confirmPassword}</label>
                            <div className="relative">
                                <input
                                    name="confirmPassword"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    className={`w-full p-3 ${language === "ar" ? "pr-10" : "pl-10"} rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 text-sm`}
                                    dir="ltr"
                                />
                                <div className={`absolute ${language === "ar" ? "right-3" : "left-3"} top-3 text-slate-400`}>
                                    <Lock size={18} />
                                </div>
                            </div>
                        </div>

                        <button
                            disabled={pending}
                            className="w-full bg-slate-900 text-white p-3 rounded-xl font-bold hover:bg-slate-800 transition-colors disabled:opacity-50 mt-2"
                        >
                            {pending ? t.registering : t.registerButton}
                        </button>
                    </form>

                    <div className="text-center text-sm text-slate-500">
                        {t.haveAccount}{" "}
                        <Link href="/login" className="text-blue-600 font-bold hover:underline">
                            {t.login}
                        </Link>
                    </div>
                </div>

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

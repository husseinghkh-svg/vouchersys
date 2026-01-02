"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import Navbar from "@/components/layout/Navbar"
import { useLanguage } from "@/components/providers/LanguageProvider"

// Translations for landing page
const content = {
  en: {
    badge: "Smart Voucher Management System 🚀",
    heroTitle1: "Turn your customers into",
    heroTitle2: "marketers",
    heroTitle3: "with digital vouchers",
    heroDesc: "Forget expensive printing. Create smart QR Code vouchers, distribute easily, and track redemptions in real-time.",
    ctaPrimary: "Create First Voucher (Free)",
    ctaSecondary: "Watch Demo",
    stats: [
      { label: "Vouchers Created", value: "+5k" },
      { label: "Printing Costs", value: "0%" },
      { label: "Fraud Protection", value: "100%" },
      { label: "Uptime", value: "99.9%" },
    ],
    featuresTitle: "Everything you need for a successful campaign",
    featuresDesc: "We designed the system to be simple for beginners and powerful for professionals.",
    features: [
      { icon: "🖨️", title: "Save Paper & Printing", desc: "No need to print thousands of paper cards. Our system is fully digital, eco-friendly, and cost-saving.", color: "bg-blue-50 text-blue-600" },
      { icon: "🛡️", title: "Fraud Protection", desc: "Each QR code is unique and encrypted. Once used, it burns instantly. Cannot be copied or reused.", color: "bg-indigo-50 text-indigo-600" },
      { icon: "📈", title: "Real-time Analytics", desc: "Know exactly who used the discount, when, and where. Dashboard gives you complete campaign visibility.", color: "bg-emerald-50 text-emerald-600" }
    ],
    ctaTitle: "Ready to try the system?",
    ctaDesc: "Register now and get",
    ctaFreeVouchers: "5 free vouchers",
    ctaInstant: "instantly. No credit card required.",
    ctaButton: "Start Free Now 🚀",
    footerRights: "© 2026 VoucherSys. All rights reserved.",
    privacyPolicy: "Privacy Policy",
    terms: "Terms & Conditions",
    contactUs: "Contact Us",
  },
  ar: {
    badge: "نظام إدارة قسائم ذكي 🚀",
    heroTitle1: "حول عملائك إلى",
    heroTitle2: "مسوقين",
    heroTitle3: "عبر نظام قسائم رقمي",
    heroDesc: "تخلص من الطباعة المكلفة. أنشئ قسائم QR Code ذكية، وزعها بسهولة، وتتبع عمليات الاسترداد في الوقت الفعلي.",
    ctaPrimary: "أنشئ أول فاوتشر (مجاناً)",
    ctaSecondary: "شاهد العرض التوضيحي",
    stats: [
      { label: "فاوتشر تم إنشاؤه", value: "+5k" },
      { label: "تكاليف طباعة", value: "0%" },
      { label: "حماية من التزوير", value: "100%" },
      { label: "وقت تشغيل", value: "99.9%" },
    ],
    featuresTitle: "كل ما تحتاجه لإنجاح حملتك",
    featuresDesc: "صممنا النظام ليكون بسيطاً جداً للمبتدئين، وقوياً جداً للمحترفين.",
    features: [
      { icon: "🖨️", title: "وفر الورق والطباعة", desc: "لا داعي لطباعة آلاف الكروت الورقية التي تنتهي في القمامة. نظامنا رقمي بالكامل وصديق للبيئة وموفر للمال.", color: "bg-blue-50 text-blue-600" },
      { icon: "🛡️", title: "حماية من الاحتيال", desc: "كل كود QR فريد ومشفر. بمجرد استخدامه، يحترق فوراً. لا يمكن نسخ الكود أو استخدامه مرتين.", color: "bg-indigo-50 text-indigo-600" },
      { icon: "📈", title: "بيانات لحظية", desc: "اعرف بالضبط من استخدم الخصم ومتى وأين. لوحة تحكم تعطيك رؤية كاملة لنجاح حملتك التسويقية.", color: "bg-emerald-50 text-emerald-600" }
    ],
    ctaTitle: "جاهز لتجربة النظام؟",
    ctaDesc: "سجل الآن واحصل على",
    ctaFreeVouchers: "5 فواتشر مجانية",
    ctaInstant: "فوراً. لا حاجة لبطاقة ائتمان.",
    ctaButton: "ابدأ الآن مجاناً 🚀",
    footerRights: "© 2026 VoucherSys. جميع الحقوق محفوظة.",
    privacyPolicy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    contactUs: "اتصل بنا",
  }
}

export default function LandingPage() {
  const { language, dir } = useLanguage()
  const t = content[language]

  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-700`} dir={dir}>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-44 pb-32 overflow-hidden mx-4">
        <div className="absolute inset-0 bg-white rounded-3xl -z-10 shadow-sm border border-slate-100/50" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100/40 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3" />

        <div className="container mx-auto px-6 text-center max-w-5xl relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold tracking-wide border border-blue-100 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            {t.badge}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 leading-[1.1] mb-8"
          >
            {t.heroTitle1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{t.heroTitle2}</span> <br className="hidden md:block" />{t.heroTitle3}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-slate-500 mb-12 leading-relaxed max-w-3xl mx-auto"
          >
            {t.heroDesc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/register" className="group h-14 px-8 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center justify-center hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-1">
              <span>{t.ctaPrimary}</span>
              <span className={`${language === "ar" ? "mr-2 group-hover:-translate-x-1" : "ml-2 group-hover:translate-x-1"} transition-transform`}>{language === "ar" ? "←" : "→"}</span>
            </Link>
            <a href="#demo" className="h-14 px-8 rounded-full bg-white text-slate-700 border border-slate-200 font-bold text-lg flex items-center justify-center hover:bg-slate-50 hover:border-slate-300 transition-all">
              {t.ctaSecondary}
            </a>
          </motion.div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {t.stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-2">{stat.value}</div>
                <div className="text-base font-medium text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">{t.featuresTitle}</h2>
            <p className="text-xl text-slate-500">
              {t.featuresDesc}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 px-4">
            {t.features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-slate-200/60 transition-all hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${feature.color} flex items-center justify-center mb-8 text-3xl group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-lg text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden mx-4 rounded-[3rem] bg-slate-900 mb-10">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/30 rounded-full blur-[120px] translate-y-1/3 -translate-x-1/3" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">{t.ctaTitle}</h2>
          <p className="text-2xl text-slate-300 mb-12 max-w-3xl mx-auto font-light">
            {t.ctaDesc} <span className="text-white font-bold border-b-2 border-blue-500">{t.ctaFreeVouchers}</span> {t.ctaInstant}
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/register" className="inline-flex h-16 px-12 rounded-full bg-white text-slate-900 font-bold text-xl hover:bg-blue-50 transition-all shadow-2xl shadow-blue-900/50 items-center justify-center">
              {t.ctaButton}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 text-center md:flex justify-between items-center text-slate-500 font-medium">
          <div className="mb-4 md:mb-0">
            {t.footerRights}
          </div>
          <div className="flex justify-center gap-8">
            <a href="#" className="hover:text-blue-600 transition-colors">{t.privacyPolicy}</a>
            <a href="#" className="hover:text-blue-600 transition-colors">{t.terms}</a>
            <a href="#" className="hover:text-blue-600 transition-colors">{t.contactUs}</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

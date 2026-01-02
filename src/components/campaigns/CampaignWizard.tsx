"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { createCampaignWithVouchers, CreateCampaignInput, CustomerInput } from "@/actions/campaign-actions"
import { Users, Ticket, CheckCircle, ChevronLeft, ChevronRight, Save, User, Phone } from "lucide-react"
import { useRouter } from "next/navigation"

export default function CampaignWizard() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)

    // Form State
    const [formData, setFormData] = useState<Partial<CreateCampaignInput>>({
        name: "",
        voucherCount: 1,
        voucherType: "FIXED",
        voucherValue: 0,
        customers: []
    })

    // Step 1 Handler
    const handleStep1Submit = (e: React.FormEvent) => {
        e.preventDefault()
        // Initialize customers array based on count
        const currentCount = formData.customers?.length || 0
        const needed = (formData.voucherCount || 0)

        if (currentCount !== needed) {
            const newCustomers = Array(needed).fill({ name: "", phone: "" })
            // Preserve existing data if reducing count? For now just reset or fill
            setFormData(prev => ({ ...prev, customers: newCustomers }))
        }

        setStep(2)
    }

    // Step 2 Handler (Customer Update)
    const updateCustomer = (index: number, field: keyof CustomerInput, value: string) => {
        const newCustomers = [...(formData.customers || [])]
        newCustomers[index] = { ...newCustomers[index], [field]: value }
        setFormData(prev => ({ ...prev, customers: newCustomers }))
    }

    // Final Submit
    const handleSubmit = async () => {
        setLoading(true)
        try {
            const result = await createCampaignWithVouchers(formData as CreateCampaignInput)
            if (result.success) {
                router.push(`/admin/campaigns/${result.campaignId}`)
            } else {
                alert("حدث خطأ أثناء الإنشاء")
            }
        } catch (err) {
            console.error(err)
            alert("حدث خطأ غير متوقع")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto">
            {/* Steps Indicator */}
            <div className="flex justify-center mb-10 gap-4">
                {[1, 2, 3].map((s) => (
                    <div key={s} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all ${step >= s ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-500"}`}>
                        {s}
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="p-8"
                        >
                            <h2 className="text-2xl font-black text-slate-900 mb-6">تفاصيل الحملة</h2>
                            <form onSubmit={handleStep1Submit} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-slate-700">اسم الحملة</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                                        placeholder="مثلاً: خصم العودة للمدارس"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-slate-700">نوع الخصم</label>
                                        <select
                                            value={formData.voucherType}
                                            onChange={e => setFormData({ ...formData, voucherType: e.target.value as any })}
                                            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold bg-white"
                                        >
                                            <option value="FIXED">مبلغ ثابت</option>
                                            <option value="PERCENTAGE">نسبة مئوية</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="block text-sm font-bold text-slate-700">قيمة الخصم</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.voucherValue || ""}
                                            onChange={e => setFormData({ ...formData, voucherValue: Number(e.target.value) })}
                                            className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-sm font-bold text-slate-700">عدد القسائم المطلوب</label>
                                    <input
                                        required
                                        type="number"
                                        min="1"
                                        max="100"
                                        value={formData.voucherCount || ""}
                                        onChange={e => setFormData({ ...formData, voucherCount: Number(e.target.value) })}
                                        className="w-full p-4 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                                    />
                                    <p className="text-sm text-slate-500">سيتم إنشاء حقل بيانات لكل قسيمة في الخطوة التالية</p>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button type="submit" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2">
                                        التالي <ChevronLeft />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="p-8"
                        >
                            <h2 className="text-2xl font-black text-slate-900 mb-2">بيانات العملاء</h2>
                            <p className="text-slate-500 mb-6">أدخل بيانات العميل لكل قسيمة (اختياري)</p>

                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                                {formData.customers?.map((customer, i) => (
                                    <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 items-center">
                                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                                            {i + 1}
                                        </div>
                                        <div className="flex-1 relative">
                                            <input
                                                type="text"
                                                placeholder="اسم العميل"
                                                value={customer.name}
                                                onChange={e => updateCustomer(i, "name", e.target.value)}
                                                className="w-full p-3 pl-10 rounded-lg border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                            <User size={16} className="absolute left-3 top-3.5 text-slate-400" />
                                        </div>
                                        <div className="flex-1 relative">
                                            <input
                                                type="text"
                                                placeholder="رقم الهاتف (966...)"
                                                value={customer.phone}
                                                onChange={e => updateCustomer(i, "phone", e.target.value)}
                                                className="w-full p-3 pl-10 rounded-lg border border-slate-200 text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none"
                                            />
                                            <Phone size={16} className="absolute left-3 top-3.5 text-slate-400" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between pt-8 border-t border-slate-100 mt-6">
                                <button onClick={() => setStep(1)} className="text-slate-500 font-bold px-6 hover:text-slate-800">
                                    رجوع
                                </button>
                                <button onClick={() => setStep(3)} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 flex items-center gap-2">
                                    التالي <ChevronLeft />
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="p-8 text-center"
                        >
                            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle size={40} />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 mb-4">جاهز للإنشاء!</h2>
                            <p className="text-xl text-slate-500 mb-8 max-w-sm mx-auto">
                                سيتم إنشاء <span className="text-slate-900 font-bold">{formData.voucherCount} قسيمة</span> للحملة
                                <br />
                                <span className="text-blue-600 font-bold">"{formData.name}"</span>
                            </p>

                            <button
                                onClick={handleSubmit}
                                disabled={loading}
                                className="w-full max-w-sm bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 mb-4 flex items-center justify-center gap-3"
                            >
                                {loading ? "جاري المعالجة..." : (
                                    <>
                                        <Save size={20} />
                                        تأكيد وإنشاء القسائم
                                    </>
                                )}
                            </button>

                            <button onClick={() => setStep(2)} className="text-slate-400 font-bold hover:text-slate-600">
                                مراجعة البيانات
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

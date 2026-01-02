"use client"

import { useFormState } from "react-dom"
import { createVoucher } from "@/actions/voucher-actions"
import { SubmitButton } from "@/components/ui/submit-button"
import { Calendar, DollarSign, Hash, User, Phone } from "lucide-react"

const initialState = {
    error: "",
    fieldErrors: {},
}

export default function CreateVoucherForm() {
    const [state, action] = useFormState(createVoucher, initialState)

    return (
        <form action={action} className="space-y-6 max-w-xl">
            {state?.error && (
                <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-bold border border-red-100">
                    {state.error}
                </div>
            )}

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">نوع الخصم</label>
                    <div className="relative">
                        <select name="type" className="w-full p-3 rounded-xl border border-slate-200 bg-white appearance-none font-medium focus:ring-2 focus:ring-blue-500 outline-none">
                            <option value="FIXED">مبلغ ثابت</option>
                            <option value="PERCENTAGE">نسبة مئوية (%)</option>
                        </select>
                        <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                            <DollarSign size={18} />
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">القيمة</label>
                    <input
                        type="number"
                        name="value"
                        placeholder="مثلاً: 50"
                        className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                    />
                    {state?.fieldErrors?.value && <p className="text-xs text-red-500">{state.fieldErrors.value}</p>}
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">عدد مرات الاستخدام المسموحة</label>
                <div className="relative">
                    <input
                        type="number"
                        name="maxUses"
                        defaultValue={1}
                        className="w-full p-3 pl-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                    />
                    <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                        <Hash size={18} />
                    </div>
                </div>
                <p className="text-xs text-slate-400">اتركه 1 إذا كانت القسيمة للاستخدام مرة واحدة فقط.</p>
                {state?.fieldErrors?.maxUses && <p className="text-xs text-red-500">{state.fieldErrors.maxUses}</p>}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">تاريخ الانتهاء (اختياري)</label>
                <div className="relative">
                    <input
                        type="date"
                        name="expiryDate"
                        className="w-full p-3 pl-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 font-medium text-slate-600"
                    />
                    <div className="absolute left-3 top-3.5 text-slate-400 pointer-events-none">
                        <Calendar size={18} />
                    </div>
                </div>
            </div>

            {/* Customer Info Section */}
            <div className="border-t border-slate-100 pt-6 mt-6">
                <h3 className="text-sm font-bold text-slate-700 mb-4">بيانات العميل (اختياري - للإرسال عبر واتساب)</h3>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-600">اسم العميل</label>
                        <div className="relative">
                            <input
                                type="text"
                                name="customerName"
                                placeholder="أحمد محمد"
                                className="w-full p-3 pr-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="absolute right-3 top-3.5 text-slate-400 pointer-events-none">
                                <User size={18} />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-600">رقم الهاتف</label>
                        <div className="relative">
                            <input
                                type="tel"
                                name="customerPhone"
                                placeholder="966512345678"
                                className="w-full p-3 pr-10 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500"
                                dir="ltr"
                            />
                            <div className="absolute right-3 top-3.5 text-slate-400 pointer-events-none">
                                <Phone size={18} />
                            </div>
                        </div>
                        <p className="text-xs text-slate-400">أدخل الرقم بالصيغة الدولية بدون +</p>
                    </div>
                </div>
            </div>

            <div className="pt-4">
                <SubmitButton />
            </div>
        </form>
    )
}

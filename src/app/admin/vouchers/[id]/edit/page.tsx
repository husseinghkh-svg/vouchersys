import { getVoucher, updateVoucher } from "@/actions/voucher-manage-actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default async function EditVoucherPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const voucher = await getVoucher(id)

    if (!voucher) notFound()

    return (
        <div className="max-w-2xl mx-auto py-8">
            <Link href="/admin/vouchers" className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 font-bold">
                <ArrowRight size={18} />
                رجوع للقسائم
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                <h1 className="text-2xl font-black text-slate-900 mb-6">تعديل القسيمة</h1>
                <p className="text-slate-500 mb-8 font-mono">{voucher.code}</p>

                <form action={updateVoucher.bind(null, id)} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">القيمة</label>
                            <input
                                name="value"
                                type="number"
                                defaultValue={voucher.value}
                                required
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">النوع</label>
                            <select
                                name="type"
                                defaultValue={voucher.type}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold bg-white"
                            >
                                <option value="FIXED">مبلغ ثابت</option>
                                <option value="PERCENTAGE">نسبة مئوية</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">الحالة</label>
                            <select
                                name="status"
                                defaultValue={voucher.status}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold bg-white"
                            >
                                <option value="ACTIVE">نشط</option>
                                <option value="REDEEMED">مستخدم</option>
                                <option value="EXPIRED">منتهي</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">الحد الأقصى للاستخدام</label>
                            <input
                                name="maxUses"
                                type="number"
                                defaultValue={voucher.maxUses}
                                min="1"
                                required
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">اسم العميل</label>
                            <input
                                name="customerName"
                                type="text"
                                defaultValue={voucher.customerName || ""}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">هاتف العميل</label>
                            <input
                                name="customerPhone"
                                type="text"
                                defaultValue={voucher.customerPhone || ""}
                                className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                                dir="ltr"
                            />
                        </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                        >
                            حفظ التغييرات
                        </button>
                        <Link
                            href="/admin/vouchers"
                            className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                        >
                            إلغاء
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

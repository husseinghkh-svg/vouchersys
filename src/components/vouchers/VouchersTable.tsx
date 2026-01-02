"use client"

import { useState } from "react"
import Link from "next/link"
import { Edit, Trash2, CheckSquare, Square, XSquare, ExternalLink, MessageCircle } from "lucide-react"
import { bulkDeleteVouchers, deleteVoucher } from "@/actions/voucher-manage-actions"
import { formatCurrency, APP_CONFIG } from "@/lib/config"

interface Voucher {
    id: string
    code: string
    value: number
    type: string
    status: string
    currentUses: number
    maxUses: number
    customerName: string | null
    customerPhone: string | null
    logs: { redeemedAt: Date }[]
}

export default function VouchersTable({ vouchers }: { vouchers: Voucher[] }) {
    const [selected, setSelected] = useState<Set<string>>(new Set())
    const [deleting, setDeleting] = useState(false)
    const [confirmBulk, setConfirmBulk] = useState(false)

    const formatDate = (date: Date) => {
        return new Intl.DateTimeFormat("ar-EG", {
            dateStyle: "short",
            timeStyle: "short"
        }).format(date)
    }

    const toggleAll = () => {
        if (selected.size === vouchers.length) {
            setSelected(new Set())
        } else {
            setSelected(new Set(vouchers.map(v => v.id)))
        }
    }

    const toggleOne = (id: string) => {
        const newSet = new Set(selected)
        if (newSet.has(id)) {
            newSet.delete(id)
        } else {
            newSet.add(id)
        }
        setSelected(newSet)
    }

    const handleBulkDelete = async () => {
        setDeleting(true)
        await bulkDeleteVouchers(Array.from(selected))
        setSelected(new Set())
        setConfirmBulk(false)
        setDeleting(false)
    }

    const handleSingleDelete = async (id: string) => {
        await deleteVoucher(id)
    }

    const getWhatsAppLink = (voucher: Voucher) => {
        const message = `مرحباً ${voucher.customerName || ""}، تفضل قسيمة الخصم الخاصة بك:\n\n🎁 قيمة الخصم: ${formatCurrency(voucher.value, voucher.type)}\n\n📲 اضغط على الرابط لعرض القسيمة وطباعتها:\n${APP_CONFIG.appUrl}/voucher/${voucher.code}`
        return `https://wa.me/${voucher.customerPhone}?text=${encodeURIComponent(message)}`
    }

    return (
        <div>
            {/* Bulk Actions */}
            {selected.size > 0 && (
                <div className="mb-4 bg-blue-50 p-4 rounded-xl flex items-center justify-between">
                    <span className="font-bold text-blue-700">
                        تم تحديد {selected.size} قسيمة
                    </span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setSelected(new Set())}
                            className="px-4 py-2 rounded-lg bg-white text-slate-600 font-bold text-sm hover:bg-slate-100"
                        >
                            إلغاء التحديد
                        </button>
                        {confirmBulk ? (
                            <div className="flex gap-2">
                                <button
                                    onClick={handleBulkDelete}
                                    disabled={deleting}
                                    className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold text-sm hover:bg-red-700 disabled:opacity-50"
                                >
                                    {deleting ? "جاري الحذف..." : "تأكيد الحذف"}
                                </button>
                                <button
                                    onClick={() => setConfirmBulk(false)}
                                    className="px-4 py-2 rounded-lg bg-slate-200 text-slate-600 font-bold text-sm"
                                >
                                    إلغاء
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => setConfirmBulk(true)}
                                className="px-4 py-2 rounded-lg bg-red-600 text-white font-bold text-sm hover:bg-red-700 flex items-center gap-2"
                            >
                                <Trash2 size={16} />
                                حذف المحدد
                            </button>
                        )}
                    </div>
                </div>
            )}

            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                        <tr>
                            <th className="px-3 py-4 w-10">
                                <button onClick={toggleAll} className="text-slate-400 hover:text-slate-600">
                                    {selected.size === vouchers.length && vouchers.length > 0 ? (
                                        <CheckSquare size={18} />
                                    ) : selected.size > 0 ? (
                                        <XSquare size={18} />
                                    ) : (
                                        <Square size={18} />
                                    )}
                                </button>
                            </th>
                            <th className="px-3 py-4">الكود</th>
                            <th className="px-3 py-4">العميل</th>
                            <th className="px-3 py-4">القيمة</th>
                            <th className="px-3 py-4">الحالة</th>
                            <th className="px-3 py-4">إجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {vouchers.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                                    لا توجد قسائم حتى الآن
                                </td>
                            </tr>
                        ) : (
                            vouchers.map((voucher) => (
                                <tr key={voucher.id} className={`hover:bg-slate-50/50 transition-colors ${selected.has(voucher.id) ? "bg-blue-50/50" : ""}`}>
                                    <td className="px-3 py-4">
                                        <button onClick={() => toggleOne(voucher.id)} className="text-slate-400 hover:text-blue-600">
                                            {selected.has(voucher.id) ? <CheckSquare size={18} className="text-blue-600" /> : <Square size={18} />}
                                        </button>
                                    </td>
                                    <td className="px-3 py-4 font-mono font-bold text-slate-700 text-xs">{voucher.code}</td>
                                    <td className="px-3 py-4">
                                        {voucher.customerName ? (
                                            <div>
                                                <p className="font-bold text-slate-700 text-sm">{voucher.customerName}</p>
                                                {voucher.customerPhone && (
                                                    <p className="text-xs text-slate-400 font-mono" dir="ltr">{voucher.customerPhone}</p>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="text-slate-300">-</span>
                                        )}
                                    </td>
                                    <td className="px-3 py-4 font-bold text-sm">
                                        {formatCurrency(voucher.value, voucher.type)}
                                    </td>
                                    <td className="px-3 py-4">
                                        {voucher.status === "ACTIVE" ? (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                                                نشط
                                            </span>
                                        ) : voucher.status === "REDEEMED" ? (
                                            <div>
                                                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700">
                                                    مستخدم
                                                </span>
                                                {voucher.logs[0] && (
                                                    <p className="text-[10px] text-slate-400 mt-1">
                                                        {formatDate(voucher.logs[0].redeemedAt)}
                                                    </p>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-500">
                                                {voucher.status}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-3 py-4">
                                        <div className="flex items-center gap-1">
                                            {/* View QR */}
                                            <Link
                                                href={`/voucher/${voucher.code}`}
                                                target="_blank"
                                                className="text-purple-500 hover:text-purple-700 p-1.5 rounded-lg hover:bg-purple-50 transition-colors"
                                                title="عرض QR"
                                            >
                                                <ExternalLink size={15} />
                                            </Link>

                                            {/* WhatsApp */}
                                            {voucher.customerPhone && (
                                                <a
                                                    href={getWhatsAppLink(voucher)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-emerald-500 hover:text-emerald-700 p-1.5 rounded-lg hover:bg-emerald-50 transition-colors"
                                                    title="إرسال واتساب"
                                                >
                                                    <MessageCircle size={15} />
                                                </a>
                                            )}

                                            {/* Edit */}
                                            <Link
                                                href={`/admin/vouchers/${voucher.id}/edit`}
                                                className="text-blue-500 hover:text-blue-700 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                                                title="تعديل"
                                            >
                                                <Edit size={15} />
                                            </Link>

                                            {/* Delete */}
                                            <button
                                                onClick={() => handleSingleDelete(voucher.id)}
                                                className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
                                                title="حذف"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

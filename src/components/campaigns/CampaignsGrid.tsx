"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, WalletCards, ArrowRight, Edit, Trash2, CheckSquare, Square } from "lucide-react"
import { bulkDeleteCampaigns, deleteCampaign } from "@/actions/campaign-manage-actions"

interface Campaign {
    id: string
    name: string
    description: string | null
    startDate: Date
    _count: { vouchers: number }
}

export default function CampaignsGrid({ campaigns }: { campaigns: Campaign[] }) {
    const [selected, setSelected] = useState<Set<string>>(new Set())
    const [deleting, setDeleting] = useState(false)
    const [confirmBulk, setConfirmBulk] = useState(false)

    const toggleAll = () => {
        if (selected.size === campaigns.length) {
            setSelected(new Set())
        } else {
            setSelected(new Set(campaigns.map(c => c.id)))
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

    const getTotalVouchers = () => {
        return campaigns.filter(c => selected.has(c.id)).reduce((sum, c) => sum + c._count.vouchers, 0)
    }

    const handleBulkDelete = async () => {
        setDeleting(true)
        await bulkDeleteCampaigns(Array.from(selected))
        setSelected(new Set())
        setConfirmBulk(false)
        setDeleting(false)
    }

    if (campaigns.length === 0) {
        return (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-slate-100 border-dashed">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <WalletCards size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">لا توجد حملات</h3>
                <p className="text-slate-500 mb-6">لم تقم بإنشاء أي حملة ترويجية بعد.</p>
                <Link href="/admin/campaigns/new" className="text-blue-600 font-bold hover:underline">
                    إنشاء أول حملة &larr;
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Bulk Actions */}
            {selected.size > 0 && (
                <div className="bg-red-50 p-4 rounded-xl flex items-center justify-between">
                    <div>
                        <span className="font-bold text-red-700">
                            تم تحديد {selected.size} حملة
                        </span>
                        <span className="text-red-500 text-sm mr-2">
                            (سيتم حذف {getTotalVouchers()} قسيمة)
                        </span>
                    </div>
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
                                    {deleting ? "جاري الحذف..." : "تأكيد الحذف النهائي"}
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

            {/* Select All Button */}
            <div className="flex justify-end">
                <button
                    onClick={toggleAll}
                    className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-700 px-3 py-2 rounded-lg hover:bg-slate-100"
                >
                    {selected.size === campaigns.length ? (
                        <>
                            <CheckSquare size={16} />
                            إلغاء تحديد الكل
                        </>
                    ) : (
                        <>
                            <Square size={16} />
                            تحديد الكل
                        </>
                    )}
                </button>
            </div>

            {/* Campaigns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {campaigns.map((campaign) => (
                    <div
                        key={campaign.id}
                        className={`relative bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all ${selected.has(campaign.id) ? "border-red-300 bg-red-50/30" : "border-slate-100 hover:border-blue-100"
                            }`}
                    >
                        {/* Checkbox */}
                        <button
                            onClick={() => toggleOne(campaign.id)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-blue-600"
                        >
                            {selected.has(campaign.id) ? (
                                <CheckSquare size={20} className="text-red-600" />
                            ) : (
                                <Square size={20} />
                            )}
                        </button>

                        {/* Action Buttons */}
                        <div className="absolute top-4 left-4 flex gap-1">
                            <Link
                                href={`/admin/campaigns/${campaign.id}/edit`}
                                className="text-blue-500 hover:text-blue-700 p-1.5 rounded-lg hover:bg-blue-50 transition-colors"
                                title="تعديل"
                            >
                                <Edit size={16} />
                            </Link>
                        </div>

                        <Link href={`/admin/campaigns/${campaign.id}`} className="block group mt-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                                    <WalletCards size={20} />
                                </div>
                                <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full">
                                    {campaign.startDate.toLocaleDateString("ar-EG")}
                                </span>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                                {campaign.name}
                            </h3>
                            <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                                {campaign.description || "لا يوجد وصف"}
                            </p>

                            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                <span className="text-sm font-bold text-slate-600">
                                    {campaign._count.vouchers} قسيمة
                                </span>
                                <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <ArrowRight size={14} className="rotate-180" />
                                </span>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

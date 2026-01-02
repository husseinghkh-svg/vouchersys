"use client"

import { deleteCampaign } from "@/actions/campaign-manage-actions"
import { Trash2 } from "lucide-react"
import { useState } from "react"

export default function DeleteCampaignButton({ id, voucherCount }: { id: string; voucherCount: number }) {
    const [confirming, setConfirming] = useState(false)

    const handleDelete = async () => {
        await deleteCampaign(id)
    }

    if (confirming) {
        return (
            <div className="flex flex-col gap-2">
                <p className="text-xs text-red-600 font-bold">سيتم حذف {voucherCount} قسيمة!</p>
                <div className="flex gap-2">
                    <button
                        onClick={handleDelete}
                        className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-700"
                    >
                        تأكيد الحذف
                    </button>
                    <button
                        onClick={() => setConfirming(false)}
                        className="bg-slate-200 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-300"
                    >
                        إلغاء
                    </button>
                </div>
            </div>
        )
    }

    return (
        <button
            onClick={() => setConfirming(true)}
            className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
            title="حذف الحملة"
        >
            <Trash2 size={16} />
        </button>
    )
}

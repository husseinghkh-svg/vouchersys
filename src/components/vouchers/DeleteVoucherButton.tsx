"use client"

import { deleteVoucher } from "@/actions/voucher-manage-actions"
import { Trash2 } from "lucide-react"
import { useState } from "react"

export default function DeleteVoucherButton({ id }: { id: string }) {
    const [confirming, setConfirming] = useState(false)

    const handleDelete = async () => {
        await deleteVoucher(id)
    }

    if (confirming) {
        return (
            <div className="flex gap-2">
                <button
                    onClick={handleDelete}
                    className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-red-700"
                >
                    تأكيد
                </button>
                <button
                    onClick={() => setConfirming(false)}
                    className="bg-slate-200 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-300"
                >
                    إلغاء
                </button>
            </div>
        )
    }

    return (
        <button
            onClick={() => setConfirming(true)}
            className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition-colors"
            title="حذف"
        >
            <Trash2 size={16} />
        </button>
    )
}

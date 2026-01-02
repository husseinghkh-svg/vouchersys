"use client"
import { useFormStatus } from "react-dom"

export function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button
            type="submit"
            disabled={pending}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {pending ? "جاري الإنشاء..." : "إنشاء القسيمة"}
        </button>
    )
}

"use client"

export default function PrintButton() {
    return (
        <button
            onClick={() => window.print()}
            className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
        >
            طباعة / حفظ PDF
        </button>
    )
}

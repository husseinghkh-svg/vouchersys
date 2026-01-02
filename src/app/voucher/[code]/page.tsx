import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import QRCodeDisplay from "@/components/vouchers/QRCodeDisplay"
import PrintButton from "@/components/ui/PrintButton"
import { formatCurrency } from "@/lib/config"

export default async function VoucherPreviewPage({ params }: { params: Promise<{ code: string }> }) {
    const { code } = await params

    const voucher = await prisma.voucher.findUnique({
        where: { code },
        include: { campaign: true }
    })

    if (!voucher) notFound()

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-50 py-12 px-4" dir="rtl">
            <div className="max-w-md mx-auto">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 p-8 text-center">
                    {/* Logo */}
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 shadow-lg shadow-blue-500/30">
                        V
                    </div>

                    {/* Title */}
                    <h1 className="text-2xl font-black text-slate-900 mb-2">قسيمة خصم</h1>
                    {voucher.campaign && (
                        <p className="text-slate-500 mb-6">{voucher.campaign.name}</p>
                    )}

                    {/* QR Code */}
                    <div className="bg-white p-4 rounded-2xl border-2 border-dashed border-slate-200 inline-block mb-6">
                        <QRCodeDisplay value={voucher.code} size={200} />
                    </div>

                    {/* Code Display */}
                    <div className="bg-slate-50 rounded-xl p-4 mb-6">
                        <p className="text-xs text-slate-400 mb-1">كود القسيمة</p>
                        <p className="text-2xl font-mono font-black text-slate-900 tracking-wider select-all">
                            {voucher.code}
                        </p>
                    </div>

                    {/* Value */}
                    <div className="text-5xl font-black text-blue-600 mb-2">
                        {formatCurrency(voucher.value, voucher.type)}
                    </div>
                    <p className="text-slate-500 text-sm mb-6">
                        {voucher.type === "PERCENTAGE" ? "خصم بنسبة مئوية" : "خصم بمبلغ ثابت"}
                    </p>

                    {/* Status */}
                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${voucher.status === "ACTIVE"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-red-50 text-red-600"
                        }`}>
                        <span className={`w-2 h-2 rounded-full ${voucher.status === "ACTIVE" ? "bg-emerald-500" : "bg-red-500"}`}></span>
                        {voucher.status === "ACTIVE" ? "صالحة للاستخدام" : "مستخدمة أو منتهية"}
                    </div>

                    {/* Customer Info */}
                    {voucher.customerName && (
                        <div className="mt-6 pt-6 border-t border-slate-100 text-sm text-slate-500">
                            <p>مخصصة لـ: <span className="font-bold text-slate-700">{voucher.customerName}</span></p>
                        </div>
                    )}
                </div>

                {/* Print Button */}
                <div className="mt-6 text-center print:hidden">
                    <PrintButton />
                </div>

                {/* Footer */}
                <p className="text-center text-slate-400 text-xs mt-8 print:hidden">
                    VoucherSys - نظام إدارة القسائم
                </p>
            </div>
        </div>
    )
}

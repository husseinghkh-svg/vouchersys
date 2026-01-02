"use client"

import { useState, useCallback } from "react"
import { redeemVoucher, RedeemResult } from "@/actions/redeem-actions"
import QRScanner from "@/components/scanner/QRScanner"
import { CheckCircle, XCircle, Camera, RefreshCw, Ticket, Keyboard } from "lucide-react"
import { formatCurrency } from "@/lib/config"

export default function ScannerClient() {
    const [mode, setMode] = useState<"camera" | "manual">("camera")
    const [scanning, setScanning] = useState(true)
    const [result, setResult] = useState<RedeemResult | null>(null)
    const [loading, setLoading] = useState(false)
    const [manualCode, setManualCode] = useState("")

    const handleScan = useCallback(async (code: string) => {
        if (loading) return

        setLoading(true)
        setScanning(false)

        try {
            const res = await redeemVoucher(code)
            setResult(res)
        } catch (err) {
            setResult({ success: false, message: "حدث خطأ غير متوقع" })
        } finally {
            setLoading(false)
        }
    }, [loading])

    const handleManualSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (manualCode.trim()) {
            handleScan(manualCode.trim().toUpperCase())
        }
    }

    const resetScanner = () => {
        setResult(null)
        setScanning(true)
        setManualCode("")
    }

    return (
        <div className="max-w-lg mx-auto">
            {/* Mode Toggle */}
            {scanning && !loading && !result && (
                <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl">
                    <button
                        onClick={() => setMode("camera")}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all ${mode === "camera"
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        <Camera size={18} />
                        كاميرا
                    </button>
                    <button
                        onClick={() => setMode("manual")}
                        className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all ${mode === "manual"
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-slate-500 hover:text-slate-700"
                            }`}
                    >
                        <Keyboard size={18} />
                        إدخال يدوي
                    </button>
                </div>
            )}

            {/* Camera Scanner */}
            {scanning && mode === "camera" && (
                <div className="space-y-4">
                    <div className="bg-white rounded-3xl shadow-lg p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                                <Camera size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">مسح QR Code</h2>
                                <p className="text-sm text-slate-500">وجّه الكاميرا نحو القسيمة</p>
                            </div>
                        </div>
                        <QRScanner onScan={handleScan} isActive={scanning && mode === "camera"} />
                    </div>
                </div>
            )}

            {/* Manual Entry */}
            {scanning && mode === "manual" && (
                <div className="bg-white rounded-3xl shadow-lg p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Keyboard size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">إدخال الكود يدوياً</h2>
                            <p className="text-sm text-slate-500">أدخل كود القسيمة</p>
                        </div>
                    </div>
                    <form onSubmit={handleManualSubmit} className="space-y-4">
                        <input
                            type="text"
                            value={manualCode}
                            onChange={(e) => setManualCode(e.target.value)}
                            placeholder="VOU-XXXX-XXXX"
                            className="w-full p-4 text-center text-xl font-mono font-bold border-2 border-slate-200 rounded-xl focus:border-blue-500 outline-none uppercase tracking-wider"
                            dir="ltr"
                        />
                        <button
                            type="submit"
                            disabled={!manualCode.trim()}
                            className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            تحقق من القسيمة
                        </button>
                    </form>
                </div>
            )}

            {/* Loading */}
            {loading && (
                <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <Ticket size={32} className="text-blue-600" />
                    </div>
                    <p className="text-lg font-bold text-slate-700">جاري التحقق...</p>
                </div>
            )}

            {/* Result */}
            {result && !loading && (
                <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
                    {result.success ? (
                        <>
                            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle size={48} className="text-emerald-600" />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 mb-2">{result.message}</h2>
                            {result.voucher && (
                                <div className="bg-slate-50 rounded-xl p-4 mt-6 text-right space-y-2">
                                    <p className="text-sm text-slate-500">
                                        الكود: <span className="font-mono font-bold text-slate-700">{result.voucher.code}</span>
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        القيمة: <span className="font-bold text-blue-600">{formatCurrency(result.voucher.value, result.voucher.type)}</span>
                                    </p>
                                    {result.voucher.customerName && (
                                        <p className="text-sm text-slate-500">
                                            العميل: <span className="font-bold text-slate-700">{result.voucher.customerName}</span>
                                        </p>
                                    )}
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <XCircle size={48} className="text-red-600" />
                            </div>
                            <h2 className="text-2xl font-black text-slate-900 mb-2">فشل التحقق</h2>
                            <p className="text-slate-500">{result.message}</p>
                        </>
                    )}

                    <button
                        onClick={resetScanner}
                        className="mt-8 w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                    >
                        <RefreshCw size={18} />
                        مسح قسيمة أخرى
                    </button>
                </div>
            )}
        </div>
    )
}

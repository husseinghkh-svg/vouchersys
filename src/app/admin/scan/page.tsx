import ScannerClient from "./ScannerClient"

export default function ScanPage() {
    return (
        <div className="py-8">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-black text-slate-900 mb-2">استرداد القسائم</h1>
                <p className="text-slate-500">امسح QR Code القسيمة للتحقق وتفعيل الخصم</p>
            </div>
            <ScannerClient />
        </div>
    )
}

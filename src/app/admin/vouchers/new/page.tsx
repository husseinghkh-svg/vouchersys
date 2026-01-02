import CreateVoucherForm from "@/components/vouchers/CreateVoucherForm"

export default function CreateVoucherPage() {
    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-black text-slate-900 mb-2">إنشاء قسيمة جديدة</h1>
            <p className="text-slate-500 mb-8">قم بتعبئة البيانات التالية لإنشاء كود QR جديد.</p>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <CreateVoucherForm />
            </div>
        </div>
    )
}

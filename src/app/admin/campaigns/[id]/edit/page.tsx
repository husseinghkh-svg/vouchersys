import { getCampaign, updateCampaign } from "@/actions/campaign-manage-actions"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default async function EditCampaignPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const campaign = await getCampaign(id)

    if (!campaign) notFound()

    return (
        <div className="max-w-2xl mx-auto py-8">
            <Link href="/admin/campaigns" className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6 font-bold">
                <ArrowRight size={18} />
                رجوع للحملات
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                <h1 className="text-2xl font-black text-slate-900 mb-2">تعديل الحملة</h1>
                <p className="text-slate-500 mb-8">عدد القسائم: {campaign.vouchers.length}</p>

                <form action={updateCampaign.bind(null, id)} className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">اسم الحملة</label>
                        <input
                            name="name"
                            type="text"
                            defaultValue={campaign.name}
                            required
                            className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 font-bold"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">الوصف (اختياري)</label>
                        <textarea
                            name="description"
                            defaultValue={campaign.description || ""}
                            rows={3}
                            className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all"
                        >
                            حفظ التغييرات
                        </button>
                        <Link
                            href="/admin/campaigns"
                            className="px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all"
                        >
                            إلغاء
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

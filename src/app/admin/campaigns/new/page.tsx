import CampaignWizard from "@/components/campaigns/CampaignWizard"

export default function NewCampaignPage() {
    return (
        <div className="max-w-4xl mx-auto py-8">
            <div className="text-center mb-10">
                <h1 className="text-3xl font-black text-slate-900 mb-2">إنشاء حملة جديدة</h1>
                <p className="text-slate-500">أنشئ مجموعة قسائم دفعة واحدة مع تخصيص لكل عميل.</p>
            </div>
            <CampaignWizard />
        </div>
    )
}

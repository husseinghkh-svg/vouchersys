import prisma from "@/lib/prisma"
import { notFound } from "next/navigation"
import CampaignDetailClient from "@/components/campaigns/CampaignDetailClient"

export default async function CampaignDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const campaign = await prisma.campaign.findUnique({
        where: { id },
        include: { vouchers: true }
    })

    if (!campaign) notFound()

    // Serialize dates for client component
    const serializedCampaign = {
        ...campaign,
        startDate: campaign.startDate,
        vouchers: campaign.vouchers.map(v => ({
            ...v,
            createdAt: v.createdAt.toISOString(),
            updatedAt: v.updatedAt.toISOString(),
        }))
    }

    return <CampaignDetailClient campaign={serializedCampaign as any} />
}

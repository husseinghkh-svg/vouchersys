import { getDashboardStats } from "@/actions/dashboard-actions"
import DashboardClient from "@/components/admin/DashboardClient"

export default async function AdminDashboard() {
    const stats = await getDashboardStats()

    return <DashboardClient stats={stats} />
}

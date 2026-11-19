import Dashboard from "@/sections/admin/dashboard/dashboard";
import { getDashboardData } from "@/services/dashboard.service";

export default async function Home()
{
    return (
        <Dashboard data={await getDashboardData()} />
    );
}

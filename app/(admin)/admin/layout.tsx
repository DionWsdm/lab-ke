// app/(admin)/admin/layout.tsx
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";
import AdminNavbar from "@/components/adminnavbar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await getSession();

    if (!session.isLoggedIn) {
        redirect("/admin/login");
    }

    return (
        <div className="flex min-h-screen bg-[#FAF7F4]">
            <AdminNavbar isAuthenticated={session.isLoggedIn} />
            
            <main className="flex-1 pt-16 lg:pt-0 min-w-0 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}
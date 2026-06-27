import AdminNavbar from "@/components/adminnavbar";
import { getSession } from "@/lib/session";
import { redirect } from "next/navigation";

export default async function AdminLayout({ children }: 
    Readonly<{
    children: React.ReactNode;
}>) 
{
    const session = await getSession();
    
    console.log(session.isLoggedIn);
    
    return  (
        <div className="flex flex-row w-full">
            <AdminNavbar isAuthenticated={session.isLoggedIn}/>
            <div className="flex flex-col gap-5 w-full items-center py-10 bg-supporting-gray">
                {children}
            </div>
        </div>
    );
}
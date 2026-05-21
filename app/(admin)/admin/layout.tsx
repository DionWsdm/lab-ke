import AdminNavbar from "@/components/adminnavbar";

export default function AdminLayout({ children }: 
    Readonly<{
    children: React.ReactNode;
}>) 
{
    const loggedin = false;
    return  (
        <div className="w-full">
            <AdminNavbar />
            <div className="flex flex-col gap-5 pt-20 w-full h-screen">
                {children}
            </div>
        </div>
    );
}
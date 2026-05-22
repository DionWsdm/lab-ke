import AdminNavbar from "@/components/adminnavbar";

export default function AdminLayout({ children }: 
    Readonly<{
    children: React.ReactNode;
}>) 
{
    return  (
        <div className="flex flex-row w-full">
            <AdminNavbar />
            <div className="flex flex-col gap-5 w-full items-center py-10 bg-supporting-gray">
                {children}
            </div>
        </div>
    );
}
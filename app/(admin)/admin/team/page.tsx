import Staffs from "@/sections/public/who-are-we/staffs";


export default function Team()
{
    return (
        <div className="flex flex-col gap-5 w-7xl min-h-screen mx-auto px-6 py-12">
            <p className="text-h4 lg:text-h3 font-bold">Manage Team</p>
            <Staffs isAdmin />
        </div>
    );
}
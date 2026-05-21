import { isAuthenticated } from "@/middleware";
import Image from "next/image";
import { LogoText } from "./logo";

function UnauthenticatedAdminNavbar()
{
    return (
        <div className="absolute flex flex-row gap-10 h-20 items-center px-20 z-1 shadow-lg w-full">
            <LogoText width={120} height={62} />
            <p className="text-h4 text-base-primary">Admin Authentication</p>
        </div>
    );
}

function AuthenticatedAdminNavbar()
{
    return (
        <div>

        </div>
    );
}

export default function AdminNavbar()
{
    return isAuthenticated ? 
        <AuthenticatedAdminNavbar /> : 
        <UnauthenticatedAdminNavbar />
}
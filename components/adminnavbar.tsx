"use client"
import { isAuthenticated } from "@/middleware";
import { LogoText } from "./logo";
import { adminPages, AdminPageStateProps, AdminPageType } from "@/interfaces/interface";
import { useState } from "react";
import { entitle } from "@/utils/util";
import Link from "next/link";

function AdminNavbarLabel({ adminPage, current = false, onClick }: { adminPage: AdminPageType, current?: boolean, onClick: () => void })
{
    const { icon: Icon, title } = adminPage;
    const href = "/admin/" + (title === "dashboard" ? "" : title);
    const standardClassName = "flex flex-row items-center gap-2 w-full py-3 pl-9"

    const activeNavbarLabel = (
        <Link href={href} className={`${standardClassName} bg-red-100 border-base-primary border-l-3 hover:cursor-pointer`} onClick={onClick}>
            <Icon className="size-5"/>
            <p>{entitle(title)}</p>
        </Link >
    );
    
    const inactiveNavbarLabel = (
        <Link href={href} className={`${standardClassName} hover:bg-red-100 hover:cursor-pointer text-`} onClick={onClick}>
            <Icon className="size-5"/>
            <p>{entitle(title)}</p>
        </Link >
    );

    return current ? activeNavbarLabel : inactiveNavbarLabel;
}

function UnauthenticatedAdminNavbar()
{
    return (
        <div className="absolute flex flex-row gap-10 h-20 items-center px-20 z-1 shadow-lg w-full">
            <LogoText width={120} height={62} />
            <p className="text-h4 text-base-primary">Admin Authentication</p>
        </div>
    );
}

function AuthenticatedAdminNavbar({ adminPageStateProps }: { adminPageStateProps: AdminPageStateProps })
{
    const [currentPage, setCurrentPage] = adminPageStateProps;
    const currentPageTitle = currentPage.title;
    return (
        <div className="absolute flex flex-col gap-15 pt-10 items-center w-3xs shadow-lg border-base-tertiary border-r h-screen">
            <div className="flex flex-col gap-1">
                <LogoText width={120} height={180}/>
                <p className="text-h5 text-base-primary">Admin Dashboard</p>
                <p>Insitutional Portal</p>
            </div>
            <div className="flex flex-col gap-3 w-full">
                {
                    adminPages.map((adminPage, index) => 
                        <AdminNavbarLabel 
                            adminPage={adminPage} 
                            key={index} 
                            current={currentPageTitle === adminPage.title}
                            onClick={() => setCurrentPage(adminPage)}
                        />)
                }
            </div>
        </div>
    );
}

export default function AdminNavbar()
{
    const adminPageStateProps = useState<AdminPageType>(adminPages[0]); 
    return isAuthenticated ? 
        <AuthenticatedAdminNavbar adminPageStateProps={adminPageStateProps}/> : 
        <UnauthenticatedAdminNavbar />
}
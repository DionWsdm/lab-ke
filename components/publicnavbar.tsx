"use client"
import { useState } from "react";
import { PublicPageType, publicPages, PublicPageStateProps } from "@/interfaces/interface";
import Link from "next/link";
import { entitle } from "@/utils/util";
import { Button } from "./ui/button";
import { LogoText } from "./logo";

function NavbarLabel({ page, pageStateProps }: { page: string, pageStateProps: PublicPageStateProps })
{
    const [currentPage, setCurrentPage] = pageStateProps;
    const target = page === "home" ? "/" : `/${page.replaceAll(' ', '-')}`;
    const pageName = entitle(page);
    const publicPage = page as PublicPageType;

    const pElement = currentPage === page ? 
        <p className="text-base-primary font-semibold border-b-base-primary border-b-2">{pageName}</p> :
        <p className="text-text-primary font-medium">{pageName}</p>

    return (
        <Link href={target} onClick={() => setCurrentPage(publicPage)}>
            {pElement}
        </Link>
    );
}

export default function PublicNavbar()
{
    const pageStateProps: PublicPageStateProps = useState<PublicPageType>("home");

    return (
        <div className="fixed flex flex-row justify-between z-1 w-full h-20 px-20 items-center shadow-lg bg-white">
            <div>
                <LogoText width={120} height={62} />
            </div>
            <div className="flex flex-row gap-9">
                {publicPages.map((publicPage) => <NavbarLabel page={publicPage} key={publicPage} pageStateProps={pageStateProps}/>)}
            </div>
            <Button className="px-6 py-2">
                <p>Contact Us</p>
            </Button>
        </div>
    );
}
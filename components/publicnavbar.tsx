"use client"
import Image from "next/image";
import { useState } from "react";
import { pageType, pages } from "@/interfaces/interface";
import Link from "next/link";
import { title } from "@/utils/util";
import { pageStateProps } from "@/interfaces/interface";
import { Button } from "./ui/button";
import { LogoText } from "./logo";

function NavbarLabel({ page, pageStateProps }: { page: string, pageStateProps: pageStateProps })
{
    const [currentPage, setCurrentPage] = pageStateProps;
    const target = page === "home" ? "/" : `/${page}`;
    const pageName = title(page);

    const pElement = currentPage === page ? 
        <p className="text-base-primary font-semibold border-b-base-primary border-b-2">{pageName}</p> :
        <p className="text-text-primary font-medium">{pageName}</p>

    return (
        <Link href={target} onClick={() => setCurrentPage(page)}>
            {pElement}
        </Link>
    );
}

export default function PublicNavbar()
{
    const pageStateProps: pageStateProps = useState<pageType>("home");

    return (
        <div className="absolute flex flex-row justify-between z-1 w-full h-20 px-20 items-center shadow-lg">
            <div>
                <LogoText width={120} height={62} />
            </div>
            <div className="flex flex-row gap-9">
                {pages.map((page) => <NavbarLabel page={page} key={page} pageStateProps={pageStateProps}/>)}
            </div>
            <Button className="px-6 py-2">
                <p>Contact Us</p>
            </Button>
        </div>
    );
}
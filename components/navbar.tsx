"use client"
import Image from "next/image";
import { useState } from "react";
import { pageType, pages } from "@/interfaces/interface";
import Link from "next/link";
import { title } from "@/utils/util";
import { pageStateProps } from "@/interfaces/interface";
import { Button } from "./ui/button";

function NavbarLabel({ page, pageStateProps }: { page: string, pageStateProps: pageStateProps })
{
    const [currentPage, setCurrentPage] = pageStateProps;
    const target = page === "home" ? "/" : `/${page}`;

    let color = "text-primary";
    let border = 0;
    let weight = "medium";

    if (currentPage === page)
    {
        color = "base-primary";
        border = 1;
        weight = "semibold";
    }

    console.log(currentPage+" "+page+" "+color)

    return (
        <Link href={target} onClick={() => setCurrentPage(page)}>
            <p className={`text-${color} font-${weight} border-b-${color} border-b-2`}>{title(page)}</p>
        </Link>
    );
}

export default function Navbar()
{
    const pageStateProps: pageStateProps = useState<pageType>("home");

    return (
        <div className="absolute flex flex-row justify-between z-1 w-full h-20 px-20 items-center shadow-lg">
            <div>
                <Image src="/logolab.webp" alt="logo" width={120} height={62}/>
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
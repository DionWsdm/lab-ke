// components/publicnavbar.tsx
"use client"
import { useState } from "react";
import { PublicPageType, publicPages, PublicPageStateProps } from "@/interfaces/interface";
import Link from "next/link";
import { entitle } from "@/utils/util";
import { Button } from "./ui/button";
import { LogoText } from "./logo";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

function NavbarLabel({ page, pageStateProps, currentPath, onClose }: {
    page: string;
    pageStateProps: PublicPageStateProps;
    currentPath: string;
    onClose?: () => void;
}) {
    const validPage = page.replaceAll(' ', '-');
    const target = page === "home" ? "/" : `/${validPage}`;
    const pageName = entitle(page);

    return (
        <Link
            href={target}
        >
            { currentPath === target ? (
                <p className="text-base-primary font-semibold border-b-base-primary border-b-2 py-1">{pageName}</p>
            ) : (
                <p className="text-text-primary font-medium py-1 hover:text-base-primary transition-colors">{pageName}</p>
            )}
        </Link>
    );
}

export default function PublicNavbar() {
    const pageStateProps: PublicPageStateProps = useState<PublicPageType>("home");

    const pathName = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
            {/* Main bar */}
            <div className="flex flex-row justify-between w-full h-20 px-4 sm:px-8 lg:px-20 items-center">
                <LogoText width={120} height={62} />

                {/* Desktop nav */}
                <div className="hidden lg:flex flex-row gap-9">
                    {publicPages.map((page) => (
                        <NavbarLabel key={page} page={page} currentPath={pathName} pageStateProps={pageStateProps} />
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
                    <Button className="px-6 py-2">Contact Us</Button>
                </div>

                {/* Mobile hamburger */}
                <button
                    className="lg:hidden p-2 text-gray-600 hover:text-base-primary transition-colors"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile dropdown menu */}
            {menuOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-4 shadow-md">
                    {publicPages.map((page) => (
                        <NavbarLabel
                            key={page}
                            page={page}
                            currentPath={pathName}
                            pageStateProps={pageStateProps}
                            onClose={() => setMenuOpen(false)}
                        />
                    ))}
                    <Button className="mt-2 w-full" onClick={() => setMenuOpen(false)}>
                        Contact Us
                    </Button>
                </div>
            )}
        </div>
    );
}
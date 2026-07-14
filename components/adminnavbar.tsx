// components/adminnavbar.tsx
"use client"
import { LogoText } from "./logo";
import { adminPages, AdminPageStateProps, AdminPageType } from "@/interfaces/interface";
import { useState } from "react";
import { entitle } from "@/utils/util";
import Link from "next/link";
import { Menu, X } from "lucide-react";

function AdminNavbarLabel({ adminPage, current = false, onClick }: {
    adminPage: AdminPageType;
    current?: boolean;
    onClick: () => void;
}) {
    const { icon: Icon, title } = adminPage;
    const href = "/admin/" + (title === "dashboard" ? "" : title);
    const base = "flex flex-row items-center gap-2 w-full py-3 pl-6 sm:pl-9 transition-colors";

    return (
        <Link
            href={href}
            onClick={onClick}
            prefetch={false}
            className={
                current
                    ? `${base} bg-red-100 border-base-primary border-l-3`
                    : `${base} hover:bg-red-100`
            }
        >
            <Icon className="size-5 shrink-0" />
            <p className="text-sm font-medium">{entitle(title)}</p>
        </Link>
    );
}

function UnauthenticatedAdminNavbar() {
    return (
        <div className="fixed top-0 left-0 right-0 flex flex-row gap-4 sm:gap-10 h-16 sm:h-20 items-center px-4 sm:px-10 lg:px-20 z-50 shadow-lg w-full bg-white">
            <LogoText width={100} height={52} />
            <p className="text-sm sm:text-h4 text-base-primary font-semibold">Admin Authentication</p>
        </div>
    );
}

function AuthenticatedAdminNavbar({ adminPageStateProps }: { adminPageStateProps: AdminPageStateProps }) {
    const [currentPage, setCurrentPage] = adminPageStateProps;
    const [mobileOpen, setMobileOpen] = useState(false);
    const currentPageTitle = currentPage.title;

    return (
        <>
            {/* ── Mobile / Tablet top bar ── */}
            <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-lg h-16 flex items-center justify-between px-4 sm:px-6">
                <LogoText width={100} height={52} />
                <button
                    onClick={() => setMobileOpen((v) => !v)}
                    className="p-2 text-gray-600 hover:text-base-primary transition-colors"
                    aria-label="Toggle sidebar"
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* ── Mobile drawer overlay ── */}
            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-black/40"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* ── Sidebar ── */}
            <div className={`
                fixed top-0 left-0 z-50 h-full bg-white border-r border-base-tertiary shadow-lg
                flex flex-col gap-10 pt-6 items-center
                transition-transform duration-300 ease-in-out
                w-64 sm:w-72
                lg:sticky lg:translate-x-0 lg:w-3xs lg:min-h-screen lg:shrink-0
                ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                lg:flex
            `}>
                {/* Logo + title */}
                <div className="flex flex-col gap-1 items-center px-4">
                    <LogoText width={120} height={120} />
                    <p className="text-base font-bold text-base-primary text-center">Admin Dashboard</p>
                    <p className="text-xs text-gray-400 text-center">Institutional Portal</p>
                </div>

                {/* Nav links */}
                <div className="flex flex-col gap-1 w-full">
                    {adminPages.map((adminPage, index) => (
                        <AdminNavbarLabel
                            adminPage={adminPage}
                            key={index}
                            current={currentPageTitle === adminPage.title}
                            onClick={() => {
                                setCurrentPage(adminPage);
                                setMobileOpen(false);
                            }}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}

export default function AdminNavbar({ isAuthenticated }: { isAuthenticated: boolean }) {
    const adminPageStateProps = useState<AdminPageType>(adminPages[0]);
    return isAuthenticated
        ? <AuthenticatedAdminNavbar adminPageStateProps={adminPageStateProps} />
        : <UnauthenticatedAdminNavbar />;
}
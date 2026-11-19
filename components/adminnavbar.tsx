// components/adminnavbar.tsx
"use client"
import { LogoText } from "./logo";
import { adminPages, AdminPageStateProps, AdminPageType } from "@/interfaces/interface";
import { useState } from "react";
import { entitle } from "@/utils/util";
import Link from "next/link";
import { LayoutDashboard, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

function AdminNavbarLabel({ adminPage, current = false, onClick }: {
    adminPage: AdminPageType;
    current?: boolean;
    onClick: () => void;
}) {
    const { icon: Icon, title } = adminPage;
    const href = "/admin/" + title.replace(" ", "");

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
            <p className="text-sm font-medium">{title === "content" ? "Konten Website" : entitle(title)}</p>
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
    const [, setCurrentPage] = adminPageStateProps;
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();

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
                fixed top-0 left-0 z-50 h-full overflow-y-auto bg-white border-r border-base-tertiary shadow-lg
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
                    <Link
                        href="/admin"
                        onClick={() => setMobileOpen(false)}
                        aria-current={pathname === "/admin" ? "page" : undefined}
                        className={`flex items-center gap-2 py-3 pl-6 text-sm font-medium transition-colors sm:pl-9 ${pathname === "/admin" ? "border-l-3 border-base-primary bg-red-100" : "hover:bg-red-100"}`}
                    >
                        <LayoutDashboard className="size-5 shrink-0" />
                        Dashboard
                    </Link>
                    {adminPages.map((adminPage, index) => (
                        <AdminNavbarLabel
                            adminPage={adminPage}
                            key={index}
                            current={pathname.startsWith(`/admin/${adminPage.title.replace(" ", "")}`)}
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

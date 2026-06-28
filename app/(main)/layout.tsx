// app/(main)/layout.tsx
import PublicNavbar from "@/components/publicnavbar";
import Footer from "@/components/footer";

export default function MainLayout({
    children
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <div>
            <PublicNavbar />
            <div className="flex flex-col items-center pt-20 bg-red-50/50 w-full overflow-x-hidden">
                {children}
            </div>
            <Footer />
        </div>
    );
}
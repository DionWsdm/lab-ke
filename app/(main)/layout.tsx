import PublicNavbar from "@/components/publicnavbar";
import Footer from "@/components/footer";


export default function MainLayout({ 
    children 
}: Readonly<{
    children: React.ReactNode;
}>)
{
    return (
        <div>
            <PublicNavbar />
            <div className="pt-20">
                {children}
            </div>
            <Footer />
        </div>
    )
}
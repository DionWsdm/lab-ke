// components/footer.tsx
import Link from "next/link";
import { MapPin, Mail, Phone, Globe, Users, GraduationCap, SendHorizonal } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Logo } from "./logo";

function Connect() {
    const connects = [
        { icon: Globe, url: "/" },
        { icon: Users, url: "/" },
        { icon: GraduationCap, url: "/" },
    ];

    return (
        <div className="flex flex-col gap-6">
            <p className="text-b3 font-bold">Connect</p>
            <div className="flex flex-row gap-4">
                {connects.map((connect, index) => (
                    <a href={connect.url} key={index}>
                        <Button variant="outline">
                            <connect.icon />
                        </Button>
                    </a>
                ))}
            </div>
            <div className="flex flex-col gap-1">
                <p className="text-b5 font-bold text-text-highlight">NEWSLETTER</p>
                <div className="flex flex-row">
                    <Input placeholder="Email address" className="bg-[#FFF0EE] border-base-tertiary border" />
                    <Button>
                        <SendHorizonal className="size-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

function Contact() {
    const contacts = [
        { icon: MapPin, desc: "Teknik Elektro, Institut Teknologi Sepuluh Nopember, Surabaya" },
        { icon: Mail, desc: "energyconversionitscampus@gmail.com" },
        { icon: Phone, desc: "+62 851-7333-0913 (FAUZI)" },
    ];

    return (
        <div className="flex flex-col gap-6">
            <p className="text-b3 font-bold">Contact Information</p>
            <div className="flex flex-col gap-4">
                {contacts.map((contact, index) => (
                    <div className="flex flex-row gap-2 items-start" key={index}>
                        <contact.icon className="size-5 shrink-0 mt-0.5" color="#7D0000" />
                        <p className="text-b4">{contact.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function QuickLinks() {
    const quickLinks = ["Research Projects", "Academic Staff", "Laboratory Facilities", "Open Positions"];

    return (
        <div className="flex flex-col gap-6 text-b4">
            <p className="text-b3 font-bold">Quick Links</p>
            <div className="flex flex-col gap-4">
                {quickLinks.map((quickLink) => (
                    <Link href="/" key={quickLink} className="hover:text-base-primary transition-colors">
                        {quickLink}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <div className="flex flex-col border-t border-t-base-tertiary w-full items-center px-4 sm:px-8 lg:px-20 py-10 gap-10">
            {/* Main grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 w-full max-w-7xl">
                {/* Brand */}
                <div className="flex flex-col gap-6">
                    <Logo width={80} height={80} />
                    <p className="font-normal text-b5">
                        Pioneering electrical systems research to power a sustainable world through innovation in energy conversion.
                    </p>
                </div>

                <QuickLinks />
                <Contact />
                <Connect />
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col sm:flex-row w-full max-w-7xl justify-between items-start sm:items-center gap-3 pt-6 border-t border-t-base-tertiary text-text-highlight text-sm">
                <p>© 2024 Electric Energy Conversion Laboratory. All rights reserved.</p>
                <div className="flex flex-row gap-5 font-bold">
                    <p className="hover:text-base-primary cursor-pointer transition-colors">PRIVACY POLICY</p>
                    <p className="hover:text-base-primary cursor-pointer transition-colors">ETHICS STATEMENT</p>
                </div>
            </div>
        </div>
    );
}
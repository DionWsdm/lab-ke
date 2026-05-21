import Image from "next/image";
import Link from "next/link";
import { MapPin, Mail, Phone, Globe, Users, GraduationCap, SendHorizonal } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Logo } from "./logo";

function Connect()
{
    const connects = [
        {
            icon: Globe,
            url: "/",
        },
        {
            icon: Users,
            url: "/",
        },
        {
            icon: GraduationCap,
            url: "/",
        },
    ]
    return (
        <div className="flex flex-col gap-6 w-71">
            <p className="text-b3 font-bold">Connect</p>
            <div className="flex flex-row gap-4">
                {connects.map((connect, index) => (
                        <a href="" key={index}>
                            <Button variant={"outline"}>
                                <connect.icon />
                            </Button>
                        </a>
                    ))
                }
            </div>
            <div className="flex flex-col gap-1">
                <p className="text-b5 font-bold text-text-highlight">NEWSLETTER</p>
                <div className="flex flex-row">
                    <Input placeholder="Email address" className="bg-[#FFF0EE] border-base-tertiary border"/>
                    <Button>
                        <SendHorizonal className="size-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

function Contact()
{
    const contacts = [
        {
            icon: MapPin,
            desc: "Teknik Elektro, Institut Teknologi Sepuluh Nopember, Surabaya"
        },
        {
            icon: Mail,
            desc: "contact@eecl-lab.edu"
        },
        {
            icon: Phone,
            desc: "+1 (555) 0123-4567"
        },
    ]
    return (
        <div className="flex flex-col gap-6 w-71">
            <p className="text-b3 font-bold">Contact Information</p>
            <div className="flex flex-col gap-4">
                {contacts.map((contact, index) => (
                        <div className="flex flex-row gap-2 items-center" key={index}>
                            <contact.icon className="size-5" color="#7D0000"/>
                            <p className="w-full text-b4">{contact.desc}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

function QuickLinks()
{
    const quickLinks = ["Research porjects", "Academic Staff", "Laboratory Facilities", "Open Positions"];

    return (
        <div className="flex flex-col gap-6 text-b4 w-71">
            <p className="text-b3 font-bold">Quick Links</p>
            <div className="flex flex-col gap-4">
                {quickLinks.map((quickLink) => <Link href={"/"} key={quickLink}>{quickLink}</Link>)}
            </div>
        </div>
    );
}

export default function Footer()
{
    return (
        <div className="absolute flex flex-col justify-center bottom-0 border-t border-t-base-tertiary gap-10 w-full h-101.5 items-center">
            <div className="flex flex-row justify-between w-360">
                <div className="flex flex-col gap-6 w-71">
                    <Logo width={80} height={80} />
                    <p className="font-normal text-b5">
                        Pioneering electrical systems research
                        to power a sustainable world through
                        innovation in energy conversion.
                    </p>
                </div>
                <QuickLinks />
                <Contact />
                <Connect />
            </div>
            <div className="flex flex-row w-360 justify-between items-end h-12 text-text-highlight border-t border-t-base-tertiary">
                <p>© 2024 Electric Energy Conversion Laboratory. All rights reserved.</p>
                <div className="flex flex-row gap-5 font-bold">
                    <p>PRIVACY POLICY</p>
                    <p>ETHICS STATEMENT</p>
                </div>
            </div>
        </div>
    );
}
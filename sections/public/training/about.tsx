import { BadgeCheck } from "lucide-react";
import { FileUser } from "lucide-react";
import Image from "next/image";

export default function About()
{
    const desc = "The Electric Energy Conversion Laboratory (EECL) offers world-class training programs designed for professionals, graduate researchers, and industry partners. Our curriculum bridges the gap between theoretical power electronics and practical laboratory implementation."
    return (
        <div className="flex flex-row gap-10">
            <div className="flex flex-col gap-5">
                <p className="text-h3 spacing">Advanced Training & Research Seminars</p>
                <p className="text-text-primary text-b2">{desc}</p>
                <div className="flex gap-3 items-center text-b4 font-medium">
                    <div className="flex gap-1 items-center text-base-primary">
                        <BadgeCheck className="size-5"/>
                        <p>Certified Programs</p>
                    </div>
                    <div className="flex gap-1 items-center text-[#013880]">
                        <FileUser className="size-5"/>
                        <p>Hands-on Lab Work</p>
                    </div>
                </div>
            </div>
            <Image src="/training.jpg" alt="training" width={1000} height={1000} className="w-120 object-center"/>
        </div>
    );
}
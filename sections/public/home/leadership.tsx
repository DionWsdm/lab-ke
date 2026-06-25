import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";
import Link from "next/link";


export default function Leadership()
{
    const labHeadName = "Dr. Sarah Sterling";
    const labHeadDescription = "Specializing in High-Voltage Systems, Renewable Grid Integration, and advanced Power Electronics. Leading our strategic research initiatives for over 20 years."

    return (
        <div className="flex flex-col gap-10 w-7xl">
            <p className="text-h4 border-b border-b-base-primary w-90">Laboratory Leadership</p>
            <Card className="border-base-tertiary border rounded-sm w-full p-10">
                <div className="flex flex-row justify-between items-center">
                    <div className="flex flex-row gap-5 items-center">
                        <User className="size-48"/>
                        <div className="flex flex-col gap-2 w-129">
                            <div>
                                <p className="text-h4">{labHeadName}</p>
                                <p className="text-b1 font-medium text-[#795900]">DIRECTOR OF EECL</p>
                            </div>
                            <p>{labHeadDescription}</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 items-center w-51">
                        <Button variant={"secondary"} className="h-12 w-full">
                            View Publications
                        </Button>
                        <Button variant={"outline"} className="h-12 w-full">
                            Contact Lab Head
                        </Button>
                    </div>
                </div>
            </Card>
            <Link href={"/who-we-are"} className="w-full">
                <Button variant={"outline"} className=" w-full rounded-sm border-[#795900] text-[#795900] h-12">
                    View Full Team 
                </Button>
            </Link>
        </div>
    );
}
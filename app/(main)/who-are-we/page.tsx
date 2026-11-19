import About from "@/sections/public/who-are-we/about";
import Achievements from "@/sections/public/who-are-we/achievements";
import Image from "next/image";
import { getSiteContent } from "@/services/site-content.service";
import Staffs from "@/sections/public/who-are-we/staffs";

export default async function WhoAreWe()
{
    const { who, team } = await getSiteContent();

    return (
        <div className="flex flex-col gap-20 w-2xs md:w-3xl lg:w-5xl xl:w-7xl mt-10">
            <div className="flex flex-col">
                <h1 className="text-h4 lg:text-h3">{who.title}</h1>
                <p className="whitespace-pre-wrap break-words text-b2 max-w-250 text-text-primary">{who.content}</p>
                {who.imageUrl && <Image src={who.imageUrl} alt={who.imageAlt} width={1200} height={600} className="mt-6 max-h-96 w-full rounded-lg object-cover" />}
            </div>
            <About content={team} />
            <Achievements />
            <Staffs />
        </div>
    )
}
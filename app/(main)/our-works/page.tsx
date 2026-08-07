import Articles from "@/sections/public/our-works/articles";
import Researches from "@/sections/public/our-works/researches";

export default function OurWorks()
{
    const pageDesc = "We are engineers, researchers, and dreamers united by the ocean. Driving innovation in electrical energy conversion through rigorous engineering and visionary research.";

    return (
        <div className="flex flex-col gap-20 w-2xs md:w-3xl lg:w-5xl xl:w-7xl mt-10">
            <Articles />
            <Researches isAdmin />
        </div>
    )
}
import About from "@/sections/public/who-are-we/about";
import Achievements from "@/sections/public/who-are-we/achievements";
import UnderMaintenance from "@/components/under-maintenance";
import Staffs from "@/sections/public/who-are-we/staffs";

export default function WhoAreWe()
{
    const pageDesc = "We are engineers, researchers, and dreamers united by the ocean. Driving innovation in electrical energy conversion through rigorous engineering and visionary research.";

    return (
        <div className="flex flex-col gap-20 w-2xs md:w-3xl lg:w-5xl xl:w-7xl mt-10">
            <div className="flex flex-col">
                <p className="text-h4 lg:text-h3">Who Are We</p>
                <p className="text-b2 max-w-250 text-text-primary">{pageDesc}</p>
            </div>
            <About />
            <Achievements />
            <Staffs />
        </div>
    )
}
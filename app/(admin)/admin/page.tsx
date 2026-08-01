import Title from "@/sections/admin/dashboard/title";
import Summary from "@/sections/admin/dashboard/summary";
// import Recent from "@/sections/admin/dashboard/recent";
import Upcoming from "@/sections/admin/dashboard/upcoming";

export default function Home()
{
    return (
        <div className="flex flex-col gap-10 w-5xl max-w-full">
            <Title />
            <Summary />
            {/* <Recent /> */}
            <Upcoming />
        </div>
    );
}
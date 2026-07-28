import { Button } from "@/components/ui/button";

export default function Hero()
{
    return (
        <div className="flex w-full justify-center h-110 xl:h-160 items-center">
            <div className="flex flex-col gap-8 items-center w-220">
                <div className="flex flex-col items-center text-center text-4xl md:text-5xl lg:text-6xl xl:text-h1 font-black w-full">
                    <p>Electric Energy</p>
                    <p><span className="text-base-secondary">Conversion</span> Laboratory</p>
                </div>
                <p className="text-center md:text-2xl">
                    Innovating the future of power systems through advanced energy 
                    conversion technologies and high-efficiency electrical engineering.
                </p>
                <div className="flex flex-row gap-3 h-14 text-white">
                    <Button className="h-full w-40 lg:w-50 font-semibold text-b3 lg:text-b2">
                        <p>Explore Research</p>
                    </Button>
                    <Button variant={"outline"} className="h-full w-40 lg:w-50 font-semibold text-b3 lg:text-b2">
                        <p className="text-black">Our Projects</p>
                    </Button>
                </div>
            </div>
        </div>
    );
}
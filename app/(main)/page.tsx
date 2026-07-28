import UnderMaintenance from "@/components/under-maintenance";
import Area from "@/sections/public/home/area";
import FunFact from "@/sections/public/home/funfact";
import Gallery from "@/sections/public/home/gallery";
import Hero from "@/sections/public/home/hero";
import Leadership from "@/sections/public/home/leadership";
import Vision from "@/sections/public/home/vision";

export default function Home() {
  return (
    <div className="flex flex-col gap-20 font-sans dark:bg-black w-2xs md:w-3xl lg:w-5xl xl:w-7xl">
      <Hero />
      <Vision />
      <Area />
      <Gallery />
      <FunFact />
      
    </div>
    // <UnderMaintenance />
  );
}

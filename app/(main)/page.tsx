import Area from "@/sections/public/home/area";
import FunFact from "@/sections/public/home/funfact";
import Gallery from "@/sections/public/home/gallery";
import Hero from "@/sections/public/home/hero";
import Vision from "@/sections/public/home/vision";

export default function Home() {
  return (
    <div className="flex w-full max-w-7xl flex-col gap-20 px-4 font-sans sm:px-6 lg:px-8">
      <Hero />
      <Vision />
      <Area />
      <Gallery />
      <FunFact />
      
    </div>
    // <UnderMaintenance />
  );
}

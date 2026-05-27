import Area from "@/sections/public/area";
import FunFact from "@/sections/public/funfact";
import Gallery from "@/sections/public/gallery";
import Hero from "@/sections/public/hero";
import Leadership from "@/sections/public/leadership";
import Vision from "@/sections/public/vision";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <Vision />
      <Leadership />
      <Area />
      <Gallery />
      <FunFact />
    </div>
  );
}

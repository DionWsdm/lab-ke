import FlipCard from "@/components/flipcard";
import { prisma } from "@/lib/prisma";

export default async function FunFact({ isAdmin = false }: { isAdmin? : boolean })
{
    const funfacts = await prisma.funfact.findMany({
      orderBy: {
        id: "desc"
      }
    });

    if (!funfacts.length)
      return (
        <div className="flex flex-col w-7xl gap-12 mb-20">
            <div>
                <p className="text-h4">Fun Facts</p>
                <p className="text-base-primary">INSIGHTS FROM ENERGY CONVERSION</p>
            </div>
            <p>Currently, there are no fun facts to show.</p>
        </div>
      );

    return (
        <div className="flex flex-col w-7xl gap-12 mb-20">
            <div>
                <p className="text-h4">Fun Facts</p>
                <p className="text-base-primary">INSIGHTS FROM ENERGY CONVERSION</p>
            </div>
            <div className="flex flex-row gap-10">
                {
                  funfacts.map((funfact, index) => <FlipCard isAdmin={isAdmin} funfact={funfact} key={index}/>)
                }
            </div>
        </div>
    );
}